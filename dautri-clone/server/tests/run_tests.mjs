import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Client } from '@colyseus/sdk';

const tmpDb = path.join(os.tmpdir(), `dautri-test-${Date.now()}.sqlite`);
process.env.DAUTRI_DB_PATH = tmpDb;

const { startServer } = await import('../src/index.js');
const { ALL_GAME_IDS, GAMES_META, MSG } = await import('../../shared/src/schemas.js');

const TEST_PORT = 2667;
const BASE_HTTP = `http://127.0.0.1:${TEST_PORT}`;
const BASE_WS = `ws://127.0.0.1:${TEST_PORT}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(fn, timeoutMs = 6000, stepMs = 40) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const val = fn();
    if (val) return val;
    await sleep(stepMs);
  }
  throw new Error('Timed out waiting for condition');
}

async function api(urlPath, opts = {}) {
  const res = await fetch(`${BASE_HTTP}${urlPath}`, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text };
}

function wireRoomErrors(room, label) {
  const errors = [];
  const privates = [];
  room.onError((code, msg) => errors.push({ code, msg }));
  room.onMessage(MSG.GAME_REJECTED, (p) => errors.push({ rejected: p, label }));
  // Listen to common private channels cleanly without unhandled message warnings
  for (const ch of [
    'uno:private', 'tien-len:private', 'poker:private', 'bai-bip:private',
    'meo-no:private', 'dao-chinh:private', 'loan-trieu:private', 'ho-so-mat:private',
    'lo-to:private', 'lo-to:call', 'ma_soi:private', 'undercover:private',
    've-doan:private', 've-doan:draw', 've-doan:close', 'bat-tran:private',
    'pool:aim', 'carcassonne:ping', 'co-ty-phu:events', 'khai-hoang:events',
    'chess:premove', 'co-tuong:premove', 'domino:private',
    'battleship:fleet', 'battleship:shot',
  ]) {
    room.onMessage(ch, (p) => privates.push({ ch, p }));
  }
  room.onMessage('*', () => {});
  return { errors, privates };
}

async function runTests() {
  console.log('Booting local Colyseus + Express server for verification...');
  const { gameServer } = await startServer({ port: TEST_PORT, host: '127.0.0.1', greet: false });

  try {
    // 1. Health & API checks
    const health = await api('/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.games, 27);

    for (const route of ['/api/leaderboards', '/api/notices', '/api/rooms', '/api/online', '/api/bat-tran/daily', '/api/scoundrel/daily', '/api/account/providers']) {
      const r = await api(route);
      assert.equal(r.status, 200, `${route} expected 200, got ${r.status}`);
    }

    // 2. Auth register + login + userdata
    const regA = await api('/auth/password/register', {
      method: 'POST',
      body: JSON.stringify({ username: 'playerone', password: 'password123', displayName: 'Player One' }),
    });
    assert.equal(regA.status, 200);
    assert.ok(regA.json.token);

    const regB = await api('/auth/password/register', {
      method: 'POST',
      body: JSON.stringify({ username: 'playertwo', password: 'password123', displayName: 'Player Two' }),
    });
    assert.equal(regB.status, 200);

    const meA = await api('/auth/userdata', { headers: { Authorization: `Bearer ${regA.json.token}` } });
    assert.equal(meA.status, 200);
    assert.equal(meA.json.user.username, 'playerone');

    // 3. Presence + Global Chat
    const clientA = new Client(BASE_WS);
    const clientB = new Client(BASE_WS);

    const presA = await clientA.joinOrCreate('presence', { _authToken: regA.json.token, guestName: 'Player One' });
    presA.onMessage('*', () => {});
    const chatGot = [];
    presA.onMessage('global:lines', (d) => chatGot.push(...(d.lines || [])));
    presA.send('global:watch', true);
    await sleep(80);
    presA.send('global:send', { text: 'Hello Dau Tri local!' });
    await waitFor(() => chatGot.some((m) => m.text === 'Hello Dau Tri local!'));

    // 4. Room Code Creation, Join by Code, Real 2-Player Caro Full Match & Leaderboard/Rating Update
    console.log('Testing 2-player room creation, invite code join, Caro full match...');
    const caroA = await clientA.create('caro', { _authToken: regA.json.token, guestName: 'Player One' });
    wireRoomErrors(caroA, 'caroA');
    assert.equal(caroA.roomId.length, 6);

    const lookup = await api(`/api/rooms/${caroA.roomId}`);
    assert.equal(lookup.status, 200);
    assert.equal(lookup.json.gameId, 'caro');

    const caroB = await clientB.joinById(caroA.roomId, { _authToken: regB.json.token, guestName: 'Player Two' });
    wireRoomErrors(caroB, 'caroB');
    caroB.send(MSG.ROOM_READY, true);
    await waitFor(() => caroA.state.players.size === 2);
    caroA.send(MSG.ROOM_START);
    await waitFor(() => caroA.state.status === 'playing');

    const seatA = caroA.state.players.get(caroA.sessionId).seat;
    const seatB = caroB.state.players.get(caroB.sessionId).seat;
    const xRoom = seatA === 'X' ? caroA : caroB;
    const oRoom = seatA === 'X' ? caroB : caroA;

    for (let i = 0; i < 4; i++) {
      xRoom.send(MSG.GAME_ACTION, { type: 'PLACE_MARK', row: 7, col: 5 + i });
      await waitFor(() => xRoom.state.currentPlayer === 'O');
      oRoom.send(MSG.GAME_ACTION, { type: 'PLACE_MARK', row: 8, col: 5 + i });
      await waitFor(() => xRoom.state.currentPlayer === 'X');
    }
    xRoom.send(MSG.GAME_ACTION, { type: 'PLACE_MARK', row: 7, col: 9 });
    await waitFor(() => caroA.state.status === 'won');
    assert.equal(caroA.state.winner, 'X');
    await caroA.leave();
    await caroB.leave();

    // 5. Ranked Matchmaking Queue Test + DB Rating Update
    console.log('Testing ranked queue pairing + Elo rating persistence...');
    const qA = await clientA.joinOrCreate('ranked_queue', { gameId: 'chess', _authToken: regA.json.token });
    let resA = null;
    let resB = null;
    qA.onMessage('queue:matched', (d) => { console.log('qA got matched'); resA = d.reservation; });
    qA.onMessage('*', (t, d) => console.log('qA msg:', t, !!d));
    const qB = await clientB.joinOrCreate('ranked_queue', { gameId: 'chess', _authToken: regB.json.token });
    qB.onMessage('queue:matched', (d) => { console.log('qB got matched'); resB = d.reservation; });
    qB.onMessage('*', (t, d) => console.log('qB msg:', t, !!d));
    await waitFor(() => resA && resB);

    const chessA = await clientA.consumeSeatReservation(resA);
    const chessB = await clientB.consumeSeatReservation(resB);
    wireRoomErrors(chessA, 'chessA');
    wireRoomErrors(chessB, 'chessB');
    await waitFor(() => chessA.state.status === 'playing');
    // Verify legal e2->e4 and resignation updates DB rating
    const white = chessA.state.players.get(chessA.sessionId).seat === 'w' ? chessA : chessB;
    const black = white === chessA ? chessB : chessA;
    white.send(MSG.GAME_ACTION, { type: 'MOVE', from: 'e2', to: 'e4' });
    await waitFor(() => chessA.state.moves.length === 1);
    black.send(MSG.GAME_ACTION, { type: 'RESIGN' });
    await waitFor(() => chessA.state.status === 'won');

    const whiteUsername = white === chessA ? 'playerone' : 'playertwo';
    const profileW = await api(`/api/players/${whiteUsername}/ratings`);
    assert.equal(profileW.status, 200);
    assert.ok(profileW.json.ratings.chess?.rating > 1000, 'Expected updated Chess Elo > 1000');
    await chessA.leave();
    await chessB.leave();
    await qA.leave();
    await qB.leave();

    // 6. Verify ALL 27 Games connect, add bots/peers, start cleanly, and perform moves without crashes
    console.log('Verifying all 27 games start & play cleanly...');
    const failedGames = [];

    for (const gameId of ALL_GAME_IDS) {
      const meta = GAMES_META[gameId];
      const rooms = [];
      const extraClients = [];
      try {
        const host = await clientA.create(gameId, { guestName: 'TesterA', isPublic: false });
        rooms.push(host);
        const hTrack = wireRoomErrors(host, `${gameId}:host`);

        if (meta.minimumPlayers > 1) {
          // Try adding bots up to minimumPlayers via ROOM_ADD_BOT
          for (let k = 1; k < meta.minimumPlayers; k++) {
            host.send(MSG.ROOM_ADD_BOT);
          }
          await sleep(80);
          // If the game didn't populate players/bots via ROOM_ADD_BOT (unlikely), fall back to joining extra SDK clients
          let curCount = host.state.players.size + (host.state.bots?.length || 0);
          let cIdx = 1;
          while (curCount < meta.minimumPlayers) {
            const cl = new Client(BASE_WS);
            extraClients.push(cl);
            const r = await cl.joinById(host.roomId, { guestName: `Peer${cIdx++}` });
            wireRoomErrors(r, `${gameId}:peer`);
            rooms.push(r);
            r.send(MSG.ROOM_READY, true);
            await sleep(40);
            curCount = host.state.players.size + (host.state.bots?.length || 0);
          }
        }

        host.send(MSG.ROOM_START);
        await waitFor(() => host.state.status === 'playing', 5000);

        // Perform a game-specific real action verifying protocol fidelity
        const mySeat = host.state.players.get(host.sessionId)?.seat;
        if (gameId === 'caro') {
          host.send(MSG.GAME_ACTION, { type: 'PLACE_MARK', row: 7, col: 7 });
        } else if (gameId === 'chess') {
          host.send(MSG.GAME_ACTION, { type: 'MOVE', from: 'e2', to: 'e4' });
        } else if (gameId === 'co-tuong') {
          host.send(MSG.GAME_ACTION, { type: 'MOVE', from: 'b2', to: 'e2' });
        } else if (gameId === 'o-an-quan') {
          host.send(MSG.GAME_ACTION, { type: 'SOW', cell: mySeat === 'S' ? 2 : 8, direction: 1 });
        } else if (gameId === 'battleship') {
          host.send(MSG.GAME_ACTION, {
            type: 'PLACE_FLEET',
            fleet: [
              { id: 0, x: 0, y: 0, length: 5, horizontal: true },
              { id: 1, x: 0, y: 2, length: 4, horizontal: true },
              { id: 2, x: 0, y: 4, length: 3, horizontal: true },
              { id: 3, x: 0, y: 6, length: 3, horizontal: true },
              { id: 4, x: 0, y: 8, length: 2, horizontal: true },
            ],
          });
        } else if (gameId === 'bowling') {
          host.send(MSG.GAME_ACTION, { type: 'THROW', shot: { aimX: 0, angleDeg: 0, power: 0.9, spin: 0.1 } });
        } else if (gameId === 'pool') {
          host.send(MSG.GAME_ACTION, { type: 'SHOOT', shot: { angle: 0, power: 0.7, spinX: 0, spinY: 0 } });
        } else if (gameId === 'co-ca-ngua') {
          host.send(MSG.GAME_ACTION, { type: 'ROLL' });
        } else if (gameId === 'domino') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'domino:private'), 2000).catch(() => {});
        } else if (gameId === 'uno') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'uno:private'), 2000).catch(() => {});
          host.send(MSG.GAME_ACTION, { type: 'DRAW' });
        } else if (gameId === 'scoundrel') {
          host.send(MSG.GAME_ACTION, { type: 'TAKE', index: 0 });
        } else if (gameId === 'co-ty-phu') {
          host.send(MSG.GAME_ACTION, { type: 'ROLL' });
        } else if (gameId === 'khai-hoang') {
          host.send(MSG.GAME_ACTION, { type: 'PLACE_SETTLEMENT', vertex: 10 });
        } else if (gameId === 'carcassonne') {
          await waitFor(() => host.state.tile >= 0, 2000);
        } else if (gameId === 'loan-trieu') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'loan-trieu:private'), 2000);
        } else if (gameId === 'ma-soi') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'ma_soi:private'), 2000);
        } else if (gameId === 'ho-so-mat') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'ho-so-mat:private'), 2000);
          host.send(MSG.GAME_ACTION, { type: 'READY' });
        } else if (gameId === 'lo-to') {
          host.send(MSG.GAME_ACTION, { type: 'GRAB', index: 0 });
        } else if (gameId === 'noi-tu') {
          host.send(MSG.GAME_ACTION, { type: 'SUBMIT_WORD', word: 'hòa bình' });
        } else if (gameId === 'undercover') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'undercover:private'), 2000);
        } else if (gameId === 've-doan') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 've-doan:private'), 2000);
          host.send(MSG.GAME_ACTION, { type: 'CHOOSE', index: 0 });
        } else if (gameId === 'bat-tran') {
          await waitFor(() => hTrack.privates.some((x) => x.ch === 'bat-tran:private'), 2000);
          const priv = hTrack.privates.find((x) => x.ch === 'bat-tran:private')?.p;
          assert.ok(priv && Array.isArray(priv.tray) && priv.tray.length === 3);
        }

        await sleep(250);
        const unexpectedErrors = hTrack.errors.filter((e) => !e.rejected);
        assert.equal(unexpectedErrors.length, 0, `${gameId} had errors: ${JSON.stringify(unexpectedErrors)}`);
        console.log(`  [PASS] ${gameId} (status=${host.state.status})`);
      } catch (err) {
        console.error(`  [FAIL] ${gameId}:`, err);
        failedGames.push({ gameId, error: err.message });
      } finally {
        for (const r of rooms) await r.leave().catch(() => {});
        for (const cl of extraClients) {
          // client sdk has no disconnect other than room leave
        }
      }
    }

    assert.equal(failedGames.length, 0, `Failed games: ${JSON.stringify(failedGames)}`);
    await presA.leave();
    console.log('\nALL SERVER + 27-GAME INTEGRATION TESTS PASSED!');
  } finally {
    await gameServer.gracefullyShutdown(false).catch(() => {});
    try { fs.unlinkSync(tmpDb); } catch {}
  }
}

runTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Test runner fatal error:', err);
    process.exit(1);
  });

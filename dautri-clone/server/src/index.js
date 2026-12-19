import './env.js';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express from 'express';
import cors from 'cors';
import { Server, matchMaker } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import './db.js';
import { roomRegistry, presenceRegistry } from './roomRegistry.js';
import { createAuthRouter } from './authRoutes.js';
import { createApiRouter } from './apiRoutes.js';
import { PresenceRoom } from './rooms/PresenceRoom.js';
import { QuickPlayRoom, RankedQueueRoom } from './rooms/MatchmakingRooms.js';
import { GAME_ENGINES, createGameRoomClass } from './games/index.js';
import { ALL_GAME_IDS } from '../../shared/src/schemas.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistDir = path.resolve(__dirname, '../../client/dist');

export async function startServer({ port = Number(process.env.PORT || 2567), host = '127.0.0.1', greet = true } = {}) {
  const transport = new WebSocketTransport({
    pingInterval: 10000,
    pingMaxRetries: 3,
  });

  const gameServer = new Server({
    transport,
    greet: false,
    express: (app) => {
      app.disable('x-powered-by');
      app.use(cors({ origin: true, credentials: true }));
      app.use(express.json({ limit: '4mb' }));

      app.get('/health', (_req, res) => {
        res.json({ ok: true, games: ALL_GAME_IDS.length });
      });

      app.use(createAuthRouter());
      app.use(createApiRouter({ roomRegistry, presenceRegistry }));

      if (fs.existsSync(clientDistDir)) {
        app.use(express.static(clientDistDir, { index: false }));
        app.use((req, res, next) => {
          if (req.method !== 'GET') return next();
          const p = req.path || '/';
          if (
            p.startsWith('/api') ||
            p.startsWith('/auth') ||
            p.startsWith('/matchmake') ||
            p.startsWith('/assets/')
          ) {
            return next();
          }
          const idx = path.join(clientDistDir, 'index.html');
          if (fs.existsSync(idx)) return res.sendFile(idx);
          next();
        });
      }
    },
  });

  gameServer.define('presence', PresenceRoom);
  gameServer.define('quick_play', QuickPlayRoom);
  gameServer.define('ranked_queue', RankedQueueRoom);

  for (const gameId of ALL_GAME_IDS) {
    const engine = GAME_ENGINES[gameId];
    if (!engine) {
      throw new Error(`Missing engine implementation for ${gameId}`);
    }
    gameServer.define(gameId, createGameRoomClass(gameId, engine));
  }

  await gameServer.listen(port, host);
  await matchMaker.createRoom('presence', {});
  if (greet) {
    console.log(`[retro-multiplayer-arcade] Server listening on http://${host}:${port} (${ALL_GAME_IDS.length} games registered)`);
    if (process.env.OPEN_BROWSER === '1') {
      const url = `http://${host}:${port}`;
      const cmd = process.platform === 'win32'
        ? `start "" "${url}"`
        : process.platform === 'darwin'
          ? `open "${url}"`
          : `xdg-open "${url}"`;
      exec(cmd, () => {});
    }
  }
  return { gameServer, port, host };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  startServer()
    .then(({ gameServer }) => {
      const shutdown = () => {
        Promise.resolve(gameServer.gracefullyShutdown(false)).finally(() => process.exit(0));
        setTimeout(() => process.exit(0), 1500).unref();
      };
      process.on('SIGINT', shutdown);
      process.on('SIGTERM', shutdown);
      process.on('SIGHUP', shutdown);
    })
    .catch((err) => {
      console.error('[retro-multiplayer-arcade] Fatal startup error:', err);
      process.exit(1);
    });
}

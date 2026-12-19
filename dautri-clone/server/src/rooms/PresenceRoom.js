import crypto from 'node:crypto';
import { Room } from '@colyseus/core';
import { db, getAccountByToken, xpToLevel } from '../db.js';
import { roomRegistry, presenceRegistry } from '../roomRegistry.js';

export class PresenceRoom extends Room {
  onCreate() {
    this.autoDispose = false;
    this.maxClients = 500;
    this.watchers = new Set();

    this.onMessage('global:watch', (client, watch) => {
      if (watch) {
        this.watchers.add(client.sessionId);
        const rows = db.prepare('SELECT * FROM global_chat ORDER BY sent_at DESC LIMIT 50').all().reverse();
        const lines = rows.map((r) => ({
          id: r.id,
          author: JSON.parse(r.author_json),
          text: r.text,
          reply: r.reply_to_json ? JSON.parse(r.reply_to_json) : undefined,
          room: r.room_json ? JSON.parse(r.room_json) : undefined,
          sentAt: r.sent_at,
        }));
        const meta = presenceRegistry.clients.get(client.sessionId);
        client.send('global:history', {
          lines,
          watching: this.watchers.size,
          canWrite: meta?.username ? null : 'guest',
          mutedUntil: null,
        });
      } else {
        this.watchers.delete(client.sessionId);
      }
    });

    this.onMessage('global:send', (client, payload) => {
      const meta = presenceRegistry.clients.get(client.sessionId);
      const rawText = String(payload?.text || '').trim();
      if (!rawText) {
        client.send('global:refused', { reason: 'empty' });
        return;
      }
      if (rawText.length > 100) {
        client.send('global:refused', { reason: 'too-long', text: rawText });
        return;
      }
      const replyObj = payload?.replyTo && typeof payload.replyTo === 'object'
        ? {
            username: String(payload.replyTo.username || ''),
            name: String(payload.replyTo.name || payload.replyTo.username || ''),
            text: String(payload.replyTo.text || '').slice(0, 80),
          }
        : undefined;
      const line = {
        id: crypto.randomUUID(),
        author: {
          username: meta?.username || meta?.presenceId || 'guest',
          name: meta?.displayName || meta?.guestName || 'Guest',
          avatar: meta?.avatar || '',
          level: meta?.level || 0,
        },
        text: rawText,
        reply: replyObj,
        sentAt: Date.now(),
      };
      db.prepare('INSERT INTO global_chat (id, author_json, text, reply_to_json, room_json, sent_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(line.id, JSON.stringify(line.author), line.text, line.reply ? JSON.stringify(line.reply) : null, null, line.sentAt);
      for (const sid of this.watchers) {
        const c = this.clients.find((cl) => cl.sessionId === sid);
        c?.send('global:lines', { lines: [line] });
      }
    });

    this.onMessage('global:report', (client) => {
      client.send('global:reported', { ok: true });
    });

    this.onMessage('presence:list', (client, payload) => {
      client.send('presence:list', presenceRegistry.listInvitable(client.sessionId, payload?.query || ''));
    });

    this.onMessage('presence:accepting', (client, val) => {
      const entry = presenceRegistry.clients.get(client.sessionId);
      if (entry) entry.accepting = val;
    });

    this.onMessage('presence:invite', (client, payload) => {
      const from = presenceRegistry.clients.get(client.sessionId);
      const room = roomRegistry.get(payload?.roomId);
      if (!room) {
        client.send('presence:answer', { target: payload?.target, reason: 'no-room' });
        return;
      }
      let delivered = false;
      for (const c of presenceRegistry.clients.values()) {
        if (c.username === payload?.target || c.presenceId === payload?.target) {
          c.client.send('presence:invited', {
            inviteId: crypto.randomUUID(),
            roomId: room.roomId,
            gameId: room.gameId,
            from: from?.displayName || from?.guestName || 'Guest',
            username: from?.username || null,
            avatar: from?.avatar || '',
          });
          delivered = true;
        }
      }
      client.send('presence:answer', { target: payload?.target, reason: delivered ? 'sent' : 'offline' });
    });

    this.onMessage('presence:decline', () => {});

    this.onMessage('presence:looking', (client, val) => {
      const entry = presenceRegistry.clients.get(client.sessionId);
      if (entry) entry.looking = Boolean(val);
    });

    this.onMessage('*', () => {});
  }

  onAuth(_client, options, authContext) {
    return { token: authContext?.token || options?._authToken || null };
  }

  onJoin(client, options, authContext) {
    const token = authContext?.token || options?._authToken || null;
    const acc = token ? getAccountByToken(token) : null;
    presenceRegistry.add(client.sessionId, {
      sessionId: client.sessionId,
      client,
      presenceId: options?.presenceId || client.sessionId,
      username: acc?.username || null,
      displayName: acc?.display_name || acc?.username || options?.guestName || 'Guest',
      guestName: options?.guestName || acc?.display_name || 'Guest',
      avatar: acc?.avatar || options?.avatar || '',
      level: acc ? xpToLevel(acc.xp) : 0,
      accepting: options?.accepting || 'everyone',
    });
  }

  onLeave(client) {
    this.watchers.delete(client.sessionId);
    presenceRegistry.remove(client.sessionId);
  }
}

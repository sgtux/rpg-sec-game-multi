import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Server } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import express from 'express';
import { ROOM_NAME, SAVED_GAME_PATH, SERVER_PATH } from '../network/protocol';
import { accountIdOf, CityRoom, type CityRoomOptions } from './CityRoom';
import { isToken } from './validation';

interface Options extends CityRoomOptions {
  /** Pasta do site já compilado. Em desenvolvimento quem serve o site é o Vite. */
  siteFolder: string;
}

const SITE_PATH = '/gray-code-multi';

export function createServer({ siteFolder, ...roomOptions }: Options) {
  const transport = new WebSocketTransport();
  const server = new Server({
    transport,
    greet: false,
    express(app) {
      app.get(SAVED_GAME_PATH, async (request, response) => {
        const token = request.headers.authorization?.replace(/^Bearer /, '');
        if (!isToken(token)) return void response.status(400).end();
        const saved = await roomOptions.repository.load(accountIdOf(token));
        const inProgress = saved && saved.game.scene.type !== 'end';
        response.set('Cache-Control', 'no-store').json(inProgress ? saved.game : null);
      });
      if (existsSync(join(siteFolder, 'index.html'))) {
        app.use(SITE_PATH, express.static(siteFolder));
        app.get('/', (_request, response) => response.redirect(`${SITE_PATH}/`));
      }
    },
  });
  server.define(ROOM_NAME, CityRoom, roomOptions);

  return {
    async listen(port: number) {
      await server.listen(port);
      // Registrado depois do Colyseus, mas na frente dele: tira o prefixo antes do roteamento.
      transport.server!.prependListener('request', (request) => {
        if (request.url?.startsWith(`${SERVER_PATH}/`)) request.url = request.url.slice(SERVER_PATH.length);
      });
    },
  };
}

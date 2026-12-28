import { fileURLToPath } from 'node:url';
import { City } from '@/application/city/City';
import { catalog } from '@/infrastructure/content/catalog';
import { cityMap } from '@/infrastructure/content/city/map';
import { npcs } from '@/infrastructure/content/city/npcs';
import { createServer } from '@/infrastructure/server/createServer';
import { FilePlayerRepository } from '@/infrastructure/server/FilePlayerRepository';

// Raiz de composição do servidor.
const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT ?? 2567);

const server = createServer({
  createCity: () => new City({ catalog, map: cityMap, npcs, random: Math.random }),
  repository: new FilePlayerRepository(process.env.DATA_DIR ?? `${root}data/personagens`),
  siteFolder: `${root}dist`,
});

await server.listen(port);
console.log(`Servidor do Código Cinza na porta ${port}`);

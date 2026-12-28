import { schema, t, type SchemaType } from '@colyseus/schema';

/** Estado sincronizado com todos. Só entra aqui o que qualquer jogador pode saber. */
export const PlayerSchema = schema({
  name: t.string(),
  outfit: t.string(),
  x: t.float32(),
  y: t.float32(),
  heading: t.float32(),
  at: t.uint32(),
  busy: t.boolean(),
  ack: t.uint32(),
}, 'Player');
export type PlayerSchema = SchemaType<typeof PlayerSchema>;

export const CitySchema = schema({ players: t.map(PlayerSchema) }, 'City');
export type CitySchema = SchemaType<typeof CitySchema>;

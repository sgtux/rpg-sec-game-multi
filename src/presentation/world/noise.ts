/** Valor fixo entre 0 e 1 para cada posição: a cidade é igual a cada carregamento. */
export function hash(x: number, y: number, seed = 0): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const fade = (t: number) => t * t * (3 - 2 * t);

/** Ruído suave que se repete a cada `periodX` × `periodY`, para a textura emendar sem costura. */
function valueNoise(x: number, y: number, periodX: number, periodY: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const u = fade(x - x0);
  const v = fade(y - y0);
  const at = (i: number, j: number) =>
    hash((((x0 + i) % periodX) + periodX) % periodX, (((y0 + j) % periodY) + periodY) % periodY, seed);
  const top = at(0, 0) + (at(1, 0) - at(0, 0)) * u;
  const bottom = at(0, 1) + (at(1, 1) - at(0, 1)) * u;
  return top + (bottom - top) * v;
}

/** Soma de oitavas do ruído; `u` e `v` vão de 0 a 1 ao longo da textura. */
export function fbm(u: number, v: number, cellsX: number, cellsY: number, octaves: number, seed: number): number {
  let sum = 0;
  let weight = 0.5;
  let total = 0;
  for (let i = 0; i < octaves; i++) {
    const scale = 2 ** i;
    sum += weight * valueNoise(u * cellsX * scale, v * cellsY * scale, cellsX * scale, cellsY * scale, seed + i);
    total += weight;
    weight /= 2;
  }
  return sum / total;
}

/**
 * O mesmo que `fbm` para uma textura inteira de `size` × `size`, muito mais rápido:
 * cada oitava sorteia a sua grade uma vez e só interpola.
 */
export function noiseField(size: number, cellsX: number, cellsY: number, octaves: number, seed: number): Float32Array {
  const field = new Float32Array(size * size);
  const total = 2 - 2 ** (1 - octaves);
  for (let octave = 0; octave < octaves; octave++) {
    const columns = cellsX * 2 ** octave;
    const rows = cellsY * 2 ** octave;
    const weight = 2 ** -octave / total;
    const lattice = new Float32Array(columns * rows);
    for (let i = 0; i < lattice.length; i++) lattice[i] = hash(i % columns, Math.floor(i / columns), seed + octave);
    for (let y = 0; y < size; y++) {
      const gridY = (y / size) * rows;
      const top = Math.floor(gridY) * columns;
      const bottom = ((Math.floor(gridY) + 1) % rows) * columns;
      const v = fade(gridY % 1);
      for (let x = 0; x < size; x++) {
        const gridX = (x / size) * columns;
        const left = Math.floor(gridX);
        const right = (left + 1) % columns;
        const u = fade(gridX - left);
        const a = lattice[top + left] + (lattice[top + right] - lattice[top + left]) * u;
        const b = lattice[bottom + left] + (lattice[bottom + right] - lattice[bottom + left]) * u;
        field[y * size + x] += (a + (b - a) * v) * weight;
      }
    }
  }
  return field;
}

/** Sequência aleatória reproduzível. */
export function sequence(seed: number): () => number {
  let i = 0;
  return () => hash(i++, seed, 77);
}

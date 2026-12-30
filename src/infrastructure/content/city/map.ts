import type { Ground, Place, SolidObject, WorldMap } from '@/domain/entities/World';

const WIDTH = 62;
const HEIGHT = 34;

const ground: Ground[] = Array(WIDTH * HEIGHT).fill('grass');
const objects: (SolidObject | null)[] = Array(WIDTH * HEIGHT).fill(null);
const at = (x: number, y: number) => y * WIDTH + x;

function fill(kind: Ground, x: number, y: number, width: number, height: number) {
  for (let j = y; j < y + height; j++) {
    for (let i = x; i < x + width; i++) ground[at(i, j)] = kind;
  }
}

const put = (object: SolidObject, ...tiles: [x: number, y: number][]) => {
  for (const [x, y] of tiles) objects[at(x, y)] = object;
};

/** Prédio cercado de paredes, com uma porta de dois blocos e uma placa ao lado dela. */
function building(area: Omit<Place, 'sign'>, floor: Ground, door: { x: number; side: 'top' | 'bottom' }): Place {
  const { x, y, width, height } = area;
  fill(floor, x, y, width, height);
  for (let i = x; i < x + width; i++) put('wall', [i, y], [i, y + height - 1]);
  for (let j = y; j < y + height; j++) put('wall', [x, j], [x + width - 1, j]);
  const doorY = door.side === 'top' ? y : y + height - 1;
  objects[at(door.x, doorY)] = null;
  objects[at(door.x + 1, doorY)] = null;
  const sign = { x: door.x - 3, y: door.side === 'top' ? y - 1 : y + height };
  put('sign', [sign.x, sign.y], [sign.x + 1, sign.y]);
  return { ...area, sign };
}

// Ruas, calçadas e praça central.
fill('path', 0, 14, WIDTH, 6);
fill('path', 20, 0, 6, HEIGHT);
fill('road', 0, 15, WIDTH, 4);
fill('path', 15, 12, 16, 10);
fill('concrete', 17, 13, 12, 8);

const places: Place[] = [
  building({ name: 'Escritório', description: 'Equipe de TI', x: 3, y: 2, width: 14, height: 10 }, 'carpet', { x: 9, side: 'bottom' }),
  building({ name: 'Escola técnica', description: 'Cursos e aulas', x: 19, y: 1, width: 9, height: 9 }, 'wood', { x: 23, side: 'bottom' }),
  building({ name: 'Data center', description: 'Servidores e redes', x: 30, y: 2, width: 13, height: 10 }, 'metal', { x: 36, side: 'bottom' }),
  building({ name: 'Café', description: 'Cafeteria com Wi-Fi', x: 3, y: 22, width: 13, height: 10 }, 'wood', { x: 9, side: 'top' }),
  building({ name: 'Fliperama', description: 'Jogos eletrônicos', x: 19, y: 24, width: 9, height: 9 }, 'concrete', { x: 23, side: 'top' }),
  building({ name: 'Coworking', description: 'Salas e negócios', x: 30, y: 22, width: 13, height: 10 }, 'tile', { x: 36, side: 'top' }),
  building({ name: 'Banco Cedro', description: 'Agência bancária', x: 47, y: 2, width: 13, height: 10 }, 'tile', { x: 53, side: 'bottom' }),
  building({ name: 'Clínica Íris', description: 'Consultas e exames', x: 47, y: 22, width: 13, height: 10 }, 'tile', { x: 53, side: 'top' }),
];

// Caminhos das portas até a calçada.
for (const [x, y, height] of [[9, 12, 2], [23, 10, 2], [36, 12, 2], [9, 20, 2], [23, 22, 2], [36, 20, 2], [53, 12, 2], [53, 20, 2]]) {
  fill('path', x, y, 2, height);
}

// Escritório: baias e sala de reunião.
put('desk', [5, 5], [6, 5], [5, 8], [6, 8], [13, 8], [14, 8]);
put('whiteboard', [9, 3], [10, 3]);
put('desk', [12, 4], [13, 4]);
put('plant', [4, 3], [15, 3], [4, 10], [15, 10]);

// Escola: lousa, carteiras e estante.
put('whiteboard', [22, 2], [23, 2], [24, 2]);
put('desk', [21, 5], [25, 5], [21, 7], [25, 7]);
put('bookshelf', [20, 2], [26, 2]);

// Data center: fileiras de servidores.
for (const y of [4, 7]) put('server', [32, y], [33, y], [34, y], [39, y], [40, y], [41, y]);
put('desk', [36, 3], [37, 3]);
put('crate', [31, 10], [32, 10]);

// Café: balcão, mesas e sofás.
put('counter', [5, 28], [6, 28], [7, 28], [8, 28]);
put('bookshelf', [5, 30], [6, 30]);
put('table', [6, 25], [12, 25], [12, 28]);
put('sofa', [13, 30], [12, 30]);
put('plant', [4, 23], [14, 23], [14, 27]);

// Fliperama: máquinas nas paredes.
put('arcade', [20, 26], [20, 28], [20, 30], [26, 26], [26, 28], [26, 30]);
put('crate', [21, 31], [25, 31]);

// Coworking: mesas compartilhadas e sofá.
put('table', [33, 26], [34, 26], [39, 26], [40, 26]);
put('desk', [33, 29], [34, 29]);
put('sofa', [40, 30], [39, 30]);
put('whiteboard', [32, 23], [33, 23]);
put('plant', [31, 23], [41, 23], [31, 30]);

// Banco: recepção no caminho de quem entra, espera de um lado e mesas ao fundo.
put('reception', [51, 7], [52, 7], [54, 7], [55, 7]);
put('sofa', [57, 9], [58, 9]);
put('desk', [49, 5], [50, 5], [56, 5], [57, 5]);
put('bookshelf', [53, 3], [54, 3]);
put('plant', [48, 3], [58, 3], [48, 10], [58, 7]);

// Clínica: recepção no meio, sala de espera na entrada e consultórios ao fundo.
put('reception', [51, 27], [52, 27], [54, 27], [55, 27]);
put('sofa', [57, 24], [58, 24], [48, 25], [49, 25]);
put('desk', [49, 29], [50, 29], [56, 29], [57, 29]);
put('server', [58, 27]);
put('plant', [48, 23], [58, 23], [48, 30], [58, 30]);

// Praça e arborização.
put('fountain', [22, 16], [23, 16], [22, 17], [23, 17]);
put('lamp', [16, 13], [29, 13], [16, 20], [29, 20], [5, 14], [41, 14], [5, 19], [41, 19], [51, 14], [57, 14], [51, 19], [57, 19]);
put('cart', [25, 14]);
put('bush', [18, 13], [27, 13], [18, 20], [27, 20]);
put('tree',
  [1, 1], [1, 5], [1, 9], [1, 12], [4, 13], [13, 13], [18, 11], [28, 11], [31, 13], [40, 13],
  [44, 1], [44, 5], [44, 9], [44, 12], [18, 4], [29, 6], [1, 21], [1, 25], [1, 29], [1, 32],
  [6, 20], [13, 20], [17, 24], [17, 29], [29, 25], [28, 30], [32, 20], [40, 20], [44, 21],
  [44, 25], [44, 29], [44, 32], [48, 13], [59, 13], [49, 20], [59, 20], [61, 1], [61, 5], [61, 9],
  [61, 12], [61, 21], [61, 25], [61, 29], [61, 32],
);

export const cityMap: WorldMap = {
  width: WIDTH,
  height: HEIGHT,
  ground,
  objects,
  places,
  spawn: { x: 23, y: 19 },
};

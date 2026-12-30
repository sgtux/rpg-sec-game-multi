import { ConeGeometry, TorusGeometry } from 'three';
import type { SolidObject } from '@/domain/entities/World';
import { Model } from './Model';
import { sequence } from './noise';
import { bushModel, pottedPlantModel, treeModel } from './vegetation';

// Medidas em blocos: 1 bloco equivale a cerca de 1 metro. A frente dos objetos aponta para +z.

function monitor(model: Model, x: number, y: number, z: number, seed: number) {
  model
    .box('gloss', '#15171c', [0.2, 0.015, 0.14], [x, y, z])
    .box('gloss', '#15171c', [0.04, 0.14, 0.03], [x, y, z - 0.02])
    .box('gloss', '#101216', [0.5, 0.31, 0.03], [x, y + 0.11, z])
    .box('glow', '#0b2530', [0.47, 0.28, 0.004], [x, y + 0.125, z + 0.016], { round: 0, power: 1.2 });
  const random = sequence(seed);
  for (let line = 0; line < 7; line++) {
    const width = 0.08 + random() * 0.28;
    model.box('glow', line % 3 === 1 ? '#5fd0ff' : '#4fe0a0', [width, 0.013, 0.004], [x - 0.21 + width / 2, y + 0.365 - line * 0.034, z + 0.02], { round: 0, power: 1.8 });
  }
}

function mug(model: Model, color: string, x: number, y: number, z: number) {
  model
    .tube('gloss', color, 0.036, 0.04, 0.085, [x, y, z], 14)
    .tube('gloss', '#2a160b', 0.033, 0.033, 0.004, [x, y + 0.083, z], 14)
    .add('gloss', color, new TorusGeometry(0.026, 0.007, 6, 12), { at: [x + 0.045, y + 0.045, z] });
}

function desk(): Model {
  const model = new Model()
    .box('wood', '#e8c9a6', [0.98, 0.045, 0.62], [0, 0.7, 0])
    .box('metal', '#3a3f48', [0.04, 0.7, 0.54], [-0.45, 0, 0])
    .box('metal', '#3a3f48', [0.04, 0.7, 0.54], [0.45, 0, 0])
    .box('matte', '#343a45', [0.3, 0.42, 0.5], [0.26, 0.26, 0]);
  for (const y of [0.3, 0.43, 0.56]) model.box('metal', '#a5abb5', [0.12, 0.012, 0.012], [0.26, y, 0.255]);
  monitor(model, -0.05, 0.745, -0.12, 611);
  model
    .box('matte', '#22252b', [0.36, 0.016, 0.12], [-0.05, 0.745, 0.12])
    .box('matte', '#4a4f59', [0.33, 0.006, 0.095], [-0.05, 0.76, 0.12])
    .box('gloss', '#22252b', [0.05, 0.02, 0.08], [0.2, 0.745, 0.13])
    .box('matte', '#a9a59b', [0.16, 0.008, 0.21], [-0.36, 0.745, 0.1], { turn: [0, 0.25, 0] });
  mug(model, '#b5493a', 0.38, 0.745, -0.02);
  return model;
}

function server(): Model {
  const model = new Model()
    .box('metal', '#20242c', [0.86, 1.72, 0.78], [0, 0, 0])
    .box('gloss', '#0a0c10', [0.74, 1.58, 0.02], [0, 0.07, 0.385]);
  const random = sequence(621);
  for (let row = 0; row < 14; row++) {
    const y = 0.11 + row * 0.108;
    model.box('metal', row % 4 === 2 ? '#454d5b' : '#323844', [0.7, 0.088, 0.02], [0, y, 0.4], { round: 0.006 });
    for (let slot = 0; slot < 5; slot++) model.box('gloss', '#101318', [0.075, 0.05, 0.006], [-0.29 + slot * 0.092, y + 0.02, 0.411], { round: 0 });
    for (let led = 0; led < 4; led++) {
      const roll = random();
      const color = roll > 0.88 ? '#ffb13d' : roll > 0.45 ? '#39ffa0' : '#45b8ff';
      model.box('glow', color, [0.016, 0.016, 0.006], [0.19 + led * 0.04, y + 0.036, 0.412], { round: 0, power: 3.2 });
    }
  }
  for (let slit = 0; slit < 6; slit++) model.box('matte', '#0c0e12', [0.6, 0.006, 0.04], [0, 1.718, -0.26 + slit * 0.1], { round: 0 });
  return model;
}

function bookshelf(): Model {
  const model = new Model()
    .box('wood', '#a87850', [0.95, 1.62, 0.04], [0, 0, -0.32])
    .box('wood', '#b98a60', [0.04, 1.62, 0.36], [-0.46, 0, -0.16])
    .box('wood', '#b98a60', [0.04, 1.62, 0.36], [0.46, 0, -0.16]);
  const colors = ['#8f2f28', '#2f5583', '#b98a2f', '#3f6b38', '#573f84', '#c4bfb2', '#2c2f38'];
  const random = sequence(631);
  for (let shelf = 0; shelf < 5; shelf++) {
    const y = 0.04 + shelf * 0.385;
    model.box('wood', '#c4956a', [0.9, 0.03, 0.34], [0, y, -0.16]);
    if (shelf === 4) break;
    for (let x = -0.41; x < 0.38; ) {
      const width = 0.028 + random() * 0.035;
      const height = 0.2 + random() * 0.1;
      if (random() > 0.1) {
        const color = colors[Math.floor(random() * colors.length)];
        model.box('matte', color, [width, height, 0.2], [x + width / 2, y + 0.03, -0.1], { round: 0.005 });
      }
      x += width + 0.004;
    }
  }
  return model;
}

function counter(): Model {
  const model = new Model()
    .box('wood', '#8a5c3b', [1, 0.86, 0.56], [0, 0, 0], { round: 0 })
    .box('gloss', '#40352e', [1, 0.05, 0.68], [0, 0.86, 0.02], { round: 0.012 })
    .box('metal', '#8d7347', [1, 0.025, 0.025], [0, 0.16, 0.33]);
  for (let i = 0; i < 4; i++) model.box('wood', '#6f462b', [0.21, 0.6, 0.02], [-0.375 + i * 0.25, 0.18, 0.285]);
  mug(model, '#ece5d8', -0.3, 0.91, 0.1);
  mug(model, '#ece5d8', -0.16, 0.91, 0.02);
  return model
    .tube('gloss', '#d9d4c8', 0.11, 0.13, 0.015, [0.22, 0.91, 0.08])
    .ball('matte', '#a86a35', 0.05, [0.19, 0.95, 0.09], { scale: [1.3, 0.7, 1] })
    .ball('matte', '#8f5529', 0.05, [0.26, 0.95, 0.06], { scale: [1, 0.7, 1.2] });
}

/** Balcão de recepção: a tela fica voltada para quem atende, com telefone e campainha para o visitante. */
function reception(): Model {
  const model = new Model()
    .box('gloss', '#c9ccd0', [1, 0.84, 0.5], [0, 0, 0], { round: 0 })
    .box('wood', '#a9764c', [1, 0.05, 0.66], [0, 0.84, 0], { round: 0.012 })
    .box('wood', '#8a5c3b', [1, 0.3, 0.02], [0, 0.3, 0.255], { round: 0 })
    .box('glow', '#ffd9a0', [1, 0.018, 0.012], [0, 0.8, 0.262], { round: 0, power: 1.5 })
    .box('matte', '#2b2e35', [1, 0.08, 0.46], [0, 0, 0], { round: 0 })
    .box('gloss', '#15171c', [0.18, 0.015, 0.13], [-0.2, 0.89, -0.04])
    .box('gloss', '#15171c', [0.04, 0.12, 0.03], [-0.2, 0.89, -0.03])
    .box('gloss', '#1b1e25', [0.42, 0.27, 0.03], [-0.2, 0.98, -0.04])
    .box('glow', '#123a4a', [0.38, 0.23, 0.004], [-0.2, 1.0, -0.057], { round: 0, power: 1.6 })
    .box('matte', '#22252b', [0.3, 0.016, 0.1], [-0.2, 0.89, -0.22])
    .box('gloss', '#22252b', [0.15, 0.035, 0.17], [0.18, 0.89, -0.1], { turn: [0.12, 0, 0] })
    .box('gloss', '#0f1115', [0.045, 0.035, 0.19], [0.13, 0.925, -0.1], { round: 0.015 })
    .box('matte', '#a9a59b', [0.15, 0.012, 0.2], [0.36, 0.89, 0.06], { turn: [0, -0.2, 0] });
  return model
    .tube('metal', '#3a3d46', 0.042, 0.042, 0.012, [0.14, 0.89, 0.18], 18)
    .ball('metal', '#d8b45a', 0.036, [0.14, 0.902, 0.18], { scale: [1, 0.75, 1] })
    .ball('metal', '#d8b45a', 0.008, [0.14, 0.934, 0.18]);
}

function lamp(): Model {
  return new Model()
    .tube('metal', '#23262d', 0.17, 0.12, 0.12, [0, 0, 0], 12)
    .tube('metal', '#23262d', 0.09, 0.05, 0.3, [0, 0.12, 0], 12)
    .tube('metal', '#2a2e36', 0.04, 0.032, 1.9, [0, 0.4, 0], 12)
    .tube('metal', '#23262d', 0.05, 0.12, 0.08, [0, 2.26, 0], 8)
    .tube('glow', '#ffc67a', 0.085, 0.11, 0.24, [0, 2.34, 0], 8, { power: 3.4 })
    .tube('metal', '#23262d', 0.17, 0.03, 0.14, [0, 2.58, 0], 8)
    .ball('metal', '#23262d', 0.025, [0, 2.74, 0]);
}

function crate(): Model {
  const model = new Model().box('wood', '#c79a68', [0.72, 0.66, 0.72], [0, 0.02, 0], { round: 0.01 });
  for (const y of [0, 0.58]) {
    for (const z of [-0.35, 0.35]) model.box('wood', '#8f6438', [0.8, 0.12, 0.06], [0, y, z]);
    for (const x of [-0.35, 0.35]) model.box('wood', '#8f6438', [0.06, 0.12, 0.8], [x, y, 0]);
  }
  for (const x of [-0.36, 0.36]) for (const z of [-0.36, 0.36]) model.box('wood', '#7a522c', [0.09, 0.7, 0.09], [x, 0, z]);
  return model.box('matte', '#d5cfc0', [0.2, 0.13, 0.004], [0.05, 0.3, 0.362], { round: 0 });
}

function arcade(): Model {
  const model = new Model()
    .box('gloss', '#2b1a47', [0.76, 0.82, 0.7], [0, 0, -0.02])
    .box('gloss', '#2b1a47', [0.76, 0.86, 0.4], [0, 0.82, -0.17])
    .box('gloss', '#1c1130', [0.76, 0.2, 0.56], [0, 1.6, -0.09])
    .box('glow', '#ff3f9a', [0.66, 0.13, 0.01], [0, 1.635, 0.195], { round: 0, power: 2.2 })
    .box('glow', '#fff0b0', [0.36, 0.035, 0.012], [0, 1.68, 0.2], { round: 0, power: 2.4 })
    .box('gloss', '#08090d', [0.68, 0.56, 0.03], [0, 0.98, 0.04], { turn: [-0.16, 0, 0] })
    .box('glow', '#0d2450', [0.56, 0.43, 0.004], [0, 1.045, 0.06], { round: 0, turn: [-0.16, 0, 0], power: 2 })
    .box('gloss', '#15101f', [0.74, 0.06, 0.32], [0, 0.82, 0.22], { turn: [0.14, 0, 0] })
    .tube('metal', '#c4c8d0', 0.012, 0.012, 0.09, [-0.2, 0.88, 0.24], 8)
    .ball('gloss', '#d63a2e', 0.034, [-0.2, 0.99, 0.24])
    .box('glow', '#ffb13d', [0.05, 0.08, 0.006], [-0.12, 0.42, 0.334], { round: 0, power: 1.8 })
    .box('metal', '#3a3d46', [0.36, 0.3, 0.01], [0, 0.32, 0.328]);
  const random = sequence(641);
  for (let i = 0; i < 11; i++) {
    const color = ['#40e0ff', '#ff5fa8', '#ffe066'][i % 3];
    const y = 1.07 + random() * 0.36;
    model.box('glow', color, [0.045, 0.03, 0.006], [(random() - 0.5) * 0.46, y, 0.082 - (y - 1.045) * 0.16], { round: 0, power: 2.8 });
  }
  for (const [i, color] of ['#39ffa0', '#ffb13d', '#45b8ff'].entries()) {
    model.tube('glow', color, 0.026, 0.026, 0.018, [0.06 + i * 0.09, 0.878, 0.25], 12, { power: 1.5 });
  }
  for (const x of [-0.385, 0.385]) model.box('glow', '#7a3cff', [0.008, 1.5, 0.014], [x, 0.12, 0.02], { round: 0, power: 2 });
  return model;
}

function whiteboard(): Model {
  const model = new Model()
    .box('metal', '#9aa0a8', [1, 0.8, 0.03], [0, 0.72, -0.36])
    .box('gloss', '#dfe3e4', [0.96, 0.74, 0.01], [0, 0.75, -0.342], { round: 0 })
    .box('metal', '#9aa0a8', [0.8, 0.02, 0.07], [0, 0.7, -0.31])
    .box('metal', '#5b606a', [0.03, 0.75, 0.03], [-0.4, 0, -0.36])
    .box('metal', '#5b606a', [0.03, 0.75, 0.03], [0.4, 0, -0.36]);
  const stroke = (color: string, w: number, h: number, x: number, y: number) =>
    model.box('matte', color, [w, h, 0.004], [x, y, -0.335], { round: 0 });
  stroke('#2f5f9e', 0.42, 0.014, -0.2, 1.39);
  stroke('#2f5f9e', 0.3, 0.012, -0.26, 1.32);
  stroke('#2f5f9e', 0.36, 0.012, -0.23, 1.26);
  // Um pequeno diagrama de rede.
  for (const [x, y] of [[0.12, 1.25], [0.36, 1.33], [0.34, 1.05], [0.1, 0.98]]) {
    stroke('#b23a30', 0.1, 0.01, x, y);
    stroke('#b23a30', 0.1, 0.01, x, y + 0.07);
    stroke('#b23a30', 0.01, 0.08, x - 0.05, y);
    stroke('#b23a30', 0.01, 0.08, x + 0.05, y);
  }
  stroke('#3f7a3a', 0.13, 0.01, 0.24, 1.29);
  stroke('#3f7a3a', 0.01, 0.19, 0.11, 1.055);
  stroke('#3f7a3a', 0.13, 0.01, 0.22, 1.06);
  return model.box('gloss', '#b23a30', [0.09, 0.016, 0.016], [-0.1, 0.72, -0.31]).box('gloss', '#2f5f9e', [0.09, 0.016, 0.016], [0.06, 0.72, -0.31]);
}

function table(): Model {
  const model = new Model()
    .box('wood', '#d6ab80', [0.92, 0.045, 0.72], [0, 0.68, 0], { round: 0.02 });
  for (const x of [-0.4, 0.4]) for (const z of [-0.3, 0.3]) model.tube('wood', '#8f6440', 0.02, 0.032, 0.68, [x, 0, z], 10);
  model
    .box('metal', '#8f96a1', [0.34, 0.014, 0.24], [0.14, 0.725, 0.06])
    .box('matte', '#23262d', [0.29, 0.004, 0.11], [0.14, 0.739, 0.03], { round: 0 })
    .box('metal', '#8f96a1', [0.34, 0.23, 0.012], [0.14, 0.735, -0.08], { turn: [-0.25, 0, 0] })
    .box('glow', '#123a4a', [0.31, 0.19, 0.004], [0.14, 0.755, -0.069], { round: 0, turn: [-0.25, 0, 0], power: 1.8 });
  for (let i = 0; i < 4; i++) {
    model.box('glow', '#4fe0a0', [0.1 + (i % 3) * 0.06, 0.01, 0.004], [0.08, 0.8 + i * 0.03, -0.062 - i * 0.0076], { round: 0, power: 1.8 });
  }
  mug(model, '#ece5d8', -0.28, 0.725, 0.12);
  return model;
}

/** Carrinho de lanches, com chapa, vitrine e guarda-sol listrado. */
function cart(): Model {
  const model = new Model()
    .box('gloss', '#b3312c', [0.9, 0.5, 0.56], [0, 0.3, 0], { round: 0.03 })
    .box('matte', '#efe6d2', [0.92, 0.1, 0.58], [0, 0.5, 0], { round: 0.015 })
    .box('metal', '#a9adb3', [0.96, 0.04, 0.62], [0, 0.8, 0], { round: 0.012 })
    .box('metal', '#5c5f66', [0.36, 0.03, 0.4], [-0.24, 0.84, 0], { round: 0.008 })
    .box('glow', '#ffcf8a', [0.3, 0.16, 0.02], [0.24, 0.86, 0.2], { round: 0, power: 1.3 })
    .tube('metal', '#c9ccd1', 0.018, 0.018, 1.25, [0.38, 0.82, -0.2], 10)
    .tube('matte', '#33343a', 0.13, 0.13, 0.05, [0, 0, 0], 20);
  for (const x of [-0.3, 0.3]) {
    model.add('matte', '#26272c', new TorusGeometry(0.15, 0.03, 8, 24), { at: [x, 0.18, 0.31] });
    model.add('matte', '#26272c', new TorusGeometry(0.15, 0.03, 8, 24), { at: [x, 0.18, -0.31] });
  }
  for (let i = 0; i < 3; i++) {
    model.capsule('matte', '#a3452c', 0.02, 0.2, [-0.34 + i * 0.1, 0.89, 0], { turn: [Math.PI / 2, 0, 0] });
  }
  model.tube('gloss', '#c8372f', 0.035, 0.03, 0.12, [0.12, 0.84, 0.08], 12);
  model.tube('gloss', '#e0b53a', 0.035, 0.03, 0.12, [0.12, 0.84, -0.06], 12);
  // Guarda-sol em gomos alternados.
  for (let i = 0; i < 10; i++) {
    const color = i % 2 ? '#efe6d2' : '#b3312c';
    model.add('matte', color, new ConeGeometry(0.72, 0.26, 3, 1, false, (i * Math.PI) / 5, Math.PI / 5), { at: [0.3, 2.1, -0.12] });
  }
  return model;
}

function sofa(): Model {
  return new Model()
    .box('matte', '#5a2835', [0.98, 0.26, 0.74], [0, 0.08, 0], { round: 0.05 })
    .box('matte', '#66303e', [0.98, 0.5, 0.2], [0, 0.3, -0.27], { round: 0.08 })
    .box('matte', '#733848', [0.45, 0.15, 0.52], [-0.235, 0.32, 0.08], { round: 0.055 })
    .box('matte', '#733848', [0.45, 0.15, 0.52], [0.235, 0.32, 0.08], { round: 0.055 })
    .box('matte', '#c29a4e', [0.26, 0.24, 0.09], [-0.28, 0.46, -0.1], { round: 0.04, turn: [-0.3, 0.2, 0] })
    .box('wood', '#6b4228', [0.06, 0.08, 0.06], [-0.42, 0, 0.3])
    .box('wood', '#6b4228', [0.06, 0.08, 0.06], [0.42, 0, 0.3]);
}

/** Ocupa 2×2 blocos, com a origem no encontro deles. A água é animada à parte. */
function fountain(): Model {
  const stone = '#8d8a88';
  return new Model()
    .tube('matte', '#77747a', 0.99, 0.95, 0.1, [0, 0, 0], 40)
    .add('matte', stone, new TorusGeometry(0.86, 0.09, 10, 48), { turn: [Math.PI / 2, 0, 0], at: [0, 0.4, 0] })
    .tube('matte', '#7d7a7c', 0.9, 0.9, 0.32, [0, 0.08, 0], 40)
    .tube('matte', '#33424b', 0.8, 0.8, 0.02, [0, 0.4, 0], 40)
    .tube('matte', stone, 0.2, 0.11, 0.3, [0, 0.4, 0])
    .tube('matte', stone, 0.1, 0.1, 0.4, [0, 0.65, 0])
    .tube('matte', stone, 0.1, 0.44, 0.17, [0, 1.0, 0], 32)
    .add('matte', '#9a9794', new TorusGeometry(0.42, 0.035, 8, 36), { turn: [Math.PI / 2, 0, 0], at: [0, 1.17, 0] })
    .tube('matte', stone, 0.07, 0.04, 0.28, [0, 1.15, 0]);
}

export const PROP_MODELS: Record<Exclude<SolidObject, 'wall' | 'sign'>, () => Model> = {
  tree: treeModel, bush: bushModel, plant: pottedPlantModel,
  desk, server, bookshelf, counter, reception, lamp, crate, arcade, whiteboard, table, sofa, fountain, cart,
};

import { Group, Mesh, SphereGeometry, TorusGeometry, type BufferGeometry } from 'three';
import type { LookId } from '@/domain/entities/World';
import { RUN_SPEED, WALK_SPEED } from '@/domain/services/movement';
import { characterMaterial } from './materials';
import { Model } from './Model';
import { cheer, isPlayful, perStyle } from './style';

interface Look {
  skin: string;
  hair: string;
  top: string;
  topShade: string;
  pants: string;
  shoes: string;
  head: 'short' | 'long' | 'bun' | 'hood' | 'cap' | 'curly';
  detail: 'zip' | 'tie' | 'vest' | 'print' | 'lapel' | 'pocket' | 'scarf' | 'badge';
  accent: string;
}

const LOOKS: Record<LookId, Look> = {
  capuz: {
    skin: '#d9a884', hair: '#1c1c24', top: '#3a3a48', topShade: '#2a2a35', pants: '#34415c',
    shoes: '#c9c9c9', head: 'hood', detail: 'pocket', accent: '#8a8a99',
  },
  jaqueta: {
    skin: '#bd8058', hair: '#3d2115', top: '#9c2f26', topShade: '#742019', pants: '#2b3140',
    shoes: '#5e4230', head: 'long', detail: 'zip', accent: '#e6dcc8',
  },
  social: {
    skin: '#7d4c31', hair: '#171114', top: '#9dbad4', topShade: '#7a9ab8', pants: '#282834',
    shoes: '#1c1c22', head: 'bun', detail: 'tie', accent: '#27456b',
  },
  colete: {
    skin: '#cf9870', hair: '#c47a22', top: '#46566a', topShade: '#344152', pants: '#564e3d',
    shoes: '#3b2c20', head: 'cap', detail: 'vest', accent: '#e08f24',
  },
  moletom: {
    skin: '#633b29', hair: '#20130f', top: '#62479a', topShade: '#4b3576', pants: '#2b5358',
    shoes: '#dad7cc', head: 'curly', detail: 'print', accent: '#f2d06b',
  },
  terno: {
    skin: '#e6b995', hair: '#7f838c', top: '#424b59', topShade: '#333b47', pants: '#3a424f',
    shoes: '#1b1d22', head: 'short', detail: 'lapel', accent: '#e9e6df',
  },
  recepcaoBanco: {
    skin: '#c48c66', hair: '#2a1a12', top: '#1f5a4c', topShade: '#174439', pants: '#23262e',
    shoes: '#17181c', head: 'short', detail: 'scarf', accent: '#d9a441',
  },
  recepcaoClinica: {
    skin: '#dcab88', hair: '#6b3418', top: '#d5e6e4', topShade: '#a9c6c4', pants: '#33555c',
    shoes: '#e4e2da', head: 'bun', detail: 'scarf', accent: '#2f8f96',
  },
  segurancaBanco: {
    skin: '#8a5638', hair: '#14161c', top: '#1d2433', topShade: '#141a26', pants: '#171a22',
    shoes: '#0f1013', head: 'cap', detail: 'badge', accent: '#e0b64c',
  },
  segurancaClinica: {
    skin: '#5f3a28', hair: '#0f0d0e', top: '#2e3f36', topShade: '#212e27', pants: '#1b1e22',
    shoes: '#0f1013', head: 'short', detail: 'badge', accent: '#cfd4da',
  },
  juridico: {
    skin: '#b97d58', hair: '#241812', top: '#5b2f4d', topShade: '#44223a', pants: '#26242c',
    shoes: '#17161a', head: 'long', detail: 'lapel', accent: '#efe6e0',
  },
  financas: {
    skin: '#e2b595', hair: '#a9a7a2', top: '#5a6152', topShade: '#444a3e', pants: '#393a34',
    shoes: '#2b2019', head: 'short', detail: 'tie', accent: '#8c6a2a',
  },
  conselho: {
    skin: '#6f452f', hair: '#c9c6c2', top: '#22262f', topShade: '#171a21', pants: '#1d2027',
    shoes: '#0f1013', head: 'bun', detail: 'scarf', accent: '#b23a48',
  },
  lanchonete: {
    skin: '#c98f6b', hair: '#4a2a18', top: '#7a4a2c', topShade: '#5b3620', pants: '#2c2a30',
    shoes: '#3b2c20', head: 'bun', detail: 'pocket', accent: '#efe3cf',
  },
  ambulante: {
    skin: '#9c6644', hair: '#b3312c', top: '#e9e2d2', topShade: '#c9bfa9', pants: '#3a4660',
    shoes: '#33302e', head: 'cap', detail: 'vest', accent: '#b3312c',
  },
  fliperama: {
    skin: '#e6bd9c', hair: '#c2418a', top: '#20303f', topShade: '#16222d', pants: '#1f1f28',
    shoes: '#d8d4e2', head: 'curly', detail: 'print', accent: '#4fe0d0',
  },
  tecnologia: {
    skin: '#8a5a3d', hair: '#191417', top: '#2f6d6a', topShade: '#225250', pants: '#35363e',
    shoes: '#dcd8cf', head: 'long', detail: 'zip', accent: '#e9d9a8',
  },
};

const HIP = 0.84;
const THIGH = 0.4;
const SHOULDER = 0.5;
const UPPER_ARM = 0.27;

/** Peças de cada articulação, com a origem no ponto em que ela gira. */
type Bone = 'body' | 'head' | 'armLeft' | 'armRight' | 'forearm' | 'thigh' | 'shin';

/** Roupas e cabelos mais vivos; a pele fica como é. */
function cheerful(look: Look): Look {
  const paint = (color: string) => `#${cheer(color).getHexString()}`;
  const { hair, top, topShade, pants, shoes, accent } = look;
  return {
    ...look, hair: paint(hair), top: paint(top), topShade: paint(topShade), pants: paint(pants), shoes: paint(shoes), accent: paint(accent),
  };
}

function bodyModel(look: Look): Model {
  const { top, topShade, accent, pants, skin } = look;
  const model = new Model({ exact: true })
    .capsule('matte', pants, 0.14, 0.06, [0, 0.0, 0], { scale: [1.12, 0.85, 0.82] })
    .capsule('matte', top, 0.152, 0.24, [0, 0.27, 0], { scale: [1.12, 1, 0.76] })
    .capsule('matte', top, 0.085, 0.24, [0, 0.475, 0], { turn: [0, 0, Math.PI / 2], scale: [1, 1, 0.98] })
    .tube('matte', topShade, 0.158, 0.155, 0.05, [0, 0.07, 0], 20, { scale: [1.08, 1, 0.8] })
    .tube('matte', skin, 0.052, 0.05, 0.12, [0, 0.53, 0], 14);
  const front = 0.112;
  switch (look.detail) {
    case 'zip':
      model
        .box('matte', accent, [0.085, 0.42, 0.03], [0, 0.1, front - 0.012], { round: 0.012 })
        .box('matte', topShade, [0.06, 0.13, 0.03], [-0.065, 0.42, 0.085], { turn: [-0.3, 0, -0.35] })
        .box('matte', topShade, [0.06, 0.13, 0.03], [0.065, 0.42, 0.085], { turn: [-0.3, 0, 0.35] });
      break;
    case 'tie':
      model
        .box('matte', accent, [0.045, 0.3, 0.014], [0, 0.18, front + 0.002], { round: 0.006 })
        .box('matte', '#c9dcec', [0.07, 0.04, 0.03], [-0.045, 0.515, 0.06], { turn: [0, 0, -0.4] })
        .box('matte', '#c9dcec', [0.07, 0.04, 0.03], [0.045, 0.515, 0.06], { turn: [0, 0, 0.4] });
      break;
    case 'vest':
      model
        .capsule('matte', accent, 0.165, 0.2, [0, 0.28, 0], { scale: [1.1, 1, 0.79] })
        .tube('matte', '#f3efe0', 0.169, 0.169, 0.035, [0, 0.25, 0], 24, { scale: [1.1, 1, 0.8] })
        .box('matte', topShade, [0.02, 0.36, 0.02], [0, 0.12, 0.122]);
      break;
    case 'print':
      model
        .box('matte', accent, [0.13, 0.03, 0.012], [0, 0.35, front + 0.001], { round: 0.005 })
        .box('matte', accent, [0.03, 0.1, 0.012], [0, 0.26, front + 0.004], { round: 0.005 });
      break;
    case 'lapel':
      model
        .box('matte', accent, [0.09, 0.24, 0.02], [0, 0.28, front - 0.006], { round: 0.01 })
        .box('matte', '#7a2430', [0.036, 0.23, 0.014], [0, 0.27, front + 0.006], { round: 0.005 })
        .box('matte', topShade, [0.05, 0.27, 0.022], [-0.06, 0.25, front - 0.002], { turn: [0, 0, 0.2] })
        .box('matte', topShade, [0.05, 0.27, 0.022], [0.06, 0.25, front - 0.002], { turn: [0, 0, -0.2] });
      break;
    case 'scarf':
      model
        .add('matte', accent, new TorusGeometry(0.066, 0.022, 8, 20), { turn: [Math.PI / 2, 0, 0], at: [0, 0.505, 0.012] })
        .box('matte', accent, [0.05, 0.13, 0.02], [0.02, 0.37, front - 0.004], { round: 0.008, turn: [0, 0, 0.18] })
        .box('matte', topShade, [0.012, 0.3, 0.016], [-0.01, 0.1, front], { round: 0.004 })
        .box('matte', '#f2efe6', [0.06, 0.026, 0.012], [-0.08, 0.36, front - 0.012], { round: 0.004 });
      break;
    case 'badge':
      model
        .tube('matte', '#0c0d10', 0.166, 0.166, 0.05, [0, 0.045, 0], 24, { scale: [1.09, 1, 0.82] })
        .box('matte', accent, [0.05, 0.038, 0.02], [0, 0.05, 0.135], { round: 0.006 })
        .ball('matte', accent, 0.024, [0.075, 0.385, front - 0.012], { scale: [1, 1.25, 0.4] })
        .box('matte', '#0c0d10', [0.046, 0.09, 0.034], [-0.175, 0.04, 0.03], { round: 0.008 })
        .box('matte', '#0c0d10', [0.034, 0.055, 0.028], [-0.105, 0.44, 0.085], { round: 0.008 })
        .box('matte', topShade, [0.04, 0.24, 0.014], [0, 0.22, front + 0.002], { round: 0.005 });
      break;
    case 'pocket':
      model
        .box('matte', topShade, [0.2, 0.1, 0.03], [0, 0.12, front - 0.006], { round: 0.014 })
        .capsule('matte', accent, 0.006, 0.12, [-0.035, 0.42, front - 0.004])
        .capsule('matte', accent, 0.006, 0.12, [0.035, 0.42, front - 0.004]);
      break;
  }
  return model;
}

/** Calota de cabelo: cobre o topo e a nuca e deixa o rosto livre. */
const hairCap = (radius: number, reach: number) => new SphereGeometry(radius, 24, 16, 0, Math.PI * 2, 0, reach);

function addFace(model: Model, hair: string, y: number) {
  model.box('matte', '#7a4038', [0.045, 0.009, 0.01], [0, y - 0.072, 0.097], { round: 0.004 });
  for (const side of [-1, 1]) {
    model
      .ball('matte', '#efeae4', 0.016, [side * 0.042, y + 0.012, 0.1], { scale: [1.2, 0.8, 0.6] })
      .ball('matte', '#17131a', 0.0095, [side * 0.042, y + 0.012, 0.11])
      .box('matte', hair, [0.042, 0.009, 0.012], [side * 0.042, y + 0.038, 0.105], { round: 0.004 });
  }
}

/** Olhos grandes, bochechas e sorriso. */
function addCartoonFace(model: Model, hair: string, y: number) {
  model.add('matte', '#a83a4a', new TorusGeometry(0.024, 0.005, 6, 14, Math.PI), { turn: [0, 0, Math.PI], at: [0, y - 0.052, 0.103] });
  for (const side of [-1, 1]) {
    model
      .ball('matte', '#ffffff', 0.027, [side * 0.043, y + 0.006, 0.094], { scale: [0.95, 1.25, 0.6] })
      .ball('matte', '#33265c', 0.018, [side * 0.041, y + 0.004, 0.107], { scale: [0.95, 1.3, 0.5] })
      .ball('matte', '#ffffff', 0.006, [side * 0.041 + 0.006, y + 0.014, 0.116])
      .ball('matte', '#ff9aa8', 0.016, [side * 0.074, y - 0.036, 0.083], { scale: [1, 0.65, 0.5] })
      .box('matte', hair, [0.034, 0.008, 0.012], [side * 0.043, y + 0.046, 0.1], { round: 0.004, turn: [0, 0, side * -0.15] });
  }
}

function headModel({ skin, hair, head, top, topShade }: Look): Model {
  const y = 0.15;
  const model = new Model({ exact: true })
    .ball('matte', skin, 0.118, [0, y, 0], { scale: [0.92, 1.12, 1] })
    .ball('matte', skin, 0.075, [0, y - 0.07, 0.03], { scale: [0.95, 0.8, 0.95] })
    .ball('matte', skin, 0.018, [0, y - 0.015, 0.12], { scale: [0.8, 1.3, 1] })
    .ball('matte', skin, 0.024, [-0.108, y - 0.01, 0], { scale: [0.5, 1.1, 0.8] })
    .ball('matte', skin, 0.024, [0.108, y - 0.01, 0], { scale: [0.5, 1.1, 0.8] });
  if (isPlayful()) addCartoonFace(model, hair, y);
  else addFace(model, hair, y);
  const cap = (radius: number, reach: number, tilt: number, color = hair) =>
    model.add('matte', color, hairCap(radius, reach), { turn: [tilt, 0, 0], scale: [0.98, 1.1, 1.04], at: [0, y + 0.012, -0.008] });
  switch (head) {
    case 'short':
      cap(0.125, 1.5, -0.5);
      break;
    case 'long':
      cap(0.129, 1.6, -0.5);
      model
        .capsule('matte', hair, 0.075, 0.16, [0, y - 0.09, -0.07], { scale: [1.35, 1, 0.7] })
        .capsule('matte', hair, 0.028, 0.16, [-0.105, y - 0.06, 0.02])
        .capsule('matte', hair, 0.028, 0.16, [0.105, y - 0.06, 0.02]);
      break;
    case 'bun':
      cap(0.126, 1.6, -0.55);
      model.ball('matte', hair, 0.062, [0, y + 0.13, -0.075]);
      break;
    case 'curly':
      for (let i = 0; i < 34; i++) {
        const height = 1 - (i / 34) * 1.25;
        const ring = Math.sqrt(1 - height * height);
        const angle = i * 2.399963;
        const z = Math.sin(angle) * ring;
        if (z > 0.45 && height < 0.45) continue;
        model.ball('matte', hair, 0.046, [Math.cos(angle) * ring * 0.125, y + 0.02 + height * 0.135, z * 0.125 - 0.012]);
      }
      break;
    case 'cap':
      cap(0.123, 1.75, -0.6, '#3a2413');
      model
        .add('matte', hair, hairCap(0.132, 1.35), { turn: [-0.1, 0, 0], scale: [0.98, 1, 1.04], at: [0, y + 0.03, 0] })
        .tube('matte', hair, 0.085, 0.085, 0.012, [0, y + 0.052, 0.125], 20, { scale: [1, 1, 0.95] });
      break;
    case 'hood':
      cap(0.123, 1.35, -0.3);
      model
        .add('matte', top, hairCap(0.155, 1.95), { turn: [-1.0, 0, 0], scale: [0.96, 1.08, 1], at: [0, y + 0.005, -0.016] })
        .add('matte', topShade, new TorusGeometry(0.127, 0.02, 8, 28), { turn: [-0.12, 0, 0], scale: [0.98, 1.18, 1], at: [0, y - 0.005, 0.045] })
        .add('matte', top, new TorusGeometry(0.095, 0.045, 8, 24), { turn: [Math.PI / 2, 0, 0], scale: [1.15, 1, 0.95], at: [0, 0.005, -0.015] });
      break;
  }
  return model;
}

function limbModels(look: Look): Record<Exclude<Bone, 'body' | 'head'>, Model> {
  const { top, topShade, pants, shoes, skin } = look;
  const upperArm = () =>
    new Model({ exact: true }).capsule('matte', top, 0.052, UPPER_ARM - 0.05, [0, -UPPER_ARM / 2, 0]).ball('matte', top, 0.066, [0, -0.01, 0]);
  return {
    armLeft: upperArm(),
    armRight: upperArm(),
    forearm: new Model({ exact: true })
      .capsule('matte', top, 0.044, 0.16, [0, -0.11, 0])
      .tube('matte', topShade, 0.045, 0.047, 0.035, [0, -0.225, 0], 14)
      .ball('matte', skin, 0.04, [0, -0.265, 0.004], { scale: [0.75, 1.25, 1] }),
    thigh: new Model({ exact: true }).capsule('matte', pants, 0.077, THIGH - 0.1, [0, -THIGH / 2, 0]),
    shin: new Model({ exact: true })
      .capsule('matte', pants, 0.06, 0.24, [0, -0.17, 0])
      .box('matte', shoes, [0.095, 0.075, 0.22], [0, -0.44, 0.035], { round: 0.034 })
      .box('matte', '#26262a', [0.1, 0.022, 0.228], [0, -0.443, 0.035], { round: 0.01 }),
  };
}

const geometriesOf = perStyle((outfit: LookId): Record<Bone, BufferGeometry> => {
  const look = isPlayful() ? cheerful(LOOKS[outfit]) : LOOKS[outfit];
  const models: Record<Bone, Model> = { body: bodyModel(look), head: headModel(look), ...limbModels(look) };
  return Object.fromEntries(
    Object.entries(models).map(([bone, model]) => [bone, model.build().get('matte')!]),
  ) as Record<Bone, BufferGeometry>;
});

const approach = (from: number, to: number, rate: number) => from + (to - from) * Math.min(1, rate);

/** Corpo articulado de um personagem, de frente para +z. */
export class CharacterModel {
  readonly root = new Group();
  private readonly body: Mesh;
  private readonly head: Mesh;
  private readonly limbs: { arm: Mesh; forearm: Mesh; thigh: Mesh; shin: Mesh; side: number }[];
  /** De desenho, o rosto se ergue para a câmera, que olha de cima. */
  private readonly lift = isPlayful() ? 0.3 : 0;
  private stride = 0;
  /** 0 parado, 1 em movimento. */
  private effort = 0;
  /** 0 caminhando, 1 correndo. */
  private haste = 0;

  constructor(outfit: LookId, private clock = Math.random() * 10) {
    const geometry = geometriesOf(outfit);
    const part = (bone: Bone, parent: Group | Mesh, x: number, y: number) => {
      const mesh = new Mesh(geometry[bone], characterMaterial());
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.position.set(x, y, 0);
      parent.add(mesh);
      return mesh;
    };
    this.body = part('body', this.root, 0, HIP);
    this.head = part('head', this.body, 0, 0.59);
    this.limbs = [-1, 1].map((side) => {
      const arm = part(side < 0 ? 'armLeft' : 'armRight', this.body, side * 0.205, SHOULDER - 0.02);
      const thigh = part('thigh', this.root, side * 0.083, HIP - 0.01);
      return { side, arm, forearm: part('forearm', arm, 0, -UPPER_ARM), thigh, shin: part('shin', thigh, 0, -THIGH) };
    });
    if (isPlayful()) {
      // Cabeça grande e corpo baixinho.
      this.root.scale.set(1.22, 0.7, 1.22);
      this.head.scale.set(1.75, 2.85, 1.75);
      this.head.position.y = 0.52;
    }
    this.animate(0, 0);
  }

  /** `seconds` desde o último quadro; `speed` em blocos por segundo. */
  animate(seconds: number, speed: number) {
    this.clock += seconds;
    this.effort = approach(this.effort, Math.min(1, speed / 1.6), seconds * 12);
    const pace = Math.min(1, Math.max(0, (speed - WALK_SPEED) / (RUN_SPEED - WALK_SPEED)));
    if (speed > 0.1) this.haste = approach(this.haste, pace, seconds * 9);
    const { effort, haste } = this;
    /** Mistura a pose de caminhada com a de corrida. */
    const pose = (walk: number, run: number) => (walk + (run - walk) * haste) * effort;
    // Radianos por bloco percorrido, para os pés acompanharem o chão em qualquer velocidade.
    this.stride += seconds * speed * (3.4 - 0.36 * haste);
    if (effort < 0.02) this.stride = 0;
    const breath = Math.sin(this.clock * 1.7) * (1 - effort);
    for (const { side, arm, forearm, thigh, shin } of this.limbs) {
      const swing = Math.sin(this.stride) * side;
      const lift = Math.max(0, Math.cos(this.stride) * side);
      thigh.rotation.x = -swing * pose(0.46, 0.72);
      shin.rotation.x = pose(0.06, 0.18) + lift * pose(0.62, 1.15);
      arm.rotation.x = swing * pose(0.36, 0.62) + breath * 0.015;
      arm.rotation.z = side * (0.1 + breath * 0.012);
      forearm.rotation.x = -(0.16 + pose(0.12, 0.75));
    }
    this.body.position.y = HIP - pose(0.012, 0.015) + Math.abs(Math.cos(this.stride)) * pose(0.014, 0.03);
    this.body.rotation.set(pose(0.02, 0.11), Math.sin(this.stride) * pose(0.06, 0.09), 0);
    this.body.scale.y = 1 + breath * 0.006;
    this.head.rotation.set(-pose(0.01, 0.07) - this.lift, Math.sin(this.clock * 0.6) * 0.16 * (1 - effort), 0);
  }
}

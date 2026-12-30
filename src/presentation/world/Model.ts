import {
  BoxGeometry, BufferAttribute, CapsuleGeometry, Color, CylinderGeometry, SphereGeometry, type BufferGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Finish } from './materials';
import { cheer, isPlayful } from './style';

type Triple = [x: number, y: number, z: number];

interface Placement {
  at?: Triple;
  turn?: Triple;
  scale?: Triple;
  /** Multiplica a cor; acima de 1 a peça brilha (só no acabamento `glow`). */
  power?: number;
}

/** Junta formas simples, já coloridas, numa malha por acabamento. */
export class Model {
  private readonly parts = new Map<Finish, BufferGeometry[]>();
  private readonly isCheerful: boolean;

  /** No visual infantil as cores são avivadas, a menos que já venham prontas em `exact`. */
  constructor({ exact = false } = {}) {
    this.isCheerful = isPlayful() && !exact;
  }

  add(finish: Finish, color: string, geometry: BufferGeometry, { at, turn, scale, power = 1 }: Placement = {}): this {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    if (scale) part.scale(...scale);
    if (turn) part.rotateX(turn[0]).rotateZ(turn[2]).rotateY(turn[1]);
    if (at) part.translate(...at);
    const { r, g, b } = this.isCheerful
      ? cheer(color).multiplyScalar(power)
      : new Color(color).multiplyScalar(power);
    const count = part.getAttribute('position').count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) colors.set([r, g, b], i * 3);
    part.setAttribute('color', new BufferAttribute(colors, 3));
    return this.addRaw(finish, part);
  }

  /** Geometria não indexada que já traz posição, normal, uv e cor. */
  addRaw(finish: Finish, geometry: BufferGeometry): this {
    this.parts.set(finish, [...(this.parts.get(finish) ?? []), geometry]);
    return this;
  }

  /** Caixa de quinas arredondadas, apoiada em `at` pelo centro da base. */
  box(finish: Finish, color: string, [w, h, d]: Triple, [x, y, z]: Triple, options: Omit<Placement, 'at'> & { round?: number } = {}): this {
    const { round = 0.02, ...placement } = options;
    const radius = Math.min(round, w / 2.1, h / 2.1, d / 2.1);
    const geometry = radius > 0.004 ? new RoundedBoxGeometry(w, h, d, 2, radius) : new BoxGeometry(w, h, d);
    return this.add(finish, color, geometry, { ...placement, at: [x, y + h / 2, z] });
  }

  /** Cilindro ou cone, apoiado pela base. */
  tube(finish: Finish, color: string, bottom: number, top: number, height: number, [x, y, z]: Triple, sides = 20, placement: Omit<Placement, 'at'> = {}): this {
    return this.add(finish, color, new CylinderGeometry(top, bottom, height, sides), { ...placement, at: [x, y + height / 2, z] });
  }

  ball(finish: Finish, color: string, radius: number, at: Triple, placement: Omit<Placement, 'at'> = {}): this {
    return this.add(finish, color, new SphereGeometry(radius, 20, 14), { ...placement, at });
  }

  capsule(finish: Finish, color: string, radius: number, length: number, at: Triple, placement: Omit<Placement, 'at'> = {}): this {
    return this.add(finish, color, new CapsuleGeometry(radius, length, 5, 12), { ...placement, at });
  }

  build(): Map<Finish, BufferGeometry> {
    return new Map([...this.parts].map(([finish, geometries]) => [finish, mergeGeometries(geometries)]));
  }
}

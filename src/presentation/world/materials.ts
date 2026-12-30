import {
  DataTexture, DoubleSide, MeshBasicMaterial, MeshStandardMaterial, MeshToonMaterial, RedFormat, Vector3,
  type Material, type MeshToonMaterialParameters, type Texture,
} from 'three';
import { playfulTexture } from './playfulSurfaces';
import { isPlayful, perStyle } from './style';
import { surface, type SurfaceId } from './surfaces';

/** Acabamentos das peças modeladas em código. A cor vem de cada vértice. */
export type Finish = 'matte' | 'gloss' | 'metal' | 'wood' | 'glow' | 'leaf';

/** Valores que os shaders leem a cada quadro. */
export const shared = {
  time: { value: 0 },
  /** Jogador visto da câmera, em (x/z, y/z, profundidade). */
  focus: { value: new Vector3(0, 0, 0) },
};

/** Abre um recorte pontilhado no que fica entre a câmera e o jogador. */
const CUTOUT = /* glsl */ `
  {
    vec2 toFocus = -vViewPosition.xy / vViewPosition.z - uFocus.xy;
    float reach = length(toFocus) * uFocus.z;
    if (vViewPosition.z < uFocus.z - 0.75 && reach < 1.25) {
      float keep = smoothstep(0.55, 1.25, reach) * 0.9 + 0.1;
      float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      if (grain > keep) discard;
    }
  }
`;

interface Effects {
  cutout?: boolean;
  /** Balanço do vento, proporcional à altura do vértice. */
  sway?: number;
}

function withEffects<T extends Material>(material: T, { cutout = false, sway = 0 }: Effects): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.time;
    shader.uniforms.uFocus = shared.focus;
    if (cutout) {
      shader.fragmentShader = `uniform vec3 uFocus;\n${shader.fragmentShader}`.replace(
        '#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${CUTOUT}`,
      );
    }
    if (sway) {
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          float gust = sin(uTime * 1.3 + instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.5)
            + 0.4 * sin(uTime * 3.1 + instanceMatrix[3].x * 2.0 + position.x * 3.0);
          transformed.x += gust * position.y * ${sway.toFixed(3)};
        #endif`,
      );
      // Folhas finas: os dois lados recebem a luz como se fossem o volume da planta.
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        'float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;',
      );
    }
  };
  material.customProgramCacheKey = () => `cidade-${cutout}-${sway}`;
  return material;
}

let steps: DataTexture | null = null;
/** Luz em três degraus, como num desenho animado. */
function toon(parameters: MeshToonMaterialParameters = {}) {
  if (!steps) {
    steps = new DataTexture(new Uint8Array([165, 215, 255]), 3, 1, RedFormat);
    steps.needsUpdate = true;
  }
  return new MeshToonMaterial({ vertexColors: true, gradientMap: steps, ...parameters });
}

function createPlayfulFinishes(): Record<Finish, Material> {
  const plain = withEffects(toon(), { cutout: true });
  return {
    matte: plain, gloss: plain, metal: plain, wood: plain,
    glow: new MeshBasicMaterial({ vertexColors: true }),
    leaf: withEffects(toon(), { cutout: true, sway: 0.012 }),
  };
}

const createRealisticFinishes = (): Record<Finish, Material> => ({
  matte: withEffects(new MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), { cutout: true }),
  gloss: withEffects(new MeshStandardMaterial({ vertexColors: true, roughness: 0.28 }), { cutout: true }),
  metal: withEffects(new MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.75 }), { cutout: true }),
  wood: withEffects(
    new MeshStandardMaterial({ vertexColors: true, ...surface('wood'), roughness: 1 }), { cutout: true },
  ),
  // As cores passam de 1 de propósito: é o que faz o brilho vazar em volta.
  glow: new MeshBasicMaterial({ vertexColors: true }),
  leaf: withEffects(
    new MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: DoubleSide }), { cutout: true, sway: 0.012 },
  ),
});

const finishes = perStyle(() => (isPlayful() ? createPlayfulFinishes() : createRealisticFinishes()));
export const finishMaterials = () => finishes('all');

const skins = perStyle(() => (isPlayful() ? toon() : new MeshStandardMaterial({ vertexColors: true, roughness: 0.78 })));
/** Personagens nunca são recortados. */
export const characterMaterial = () => skins('all');

export const grassMaterial = () =>
  withEffects(
    isPlayful()
      ? toon({ side: DoubleSide })
      : new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: DoubleSide }),
    { sway: 0.16 },
  );

/** Placa com luz própria, fraca o bastante para o brilho não borrar as letras. */
export const signMaterial = (texture: Texture) =>
  withEffects(
    new MeshStandardMaterial({ color: '#3a3a3a', map: texture, emissiveMap: texture, emissive: '#ffffff', emissiveIntensity: isPlayful() ? 0.85 : 0.62, roughness: 0.9 }),
    { cutout: true },
  );

/** No visual infantil, piso e parede ficam mais escuros que os personagens, para eles se destacarem. */
const SURFACE_SHADE = '#a19dbb';

export const surfaceMaterial = (id: SurfaceId, { cutout = false } = {}) =>
  withEffects(
    isPlayful()
      ? toon({ map: playfulTexture(id), color: SURFACE_SHADE })
      : new MeshStandardMaterial({ ...surface(id), vertexColors: true, roughness: 1, metalness: id === 'metal' ? 0.45 : 0 }),
    { cutout },
  );

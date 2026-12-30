import {
  ACESFilmicToneMapping, Color, DirectionalLight, Fog, HalfFloatType, HemisphereLight, MathUtils, NeutralToneMapping,
  PCFShadowMap, PerspectiveCamera, PMREMGenerator, PointLight, Scene, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { shared } from './materials';
import type { LightSource } from './scenery';
import { isPlayful } from './style';

const NIGHT = {
  sky: '#0a0f18', toneMapping: ACESFilmicToneMapping, exposure: 1.15, environment: 0.22, bloom: 0.42, lamps: 1,
  ambient: ['#8ea6d6', '#2b2620', 0.95], light: ['#a9c1ff', 1.7],
} as const;
/** Noite de desenho: azulada e sem breu, com os postes acesos. */
const CARTOON_NIGHT = {
  sky: '#100e2c', toneMapping: NeutralToneMapping, exposure: 1, environment: 0, bloom: 0.3, lamps: 0.3,
  ambient: ['#8088ff', '#2c2560', 0.62], light: ['#c2c8ff', 1],
} as const;
const FIELD_OF_VIEW = 30;
const PITCH = MathUtils.degToRad(50);
/** Leve giro da câmera: mostra dois lados das coisas e mantém "para cima" quase reto na tela. */
const YAW = MathUtils.degToRad(22);
const VISIBLE_ROWS = 9.5;
const VISIBLE_COLUMNS = 9;
const POINT_LIGHTS = 8;
const MOON_OFFSET = new Vector3(-9, 15, 5);

/** Do mais bonito ao mais leve; desce sozinho quando o computador não acompanha. */
const QUALITY = [
  { pixelRatio: 2, bloom: true, shadows: true },
  { pixelRatio: 1, bloom: true, shadows: true },
  { pixelRatio: 1, bloom: false, shadows: true },
  { pixelRatio: 0.75, bloom: false, shadows: false },
];
const SLOW_FRAME_MS = 30;
const MEASURED_FRAMES = 90;

/** Câmera, luzes e pós-processamento. */
export class Stage3D {
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 80);
  readonly canvas: HTMLCanvasElement;
  private readonly renderer: WebGLRenderer;
  private readonly labels = new CSS2DRenderer();
  private readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly mood = isPlayful() ? CARTOON_NIGHT : NIGHT;
  private readonly moon = new DirectionalLight(...this.mood.light);
  private readonly lamps: PointLight[] = [];
  private readonly target = new Vector3();
  private readonly offset = new Vector3();
  private readonly observer: ResizeObserver;
  private quality = 0;
  private frames = 0;
  private elapsed = 0;

  constructor(private readonly parent: HTMLElement, private readonly sources: LightSource[]) {
    this.renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = this.mood.toneMapping;
    this.renderer.toneMappingExposure = this.mood.exposure;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.canvas = this.renderer.domElement;
    this.labels.domElement.className = 'actor-tags';
    parent.append(this.canvas, this.labels.domElement);

    this.scene.background = new Color(this.mood.sky);
    this.scene.fog = new Fog(this.mood.sky, 20, 40);
    const generator = new PMREMGenerator(this.renderer);
    this.scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = this.mood.environment;
    generator.dispose();
    this.scene.add(new HemisphereLight(...this.mood.ambient));

    this.moon.castShadow = true;
    this.moon.shadow.mapSize.set(2048, 2048);
    this.moon.shadow.bias = -0.0004;
    this.moon.shadow.normalBias = 0.03;
    this.moon.shadow.radius = 3;
    Object.assign(this.moon.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 45 });
    this.scene.add(this.moon, this.moon.target);
    for (let i = 0; i < POINT_LIGHTS; i++) {
      const lamp = new PointLight('#ffffff', 0, 9, 1.7);
      this.lamps.push(lamp);
      this.scene.add(lamp);
    }

    this.composer = new EffectComposer(this.renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }));
    this.bloom = new UnrealBloomPass(new Vector2(1, 1), this.mood.bloom, 0.55, 1);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(parent);
    this.resize();
  }

  /** Chama `update` a cada quadro, com o intervalo em milissegundos, e desenha. */
  start(update: (delta: number) => void) {
    let last = performance.now();
    this.renderer.setAnimationLoop(() => {
      const now = performance.now();
      const elapsed = now - last;
      last = now;
      shared.time.value = now / 1000;
      update(Math.min(elapsed, 250));
      this.draw();
      this.adaptQuality(elapsed);
    });
  }

  /** Centraliza a câmera, de uma vez ou com atraso suave. */
  follow(point: Vector3, delta: number | null) {
    this.target.lerp(point, delta === null ? 1 : 1 - Math.exp(-delta / 110));
    this.camera.position.copy(this.target).add(this.offset);
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();

    // O mapa de sombras anda em saltos de um bloco: movê-lo aos poucos faria as bordas tremerem.
    this.moon.target.position.copy(this.target).round();
    this.moon.position.copy(this.moon.target.position).add(MOON_OFFSET);
    this.placeLamps();

    const focus = new Vector3(point.x, point.y + 0.85, point.z).applyMatrix4(this.camera.matrixWorldInverse);
    shared.focus.value.set(focus.x / -focus.z, focus.y / -focus.z, -focus.z);
  }

  dispose() {
    this.observer.disconnect();
    this.renderer.setAnimationLoop(null);
    this.scene.environment?.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
    this.labels.domElement.remove();
  }

  /** Só as luzes mais próximas são calculadas; as demais estão fora da tela ou quase. */
  private placeLamps() {
    const nearest = this.sources
      .map((source) => ({ source, distance: source.position.distanceTo(this.target) }))
      .sort((a, b) => a.distance - b.distance);
    const limit = nearest[POINT_LIGHTS]?.distance ?? Infinity;
    this.lamps.forEach((lamp, i) => {
      const found = nearest[i];
      lamp.visible = Boolean(found);
      if (!found) return;
      const { position, color, intensity, reach } = found.source;
      lamp.position.copy(position);
      lamp.color.set(color);
      lamp.distance = reach;
      // Some aos poucos perto do limite, para a troca de luzes não aparecer.
      lamp.intensity = this.mood.lamps * intensity * MathUtils.smoothstep(limit - found.distance, 0, 2.5);
    });
  }

  private draw() {
    if (QUALITY[this.quality].bloom) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
    this.labels.render(this.scene, this.camera);
  }

  private adaptQuality(elapsed: number) {
    // Aba em segundo plano ou travada por outro motivo: não conta.
    if (elapsed > 500 || this.quality === QUALITY.length - 1) return;
    this.frames++;
    this.elapsed += elapsed;
    if (this.frames < MEASURED_FRAMES) return;
    if (this.elapsed / this.frames > SLOW_FRAME_MS) {
      this.quality++;
      this.moon.castShadow = QUALITY[this.quality].shadows;
      this.resize();
    }
    this.frames = this.elapsed = 0;
  }

  private resize() {
    const width = Math.max(1, this.parent.clientWidth);
    const height = Math.max(1, this.parent.clientHeight);
    const pixelRatio = Math.min(window.devicePixelRatio, QUALITY[this.quality].pixelRatio);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.labels.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    const span = 2 * Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
    const reach = Math.min(28, Math.max(VISIBLE_ROWS / span, VISIBLE_COLUMNS / (span * this.camera.aspect)));
    this.offset.setFromSphericalCoords(reach, Math.PI / 2 - PITCH, YAW);
    const fog = this.scene.fog as Fog;
    fog.near = reach + 5;
    fog.far = reach + 21;
  }
}

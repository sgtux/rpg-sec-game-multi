import { CanvasTexture, Group, Mesh, PlaneGeometry, SRGBColorSpace } from 'three';
import type { Place, WorldMap } from '@/domain/entities/World';
import { finishMaterials, signMaterial } from './materials';
import { Model } from './Model';
import { isPlayful } from './style';

const WIDTH = 2.3;
const HEIGHT = 0.92;
const POST = 1.5;
const PIXELS = 1024;
const fontName = () => (isPlayful() ? 'Fredoka' : 'IBM Plex Sans');

/** Escreve no maior tamanho que couber na largura. */
function write(context: CanvasRenderingContext2D, text: string, size: number, y: number) {
  const { width } = context.canvas;
  const fontOf = (pixels: number) => `600 ${pixels}px "${fontName()}", system-ui, sans-serif`;
  context.font = fontOf(size);
  const fit = Math.min(1, (width * 0.88) / context.measureText(text).width);
  context.font = fontOf(size * fit);
  context.fillText(text, width / 2, y);
}

function signTexture({ name, description }: Place, color: string): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = PIXELS;
  canvas.height = Math.round((PIXELS * HEIGHT) / WIDTH);
  const context = canvas.getContext('2d')!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const draw = () => {
    const { width, height } = canvas;
    context.fillStyle = isPlayful() ? '#25225a' : '#10151f';
    context.fillRect(0, 0, width, height);
    context.fillStyle = color;
    context.fillRect(0, height - 22, width, 22);
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#ffffff';
    write(context, isPlayful() ? name : name.toUpperCase(), 172, height * 0.33);
    context.fillStyle = isPlayful() ? '#ffc93c' : color;
    write(context, description, 116, height * 0.71);
    texture.needsUpdate = true;
  };
  draw();
  // A fonte do site pode chegar depois da cena: redesenha quando estiver pronta.
  document.fonts.load(`600 100px "${fontName()}"`).then(draw, () => undefined);
  return texture;
}

/** Placas na entrada de cada lugar, inclinadas para a câmera, que nunca gira. */
export function createSigns(map: WorldMap, colorOf: (place: Place) => string): Group {
  const group = new Group();
  const structure = new Model()
    .box('metal', '#23262d', [0.08, POST, 0.08], [-0.75, 0, 0])
    .box('metal', '#23262d', [0.08, POST, 0.08], [0.75, 0, 0])
    .box('matte', '#4b4a50', [1.75, 0.09, 0.3], [0, 0, 0])
    .box('metal', '#23262d', [WIDTH + 0.1, HEIGHT + 0.1, 0.07], [0, POST - 0.17, 0], { turn: [-0.35, 0, 0] })
    .build();
  for (const place of map.places) {
    const sign = new Group();
    // Ocupa dois blocos; o centro é a divisa entre eles.
    sign.position.set(place.sign.x + 1, 0, place.sign.y + 0.5);
    sign.rotation.y = 0.38;
    for (const [finish, geometry] of structure) {
      const mesh = new Mesh(geometry, finishMaterials()[finish]);
      mesh.castShadow = mesh.receiveShadow = true;
      sign.add(mesh);
    }
    const face = new Mesh(new PlaneGeometry(WIDTH, HEIGHT).translate(0, 0, 0.042), signMaterial(signTexture(place, colorOf(place))));
    face.position.y = POST - 0.17 + (HEIGHT + 0.1) / 2;
    face.rotation.x = -0.35;
    sign.add(face);
    group.add(sign);
  }
  return group;
}

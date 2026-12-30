/** O dedo é o ponteiro principal: celular ou tablet. */
export const TOUCH = '(pointer: coarse)';
/** Celular em pé. */
export const UPRIGHT_PHONE = '(pointer: coarse) and (orientation: portrait) and (max-width: 899px)';

// O TypeScript não traz `lock`, porque nem todo navegador tem.
type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

/**
 * Deita a tela. O navegador só permite em tela cheia e em resposta a um toque.
 * Onde não der, como no iPhone, `RotateNotice` pede que a pessoa gire o aparelho.
 */
export async function enterLandscape(): Promise<void> {
  if (!window.matchMedia(TOUCH).matches) return;
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    await (screen.orientation as LockableOrientation).lock?.('landscape');
  } catch {
    // Recusado ou inexistente: o jogo segue, e o aviso aparece se a tela estiver em pé.
  }
}

/** Sair da tela cheia também solta a orientação. */
export function leaveLandscape() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
}

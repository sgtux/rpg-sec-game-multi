import { setFeature, useFeature } from '../features';

/** Troca entre o visual realista e o infantil, a qualquer momento. */
export function LayoutSwitch() {
  const isOn = useFeature('layoutInfantil');
  return (
    <button
      className="layout-switch"
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={() => setFeature('layoutInfantil', !isOn)}
    >
      <i aria-hidden="true" />
      Visual infantil
    </button>
  );
}

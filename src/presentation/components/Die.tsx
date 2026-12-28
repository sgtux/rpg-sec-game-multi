import { useEffect, useState } from 'react';
import { rollDie } from '@/domain/services/random';
import { prefersReducedMotion } from '../theme/reducedMotion';

const GRID = [14, 28, 42];
/** Posições dos pontos numa grade 3×3, para cada face. */
const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export function Die({ value, className = '' }: { value: number; className?: string }) {
  return (
    <svg className={`die ${className}`} viewBox="0 0 56 56" role="img" aria-label={`Dado: ${value}`}>
      <rect x="2" y="2" width="52" height="52" rx="11" />
      {PIPS[value].map((pip) => (
        <circle key={pip} cx={GRID[pip % 3]} cy={GRID[Math.floor(pip / 3)]} r="3.6" />
      ))}
    </svg>
  );
}

/** Dado trocando de face; puramente visual, o resultado já foi definido pelo caso de uso. */
export function RollingDie() {
  const [value, setValue] = useState(() => rollDie(Math.random));
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => setValue(rollDie(Math.random)), 90);
    return () => clearInterval(interval);
  }, []);
  return <Die value={value} className="rolling-a" />;
}

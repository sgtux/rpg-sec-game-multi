import { MAX_METER } from '@/domain/rules';

export function SegmentMeter({ value, variant }: { value: number; variant: 'rep' | 'heat' | 'energy' }) {
  return (
    <div className={`seg ${variant}`} role="img" aria-label={`${value} de ${MAX_METER}`}>
      {Array.from({ length: MAX_METER }, (_, i) => (
        <i key={i} className={i < value ? 'on' : undefined} />
      ))}
    </div>
  );
}

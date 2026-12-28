export function MoralGauge({ moral }: { moral: number }) {
  return (
    <div className="gbar">
      <i className="gmark" style={{ left: `${((moral + 10) / 20) * 100}%` }} />
    </div>
  );
}

const WIDTH = 520;
const HEIGHT = 120;
const LEFT = 34;
const RIGHT = 10;
const TOP = 10;
const BOTTOM = 18;

export function MoralSparkline({ history }: { history: number[] }) {
  const count = history.length;
  const last = history[count - 1];
  const x = (i: number) => LEFT + (count > 1 ? i / (count - 1) : 0) * (WIDTH - LEFT - RIGHT);
  const y = (value: number) => TOP + (1 - (value + 10) / 20) * (HEIGHT - TOP - BOTTOM);
  const path = history
    .map((value, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(value).toFixed(1)}`)
    .join(' ');

  return (
    <svg
      className="spark"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Moralidade ao longo das semanas, de ${history[0]} a ${last}`}
    >
      <defs>
        <linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={HEIGHT - BOTTOM}>
          <stop offset="0" stopColor="#40e0ff" />
          <stop offset=".5" stopColor="#8a93ab" />
          <stop offset="1" stopColor="#ff428c" />
        </linearGradient>
      </defs>
      <line className="zero" x1={LEFT} x2={WIDTH - RIGHT} y1={y(0)} y2={y(0)} />
      {[10, 0, -10].map((value) => (
        <text key={value} x={LEFT - 6} y={y(value) + 4} textAnchor="end">
          {value > 0 ? `+${value}` : value}
        </text>
      ))}
      <text x={LEFT} y={HEIGHT - 3}>semana 1</text>
      <text x={WIDTH - RIGHT} y={HEIGHT - 3} textAnchor="end">semana {count}</text>
      <path className="ln" d={path} />
      <circle cx={x(count - 1)} cy={y(last)} r="5" fill="#fff" stroke="#0c1017" strokeWidth="2" />
    </svg>
  );
}

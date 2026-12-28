const ACCENT_FILL = { fill: 'var(--accent)' };
const ACCENT_STROKE = { stroke: 'var(--accent)' };

/** Um quadradinho flutuante por nível alcançado. */
const LEVEL_MARKS = [[28, 50], [168, 64], [44, 112], [154, 118], [100, 18]];

function Eyes({ moral }: { moral: number }) {
  if (moral >= 3) {
    return (
      <>
        <circle cx="88" cy="100" r="5.5" style={ACCENT_FILL} />
        <circle cx="112" cy="100" r="5.5" style={ACCENT_FILL} />
      </>
    );
  }
  if (moral <= -3) {
    return (
      <>
        {moral <= -6 && (
          <>
            <path d="M76 94l17 7v5l-17-4z" fill="#40e0ff" opacity=".7" />
            <path d="M124 94l-17 7v5l17-4z" fill="#ff428c" opacity=".7" />
          </>
        )}
        <path d="M79 94l17 7v5l-17-4zM121 94l-17 7v5l17-4z" style={ACCENT_FILL} />
      </>
    );
  }
  return (
    <>
      <rect x="80" y="98" width="16" height="5" rx="2.5" style={ACCENT_FILL} />
      <rect x="104" y="98" width="16" height="5" rx="2.5" style={ACCENT_FILL} />
    </>
  );
}

function Desk() {
  return (
    <>
      <path d="M44 200l14-34h84l14 34z" fill="#0c1119" style={ACCENT_STROKE} strokeWidth="2" />
      <path d="M70 176h60M76 184h48" style={ACCENT_STROKE} strokeWidth="2" opacity=".6" />
    </>
  );
}

function Grin() {
  return (
    <>
      <path d="M82 122q18 14 36 0" fill="none" style={ACCENT_STROKE} strokeWidth="3" strokeLinecap="round" />
      <path d="M90 124v6M100 126v6M110 124v6" style={ACCENT_STROKE} strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

function Headset() {
  return (
    <>
      <path d="M56 100c0-46 88-46 88 0" fill="none" style={ACCENT_STROKE} strokeWidth="4" />
      <rect x="50" y="96" width="9" height="20" rx="4" style={ACCENT_FILL} />
      <rect x="141" y="96" width="9" height="20" rx="4" style={ACCENT_FILL} />
      <path d="M54 116q6 18 28 20" fill="none" style={ACCENT_STROKE} strokeWidth="2.5" />
    </>
  );
}

export function Avatar({ name, moral, level }: { name: string; moral: number; level: number }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`Avatar de ${name}`}>
      <defs>
        <radialGradient id="ag" cx="50%" cy="46%" r="56%">
          <stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: 0.4 }} />
          <stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="#0a0e15" />
      <rect width="200" height="200" fill="url(#ag)" />
      {LEVEL_MARKS.slice(0, level).map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="9"
          height="9"
          rx="2"
          transform={`rotate(20 ${x} ${y})`}
          style={ACCENT_FILL}
          opacity={0.35 + i * 0.1}
        />
      ))}
      {level >= 2 && <Desk />}
      <path d="M22 200c2-40 38-56 78-56s76 16 78 56z" fill="#232c3e" />
      <path d="M84 146l8 22M116 146l-8 22" style={ACCENT_STROKE} strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M52 104c0-46 22-70 48-70s48 24 48 70c0 30-20 48-48 48s-48-18-48-48z"
        fill="#1a2232"
        stroke="#2f3b54"
        strokeWidth="2"
      />
      <ellipse cx="100" cy="106" rx="32" ry="37" fill="#070a10" />
      <Eyes moral={moral} />
      {moral <= -5 && <Grin />}
      {level >= 3 && moral > -3 && <Headset />}
      {moral >= 5 && (
        <path d="M100 164l11 4v9c0 6-5 11-11 13-6-2-11-7-11-13v-9z" style={ACCENT_FILL} />
      )}
    </svg>
  );
}

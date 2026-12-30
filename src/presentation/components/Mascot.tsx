/** Bit, o robô que orienta o jogador no visual infantil. */
export function Mascot() {
  return (
    <svg className="mascot" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 24V12" stroke="#5a4bd1" strokeWidth="5" strokeLinecap="round" />
      <circle cx="60" cy="10" r="7" fill="#ffc93c" />
      <rect x="6" y="50" width="14" height="26" rx="7" fill="#ff8fc7" />
      <rect x="100" y="50" width="14" height="26" rx="7" fill="#ff8fc7" />
      <rect x="16" y="22" width="88" height="74" rx="28" fill="#7c6cf2" />
      <rect x="26" y="34" width="68" height="48" rx="20" fill="#f4f1ff" />
      <ellipse cx="46" cy="56" rx="7" ry="9" fill="#33265c" />
      <ellipse cx="74" cy="56" rx="7" ry="9" fill="#33265c" />
      <circle cx="49" cy="52" r="2.6" fill="#fff" />
      <circle cx="77" cy="52" r="2.6" fill="#fff" />
      <path d="M51 70q9 8 18 0" fill="none" stroke="#33265c" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="35" cy="68" r="4.5" fill="#ffb3c7" />
      <circle cx="85" cy="68" r="4.5" fill="#ffb3c7" />
      <rect x="38" y="99" width="44" height="17" rx="8.5" fill="#5a4bd1" />
    </svg>
  );
}

const PALETTES = [
  ['#4338ca', '#6366f1'],
  ['#0f766e', '#14b8a6'],
  ['#0369a1', '#38bdf8'],
  ['#6d28d9', '#a78bfa'],
  ['#b45309', '#f59e0b'],
  ['#be123c', '#fb7185'],
];

function hashName(str = '') {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) % 10000;
  }
  return h;
}

export function CompanyAvatar({ name = '', size = 34 }) {
  const [c1, c2] = PALETTES[hashName(name) % PALETTES.length];
  const letter = (name || 'C').trim().charAt(0).toUpperCase();
  return (
    <div
      className="company-avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: size >= 36 ? 11 : 9,
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
        fontSize: Math.round(size * 0.42),
      }}
    >
      {letter}
    </div>
  );
}

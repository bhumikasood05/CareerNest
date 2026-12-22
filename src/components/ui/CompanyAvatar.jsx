const PALETTES = [
  ['#0f5c47', '#10b981'],
  ['#141413', '#3d3b36'],
  ['#b45309', '#d96b27'],
  ['#0369a1', '#0ea5e9'],
  ['#5b3fa6', '#8b5cf6'],
  ['#b42336', '#e11d48'],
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

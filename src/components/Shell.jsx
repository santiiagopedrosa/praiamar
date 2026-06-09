/**
 * Recriação vetorial da concha do logótipo.
 * Escala sem perder qualidade — usada no hero, navbar, "sobre" e footer.
 */
export default function Shell({ size = 220, ribs = 'var(--bay)', fill = 'var(--sand)', style }) {
  const lines = [];
  for (let a = -78; a <= 78; a += 12) {
    const rad = (a * Math.PI) / 180;
    lines.push(
      <line
        key={a}
        x1="100"
        y1="186"
        x2={100 + Math.sin(rad) * 190}
        y2={186 - Math.cos(rad) * 190}
        stroke={ribs}
        strokeWidth="3.2"
      />
    );
  }
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={style} aria-hidden="true">
      <defs>
        <clipPath id="shellClip">
          <path d="M100 188 C 89 188 80 183 72 175 C 57 177 43 167 39 152 C 25 146 17 130 23 114 C 14 102 17 83 29 73 C 27 57 39 43 55 41 C 61 27 77 19 92 23 C 97 17 103 17 108 23 C 123 19 139 27 145 41 C 161 43 173 57 171 73 C 183 83 186 102 177 114 C 183 130 175 146 161 152 C 157 167 143 177 128 175 C 120 183 111 188 100 188 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#shellClip)">
        <rect width="200" height="200" fill={fill} />
        {lines}
      </g>
    </svg>
  );
}

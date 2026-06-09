/** Divisor ondulado entre secções — a "linha de maré". */
export default function Tide({ top, bottom }) {
  return (
    <div style={{ background: bottom, lineHeight: 0 }}>
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 70, display: 'block' }}
        aria-hidden="true"
      >
        <path
          d="M0,40 C180,70 360,8 540,30 C720,52 900,10 1080,28 C1260,46 1380,30 1440,38 L1440,0 L0,0 Z"
          fill={top}
        />
      </svg>
    </div>
  );
}

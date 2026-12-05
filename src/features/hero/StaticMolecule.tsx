/** 2D stand-in for the 3D molecule (no WebGL, scene off, reduced motion or while loading). */
export function StaticMolecule() {
  const atoms: [number, number, number, string][] = [
    [200, 200, 30, "rgb(var(--c-brand))"],
    [282, 158, 26, "rgb(var(--c-pop))"],
    [120, 152, 26, "rgb(var(--c-brand))"],
    [208, 292, 24, "rgb(var(--c-sun))"],
    [350, 190, 16, "#eaf7ef"],
    [296, 82, 16, "#eaf7ef"],
    [50, 196, 22, "rgb(var(--c-pop))"],
    [118, 74, 16, "#eaf7ef"],
  ];
  const bonds: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 4],
    [1, 5],
    [2, 6],
    [2, 7],
  ];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <circle cx="200" cy="200" r="178" fill="none" stroke="rgb(var(--c-sun))" strokeWidth="9" />
      <rect
        x="330"
        y="318"
        width="20"
        height="78"
        rx="10"
        transform="rotate(-45 340 357)"
        fill="rgb(var(--c-pop))"
      />
      {bonds.map(([i, j]) => {
        const a = atoms[i];
        const b = atoms[j];
        return a && b ? (
          <line
            key={`${i}-${j}`}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            stroke="#cfe9da"
            strokeWidth="9"
          />
        ) : null;
      })}
      {atoms.map(([x, y, r, fill], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={fill} />
      ))}
    </svg>
  );
}

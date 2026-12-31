// Decorative neural-network line art (replaces the reference's botanical corners).
const nodes: [number, number][] = [
  [30, 60], [30, 140], [30, 220], [30, 300],
  [130, 30], [130, 110], [130, 190], [130, 270], [130, 340],
  [230, 70], [230, 160], [230, 250], [230, 330],
  [320, 120], [320, 220], [320, 300],
];
const layers = [[0, 1, 2, 3], [4, 5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15]];

const edges: [number, number][] = [];
for (let l = 0; l < layers.length - 1; l++)
  for (const a of layers[l]) for (const b of layers[l + 1]) edges.push([a, b]);

export function NeuralArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 350 370" fill="none" aria-hidden="true" className={className}>
      <g stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="var(--accent)" fillOpacity="0.08" />
          <circle cx={x} cy={y} r="3.2" fill="var(--accent)" fillOpacity={i % 3 === 0 ? 0.9 : 0.55} />
        </g>
      ))}
    </svg>
  );
}

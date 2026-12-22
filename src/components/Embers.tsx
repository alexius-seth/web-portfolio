// left %, size px, seconds to cross the screen, seconds already elapsed at load
const EMBERS = [
  [4, 3, 26, 3], [11, 2, 34, 20], [19, 4, 30, 11], [27, 2, 24, 17], [36, 3, 38, 29],
  [44, 2, 28, 6], [53, 4, 36, 14], [61, 2, 25, 21], [69, 3, 32, 8], [77, 2, 29, 25],
  [85, 4, 35, 31], [93, 2, 27, 12],
];

export function Embers() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {EMBERS.map(([left, size, seconds, elapsed], i) => (
        <span
          key={left}
          className={`ember ${i % 3 ? "bg-crimson" : "bg-gold"}`}
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${seconds}s`,
            animationDelay: `-${elapsed}s`,
          }}
        />
      ))}
    </div>
  );
}

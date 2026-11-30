// A learning path drawn as a transit-style line: one stop per step,
// filled stops for steps that are done. Purely visual; callers provide
// the text equivalent (for example "2 of 7 done").

export default function RouteLine({
  color,
  done,
  className = "",
}: {
  color: string;
  /** One boolean per stop, in order. */
  done: boolean[];
  className?: string;
}) {
  return (
    <div className={`flex items-center ${className}`} aria-hidden>
      {done.map((isDone, i) => {
        const segmentDone = isDone && (done[i + 1] ?? false);
        return (
          <div key={i} className={`flex items-center ${i < done.length - 1 ? "flex-1" : ""}`}>
            <span
              className="block w-3 h-3 rounded-full shrink-0"
              style={{
                border: `2px solid ${color}`,
                background: isDone ? color : "var(--bg-card)",
              }}
            />
            {i < done.length - 1 && (
              <span
                className="block h-1 flex-1 rounded-full"
                style={{ background: color, opacity: segmentDone ? 1 : 0.35 }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

type WaveEdgeProps = {
  position: "top" | "bottom";
  color: string;
  className?: string;
};

export function WaveEdge({ position, color, className = "" }: WaveEdgeProps) {
  const flip = position === "bottom" ? "rotate-180" : "";
  const anchor = position === "top" ? "-top-[39px]" : "-bottom-[39px]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 w-full overflow-hidden leading-none h-[40px] ${anchor} ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className={`block w-full h-full ${flip}`}
        fill="none"
      >
        <path
          d="M0 22C120 4 240 4 360 22C480 38 600 38 720 22C840 4 960 4 1080 22C1200 38 1320 38 1440 22V40H0V22Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

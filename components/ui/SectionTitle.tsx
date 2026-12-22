type SectionTitleProps = {
  title: string;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  title,
  id,
  align = "center",
  className = "",
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  return (
    <h2
      id={id}
      className={`type-h2 text-[var(--color-cocoa-800)] ${alignClass} ${className}`.trim()}
    >
      {title}
    </h2>
  );
}

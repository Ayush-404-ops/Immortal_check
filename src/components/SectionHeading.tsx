import Reveal from "./Reveal";

interface SectionHeadingProps {
  id: string;
  num: string;
  title: string;
  sub?: string;
  /** CSS color for the number badge and underline */
  color?: string;
}

export default function SectionHeading({
  id,
  num,
  title,
  sub,
  color = "var(--color-orange)",
}: SectionHeadingProps) {
  return (
    <Reveal className="section-head mb-8 sm:mb-10" from="left">
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="section-badge shrink-0"
          style={{ ["--c" as string]: color }}
        >
          {num}
        </span>
        <div className="min-w-0">
          <h2 id={id} className="section-title text-paper">
            {title}
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 14"
            className="mt-2 h-3 w-40 sm:w-56 overflow-visible"
            fill="none"
          >
            <path
              className="draw"
              d="M3 8 C 24 -2, 40 16, 62 7 S 100 -1, 122 8 S 160 16, 182 6 S 208 4, 217 8"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      {sub && (
        <p className="mt-4 max-w-xl text-sm sm:text-base text-paper-dim leading-relaxed">
          {sub}
        </p>
      )}
    </Reveal>
  );
}

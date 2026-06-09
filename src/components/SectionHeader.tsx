import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} mb-14`}>
      <Reveal>
        {eyebrow && (
          <div className="inline-flex items-center gap-3 text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            <span className="w-8 h-px bg-gold" />
            {eyebrow}
            <span className="w-8 h-px bg-gold" />
          </div>
        )}
      </Reveal>
      <Reveal delay={100}>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
          {title.split(" ").map((w, i) =>
            i === title.split(" ").length - 1 ? (
              <span key={i} className="text-gradient-gold">
                {" "}
                {w}
              </span>
            ) : (
              <span key={i}>{i === 0 ? "" : " "}{w}</span>
            )
          )}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p className="mt-5 text-white/60 text-base sm:text-lg leading-relaxed">{subtitle}</p>
        </Reveal>
      )}
      <Reveal delay={300}>
        <div className="divider-gold" />
      </Reveal>
    </div>
  );
}

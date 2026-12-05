export default function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl text-maroon-deep md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-relaxed text-charcoal-soft">{intro}</p>}
    </div>
  );
}

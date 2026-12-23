import { Reveal } from "@/components/motion/reveal";
import { generalData, type Testimonial } from "@/lib/generalData";
import { cn } from "@/lib/utils";

function Quote({ t, lead = false }: { t: Testimonial; lead?: boolean }) {
  return (
    <figure className={cn("flex h-full flex-col justify-between gap-6 rounded-xl border border-primary/40 bg-card p-6", lead && "md:p-8")}>
      <blockquote className={cn(lead ? "font-display text-3xl leading-tight tracking-tight md:text-4xl" : "text-[17px] leading-relaxed")}>
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="text-sm">
        <span className="block font-semibold">{t.name}</span>
        <span className="block text-muted-foreground">{t.title}</span>
        <span className="block text-muted-foreground">
          {t.relationship} · {t.date}
        </span>
      </figcaption>
    </figure>
  );
}

/** LinkedIn recommendations: the first one large, the rest side by side below it. */
export function Testimonials() {
  const [lead, ...rest] = generalData.testimonials;
  if (!lead) return null;
  return (
    <div className="grid gap-4 pt-8">
      <Reveal>
        <Quote t={lead} lead />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {rest.map((t, i) => (
          <Reveal key={t.name} delay={(i + 1) * 0.08} className="h-full">
            <Quote t={t} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

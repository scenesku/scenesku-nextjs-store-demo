import type { CategoryConfig } from "@/lib/categories";
import { DEFAULT_CONFIG } from "@/lib/categories";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface HeroProps {
  config?: CategoryConfig;
}

export function Hero({ config = DEFAULT_CONFIG }: HeroProps) {
  const banner = config.banner ?? DEFAULT_CONFIG.banner;

  return (
    <section className="pt-6 pb-2.5" id="top">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="card hero-card overflow-hidden relative">
          <ImageWithFallback
            src={banner!}
            alt={`${config.label} — lifestyle product photography`}
            fill
            className="object-cover object-top"
            fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
          />
          <div className={`absolute inset-0 bg-linear-to-r ${config.heroOverlay}`} />
          <div className="card-inner relative z-1" style={{ padding: "22px" }}>
            <span className="pill" style={{ background: "rgba(0,0,0,0.4)", borderColor: "rgba(255,255,255,0.15)" }}>
              <span className="pill-dot" />
              <span className="text-white/90">{config.label}</span>
            </span>

            <h1 className="text-[clamp(28px,4.5vw,44px)] leading-[1.03] font-extrabold text-white mt-2.5 mb-3 tracking-tight drop-shadow-lg max-w-170">
              {config.slug
                ? `Shop ${config.label} — curated products at great prices`
                : "Premium electronics — shop the latest products"}
            </h1>

            <p className="text-white/70 text-base max-w-[58ch]">
              {config.slug
                ? `Browse our ${config.label.toLowerCase()} collection. Free shipping over $50, 30-day returns, and 1-year warranty on all products.`
                : "Browse our curated electronics collection. Free shipping over $50, 30-day returns, and 1-year warranty on all products."}
            </p>

            <div className="flex gap-2.5 flex-wrap mt-3.5">
              <a href="#shop" className="btn btn-primary px-10!">Shop Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

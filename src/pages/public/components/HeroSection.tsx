
import "@/HomeApp.css";
import "@/HomeIndex.css";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  showCTA?: boolean;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage: string;
  minHeight?: string;
}

const HeroSection = ({
  title,
  subtitle,
  showCTA = false,
  ctaText = "استكشف الآن",
  ctaHref = "#featured-books",
  backgroundImage,
  minHeight = "70vh",
}: HeroSectionProps) => (
  <section className="relative flex items-center justify-center overflow-hidden text-center" style={{ minHeight }}>
    <div
      className="absolute inset-0 animate-hero-zoom bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    />
    <div className="absolute inset-0 bg-primary/60" />
    <div className="animate-fade-in-up relative z-10 px-4 text-primary-foreground">
      <h1 className="mb-4 text-4xl font-black leading-tight drop-shadow-lg md:text-6xl">{title}</h1>
      {subtitle && <p className="mb-6 text-lg font-medium opacity-95 drop-shadow md:text-xl">{subtitle}</p>}
      {showCTA && (
        <a
          href={ctaHref}
          className="inline-block rounded-lg bg-secondary px-8 py-3 text-lg font-bold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
        >
          {ctaText}
        </a>
      )}
    </div>
  </section>
);

export default HeroSection;

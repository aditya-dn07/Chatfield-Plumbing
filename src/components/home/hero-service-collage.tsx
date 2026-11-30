import { ResponsiveImage } from "@/components/ui/responsive-image";
import { ServiceIcon } from "@/components/visuals/icons";
import { heroServices } from "@/lib/content/hero-services";

export function HeroServiceCollage() {
  return <nav className="hero-service-collage" aria-label="Explore our four service categories">
    {heroServices.map((service, index) => <a className="hero-collage-tile" href={service.href} key={service.label}>
      <span className="hero-collage-photo"><ResponsiveImage src={service.image.src} alt={service.image.alt} fill loading="eager" fetchPriority={index === 0 ? "high" : "low"} quality={90} sizes="(max-width: 767px) 46vw, (max-width: 1023px) 42vw, (max-width: 1439px) 24vw, 320px" /></span>
      <span className="hero-collage-label"><ServiceIcon name={service.icon}/><span>{service.label}</span></span>
    </a>)}
  </nav>;
}

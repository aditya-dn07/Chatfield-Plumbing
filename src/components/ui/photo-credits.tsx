import { business } from "@/lib/content/business";
import { homepage } from "@/lib/content/homepage";

export function PhotoCredits() {
  return <details className="photo-credits"><summary>Photography credits</summary><p>Fixture service photo: <a href="https://www.pexels.com/photo/modern-chrome-kitchen-faucet-with-running-water-34295401/">Zulfugar Karimov / Pexels</a>. Service detail photographs retained from the <a href={business.sourceUrl}>existing website</a>; they are not presented as verified Chatfield projects or team portraits. The homepage hero and all page-specific service, business, contact, coverage, pricing and work illustrations are AI-generated concepts for local review, not completed Chatfield projects, staff portraits or verified business premises. Wellington panorama (2010): <a href={homepage.areas.image.creditUrl}>{homepage.areas.image.credit}</a>, <a href={homepage.areas.image.licenceUrl}>{homepage.areas.image.licence}</a>, cropped for display.</p></details>;
}

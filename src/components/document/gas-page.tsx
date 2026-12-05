import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/ui/contact-actions";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/visuals/icons";
import { documentBreadcrumbs, type DocumentBlock, type DocumentPage, type DocumentSection } from "@/lib/content/document-pages";
import { gasDesigns, type GasDesign } from "@/lib/content/gas-page-design";
import { serviceDesigns, serviceImage } from "@/lib/content/service-page-design";
import type { ContentImage, ServiceIconName } from "@/lib/content/types";
import styles from "./gas-page.module.css";
import { InnerFAQ, InnerPointsSection, InnerPricing, InnerProcess, InnerReasons, PointCards } from "./inner-presentation";
import presentation from "./inner-presentation.module.css";

// Presentation never rewrites the stored technical or certification wording.
function Copy({blocks}:{blocks:DocumentBlock[]}) {
  const result=[];
  for(let index=0;index<blocks.length;index++) {
    const block=blocks[index];
    if(block.kind==="action") continue;
    if(block.kind==="li") {
      const items=[block];
      while(blocks[index+1]?.kind==="li") items.push(blocks[++index]);
      result.push(<PointCards key={block.sourceIndex} items={items.map(item=>({key:item.sourceIndex,text:item.text}))}/>);
    } else if(block.kind==="h3") result.push(<h3 key={block.sourceIndex}>{block.text}</h3>);
    else result.push(<p key={block.sourceIndex}>{block.text}</p>);
  }
  return result;
}

function sectionParts(section:DocumentSection) {
  const first=section.blocks.findIndex(block=>block.kind==="h3");
  const topics:{heading:DocumentBlock;blocks:DocumentBlock[]}[]=[];
  if(first>=0) for(const block of section.blocks.slice(first)) {
    if(block.kind==="h3") topics.push({heading:block,blocks:[]});
    else topics.at(-1)!.blocks.push(block);
  }
  return {intro:first<0?section.blocks:section.blocks.slice(0,first),topics};
}

function Heading({section,icon="flame"}:{section:DocumentSection;icon?:ServiceIconName}) {
  return <SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name={icon}/>}/>;
}

function LegacyAnchors({page,index}:{page:DocumentPage;index:number}) {
  if(page.slug!=="gasfitting") return null;
  return <span id={index===0?"hot-water":index===1?"appliances":"projects"}/>;
}

function Photo({image,hero=false,wide=false}:{image:ContentImage;hero?:boolean;wide?:boolean}) {
  return <figure className={`${styles.photo} ${hero?styles.heroPhoto:styles.detailPhoto}`}>
    <ResponsiveImage src={image.src} alt={image.alt} fill quality={90} preload={hero}
      sizes={hero?wide?"(max-width: 767px) calc(100vw - 2rem), (max-width: 1343px) calc(100vw - 4rem), 1280px":"(max-width: 767px) calc(100vw - 2rem), 608px":"(max-width: 767px) calc(100vw - 2rem), 400px"}
      style={{objectFit:"cover",objectPosition:image.position??"center"}}/>
  </figure>;
}

function InstallationBrief({page,design}:{page:DocumentPage;design:GasDesign}) {
  const topics=sectionParts(page.sections[1]).topics;
  const inlineHighlights=page.slug==="gas-safety-certification"||page.slug==="gas-space-heaters";
  return <section className={styles.hero} aria-labelledby="page-title" data-service-hero={`gas-${design.hero}`}>
    <div className="container"><Breadcrumbs items={documentBreadcrumbs(page)}/>
      <div className={styles.heroMain}>
        <div className={styles.heroCopy}><p className="eyebrow"><ServiceIcon name="flame"/>{page.eyebrow}</p><h1 id="page-title">{page.heading}</h1>
          <div className={styles.heroLead}><p>{page.introduction}</p>
            {inlineHighlights&&<ul className={styles.heroPoints} role="list" aria-label="Gas work and assessment topics">
              {design.highlights.map(index=><li key={topics[index].heading.sourceIndex}><ServiceIcon name="flame"/><span>{topics[index].heading.text}</span></li>)}
            </ul>}
            <ContactActions/>
          </div>
        </div>
        <Photo image={design.heroImage?serviceImage(design.heroImage):page.image} hero wide={design.hero==="project"}/>
      </div>
      {!inlineHighlights&&<div className={`${styles.scopeStrip} ${presentation.summaryBoxes}`}><PointCards compact label="Gas work and assessment topics" items={design.highlights.map(index=>({key:topics[index].heading.sourceIndex,text:topics[index].heading.text,icon:"flame"}))}/></div>}
      <div className={`${styles.facts} ${presentation.summaryBoxes}`}><PointCards compact items={page.facts.map(fact=>({key:fact,text:fact}))}/></div>
    </div>
  </section>;
}

function OversightBrief({page,section,image}:{page:DocumentPage;section:DocumentSection;image?:ContentImage}) {
  return <InnerPointsSection section={section} image={image} icon="flame" anchors={<LegacyAnchors page={page} index={0}/>} splitHeading={page.slug==="gasfitting"||page.slug==="gas-safety-certification"||page.slug==="gas-space-heaters"}/>;
}

function TechnicalSchedule({page,section,design}:{page:DocumentPage;section:DocumentSection;design:GasDesign}) {
  const {intro,topics}=sectionParts(section);
  const threeColumns=page.slug==="lpg-gas-bottle-installation"||design.services==="schedule"||
    (page.slug==="gas-appliance-installation"&&section.id==="gas-appliance-installation-in-wellington")||
    (page.slug==="gas-cooking-appliances"&&section.id==="gas-cooking-appliances-in-wellington")||
    (page.slug==="gas-fireplaces"&&section.id==="gas-fireplace-in-wellington")||
    (page.slug==="gas-space-heaters"&&section.id==="gas-space-heaters-in-wellington");
  return <section className={`${styles.section} ${styles.services} ${styles[design.services]}`} id={section.id} aria-label={section.heading} data-service-layout={`gas-technical-${design.services}`}>
    <div className="container"><LegacyAnchors page={page} index={1}/><div className={styles.sectionTop}><Heading section={section}/><div className={styles.copy}><Copy blocks={intro}/></div></div>
      <PointCards columns={threeColumns?3:2} items={topics.map(topic=>({key:topic.heading.sourceIndex,title:topic.heading.text,icon:"flame",content:<Copy blocks={topic.blocks}/>}))}/>
    </div>
  </section>;
}

function Preparation({page,section}:{page:DocumentPage;section:DocumentSection;design:GasDesign}) {
  return <InnerPointsSection section={section} icon="flame" anchors={<LegacyAnchors page={page} index={2}/>}/>;
}

function WorkOptions({section,design}:{section:DocumentSection;design:GasDesign}) {
  return <InnerPointsSection section={section} icon={design.hero==="records"?"plans":"flame"}/>;
}

function WorkSequence({section}:{section:DocumentSection;design:GasDesign}) {
  return <InnerProcess section={section}/>;
}

function QuotedScope({section}:{section:DocumentSection}) {
  return <InnerPricing section={section}/>;
}

function SourceAssurances({section}:{section:DocumentSection}) {
  return <InnerReasons section={section}/>;
}

function Questions({section}:{page:DocumentPage;section:DocumentSection;design:GasDesign}) {
  return <InnerFAQ section={section}/>;
}

function Enquiry({section,design}:{section:DocumentSection;design:GasDesign}) {
  return <section className={`${styles.section} ${styles.enquiry} ${styles[design.enquiry]}`} id={section.id} aria-label={section.heading} data-service-layout={`gas-enquiry-${design.enquiry}`}>
    <div className={`container ${styles.enquiryBody}`}><div><Heading section={section}/><div className={styles.copy}><Copy blocks={section.blocks}/></div></div><ContactActions/></div>
  </section>;
}

export function GasDocumentPage({page}:{page:DocumentPage}) {
  const design=gasDesigns[page.slug];
  if(!design||page.group!=="gas") throw new Error(`No Gas design for ${page.slug}`);
  const subject=serviceDesigns[page.slug].images[0];
  const context=subject&&subject!==design.heroImage?serviceImage(subject):undefined;
  return <div className={`${styles.root} ${styles[design.hero]}${page.slug==="gas-cooking-appliances"?` ${styles.cookingIntroRow}`:""}${page.slug==="gas-space-heaters"?` ${styles.heaterIntroRow}`:""} gas-page service-page`}>
    <InstallationBrief page={page} design={design}/>
    <div id="details">{page.sections.map((section,index)=>{
      if(section.kind==="process") return <WorkSequence section={section} design={design} key={section.id}/>;
      if(section.kind==="faq") return <Questions page={page} section={section} design={design} key={section.id}/>;
      if(index===0) return <OversightBrief page={page} section={section} image={context} key={section.id}/>;
      if(index===page.sections.length-1) return <Enquiry section={section} design={design} key={section.id}/>;
      if(section.eyebrow==="Pricing") return <QuotedScope section={section} key={section.id}/>;
      if(section.eyebrow==="Why Choose Us") return <SourceAssurances section={section} key={section.id}/>;
      if(section.blocks.some(block=>block.kind==="h3")) return <TechnicalSchedule page={page} section={section} design={design} key={section.id}/>;
      if(index===2) return <Preparation page={page} section={section} design={design} key={section.id}/>;
      return <WorkOptions section={section} design={design} key={section.id}/>;
    })}</div>
  </div>;
}

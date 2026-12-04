import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/ui/contact-actions";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/visuals/icons";
import { documentBreadcrumbs, type DocumentBlock, type DocumentPage, type DocumentSection } from "@/lib/content/document-pages";
import { hotWaterDesigns, type HotWaterDesign } from "@/lib/content/hot-water-design";
import { serviceDesigns, serviceImage } from "@/lib/content/service-page-design";
import type { ContentImage, ServiceIconName } from "@/lib/content/types";
import styles from "./hot-water-page.module.css";
import { InnerFAQ, InnerImageBox, InnerPointsSection, InnerPricing, InnerProcess, InnerReasons, PointCards } from "./inner-presentation";
import presentation from "./inner-presentation.module.css";

// Copy and source identifiers remain independent of category presentation.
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

function Heading({section,icon="hot-water"}:{section:DocumentSection;icon?:ServiceIconName}) {
  return <SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name={icon}/>}/>;
}

function Photo({image,hero=false,wide=false,showcase=false}:{image:ContentImage;hero?:boolean;wide?:boolean;showcase?:boolean}) {
  return <figure className={`${styles.photo} ${hero?styles.equipmentPhoto:styles.contextPhoto}`}>
    <ResponsiveImage src={image.src} alt={image.alt} fill quality={90} preload={hero}
      sizes={showcase?"(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 4rem), (max-width: 1343px) 48vw, 640px":hero?wide?"(max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) 58vw, 800px":"(max-width: 767px) calc(100vw - 4rem), (max-width: 1023px) 58vw, 640px":"(max-width: 767px) calc(100vw - 2rem), 400px"}
      style={{objectFit:"cover",objectPosition:image.position??"center"}}/>
  </figure>;
}

function EquipmentHero({page,design}:{page:DocumentPage;design:HotWaterDesign}) {
  const topics=sectionParts(page.sections[1]).topics;
  if(page.slug!=="hot-water")return <section className={`${styles.hero} ${styles.showcaseHero}`} aria-labelledby="page-title" data-service-hero={`hot-water-${design.hero}`}>
    <div className="container"><Breadcrumbs items={documentBreadcrumbs(page)}/>
      <div className={styles.showcaseCanvas}>
        <div className={styles.showcaseCopy}>
          <p className="eyebrow"><ServiceIcon name="hot-water"/>{page.eyebrow}</p>
          <h1 id="page-title">{page.heading}</h1>
          <p className={styles.showcaseLead}>{page.introduction}</p>
          <ContactActions/>
        </div>
        <Photo image={design.heroImage?serviceImage(design.heroImage):page.image} hero showcase/>
      </div>
      <div className={styles.showcaseHighlights}><PointCards compact columns={3} label="Hot water service highlights" items={design.highlights.map(index=>({key:topics[index].heading.sourceIndex,text:topics[index].heading.text,icon:"hot-water"}))}/></div>
      <div className={`${styles.facts} ${presentation.summaryBoxes}`}><PointCards compact items={page.facts.map(fact=>({key:fact,text:fact}))}/></div>
    </div>
  </section>;
  return <section className={styles.hero} aria-labelledby="page-title" data-service-hero={`hot-water-${design.hero}`}>
    <div className="container"><Breadcrumbs items={documentBreadcrumbs(page)}/>
      <div className={styles.heroTop}>
        <div><p className="eyebrow"><ServiceIcon name="hot-water"/>{page.eyebrow}</p><h1 id="page-title">{page.heading}</h1></div>
        <div className={styles.heroLead}><p>{page.introduction}</p><ContactActions/></div>
      </div>
      <div className={styles.equipmentStage}>
        <Photo image={design.heroImage?serviceImage(design.heroImage):page.image} hero wide={design.hero!=="equipment"}/>
        <div className={styles.highlights}><PointCards compact columns={1} label="Hot water service highlights" items={design.highlights.map(index=>({key:topics[index].heading.sourceIndex,text:topics[index].heading.text,icon:"hot-water"}))}/></div>
      </div>
      <div className={`${styles.facts} ${presentation.summaryBoxes}`}><PointCards compact items={page.facts.map(fact=>({key:fact,text:fact}))}/></div>
    </div>
  </section>;
}

function AssessmentBrief({section,image}:{section:DocumentSection;image?:ContentImage}) {
  const splitHeading=section.blocks.reduce((length,block)=>length+(block.kind==="p"?block.text.length:0),0)>240;
  return <InnerPointsSection section={section} image={image} icon="hot-water" splitHeading={splitHeading}/>;
}

function SystemMatrix({section,design}:{section:DocumentSection;design:HotWaterDesign}) {
  const {intro,topics}=sectionParts(section);
  return <section className={`${styles.section} ${styles.systems} ${styles[design.systems]}`} id={section.id} aria-label={section.heading} data-service-layout={`hot-water-system-${design.systems}`}>
    <div className="container"><div className={styles.sectionTop}><Heading section={section}/><div className={styles.copy}><Copy blocks={intro}/></div></div>
      <PointCards columns={design.systems==="types"?3:2} items={topics.map(topic=>({key:topic.heading.sourceIndex,title:topic.heading.text,icon:"hot-water",content:<Copy blocks={topic.blocks}/>}))}/>
    </div>
  </section>;
}

function Symptoms({page,section,image}:{page:DocumentPage;section:DocumentSection;design:HotWaterDesign;image?:ContentImage}) {
  if(page.slug==="hot-water-repairs-replacements"&&section.id==="when-to-get-the-system-checked"&&image)return <section className={styles.section} id={section.id} aria-label={section.heading} data-service-layout="hot-water-repairs-booking">
    <div className={`container ${styles.repairsBookingLayout}`}>
      <InnerImageBox image={image}/>
      <div>
        <Heading section={section}/>
        <div className={styles.repairsBookingCopy}><Copy blocks={section.blocks.filter(block=>block.kind==="p")}/></div>
        <ul className={styles.repairsBookingList} role="list">{section.blocks.filter(block=>block.kind==="li").map((block,index)=><li key={block.sourceIndex}><ServiceIcon name={index===0?"water":index===1?"hot-water":"tools"}/><span>{block.text}</span></li>)}</ul>
      </div>
    </div>
  </section>;
  return <InnerPointsSection section={section} image={image} icon="hot-water"/>;
}

function Decisions({section}:{section:DocumentSection;design:HotWaterDesign}) {
  return <InnerPointsSection section={section} icon="hot-water"/>;
}

function InstallationTimeline({section}:{section:DocumentSection}) {
  return <InnerProcess section={section}/>;
}

function Scope({section}:{section:DocumentSection}) {
  return <InnerPricing section={section}/>;
}

function Assurances({section}:{section:DocumentSection}) {
  return <InnerReasons section={section}/>;
}

function Questions({section}:{page:DocumentPage;section:DocumentSection;design:HotWaterDesign}) {
  return <InnerFAQ section={section}/>;
}

function Enquiry({section}:{section:DocumentSection}) {
  return <section className={`${styles.section} ${styles.enquiry}`} id={section.id} aria-label={section.heading} data-service-layout="hot-water-system-enquiry">
    <div className="container"><Heading section={section}/><div className={styles.copy}><Copy blocks={section.blocks}/></div><ContactActions/></div>
  </section>;
}

export function HotWaterDocumentPage({page}:{page:DocumentPage}) {
  const design=hotWaterDesigns[page.slug];
  if(!design||page.group!=="hot-water") throw new Error(`No Hot Water design for ${page.slug}`);
  const subject=serviceDesigns[page.slug].images[0];
  const context=subject&&subject!==design.heroImage?serviceImage(subject):undefined;
  return <div className={`${styles.root} ${styles[design.hero]} service-page hot-water-page`}>
    <EquipmentHero page={page} design={design}/>
    <div id="details">{page.sections.map((section,index)=>{
      if(section.kind==="process") return <InstallationTimeline section={section} key={section.id}/>;
      if(section.kind==="faq") return <Questions page={page} section={section} design={design} key={section.id}/>;
      if(index===0) return <AssessmentBrief section={section} image={design.context==="brief"?context:undefined} key={section.id}/>;
      if(index===page.sections.length-1) return <Enquiry section={section} key={section.id}/>;
      if(section.eyebrow==="Pricing") return <Scope section={section} key={section.id}/>;
      if(section.eyebrow==="Why Choose Us") return <Assurances section={section} key={section.id}/>;
      if(section.blocks.some(block=>block.kind==="h3")) return <SystemMatrix section={section} design={design} key={section.id}/>;
      if(index===2) return <Symptoms page={page} section={section} design={design} image={design.context==="symptoms"?context:undefined} key={section.id}/>;
      return <Decisions section={section} design={design} key={section.id}/>;
    })}</div>
  </div>;
}

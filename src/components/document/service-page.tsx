import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactActions } from "@/components/ui/contact-actions";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/visuals/icons";
import { documentBreadcrumbs, type DocumentBlock, type DocumentPage, type DocumentSection } from "@/lib/content/document-pages";
import { serviceDesigns, serviceImage, type ServiceDesign } from "@/lib/content/service-page-design";
import type { ContentImage, ServiceIconName } from "@/lib/content/types";
import styles from "./service-page.module.css";
import { InnerFAQ, InnerImageBox, InnerPointsSection, InnerPricing, InnerProcess, InnerReasons, PointCards } from "./inner-presentation";
import presentation from "./inner-presentation.module.css";

const categoryIcons:Record<string,ServiceIconName>={plumbing:"water","hot-water":"hot-water",gas:"flame",maintenance:"tools"};
function topicIcon(heading:string,fallback:ServiceIconName):ServiceIconName {
  if(/drain|stormwater|sump/i.test(heading))return "drain";
  if(/hot water|cylinder|heat pump|storage/i.test(heading))return "hot-water";
  if(/bath|shower|toilet/i.test(heading))return "bath";
  if(/build|renovat|layout|plan/i.test(heading))return "plans";
  if(/rental|workplace|commercial|property/i.test(heading))return "building";
  if(/check|repair|servic|cartridge/i.test(heading))return "tools";
  return fallback;
}
const legacyIds:Record<string,Record<string,number>>={
  "residential-plumbing":{fixtures:1,kitchens:1,bathrooms:1,"water-systems":1,outside:1},
  commercial:{installations:0,drainage:1,maintenance:1,gas:1},
  "bathroom-renovations":{renovation:1,coordination:1,planning:2},
  "plumbing-maintenance":{leaks:0,blockages:0,cylinders:0,upkeep:1},
  "new-builds":{installations:0,drainage:1,coordination:2},
  gasfitting:{"hot-water":0,appliances:1,projects:2},
};

function Anchors({page,index}:{page:DocumentPage;index:number}){
  return Object.entries(legacyIds[page.slug]??{}).filter(([,position])=>position===index).map(([id])=><span id={id} key={id}/>);
}

// Repeated source action tokens are intentionally omitted. Marketing actions
// remain at the hero and final enquiry; all substantive source text is rendered.
function Copy({blocks}:{blocks:DocumentBlock[]}){
  const rendered=[];
  for(let index=0;index<blocks.length;index++){
    const block=blocks[index];
    if(block.kind==="action")continue;
    if(block.kind==="li"){
      const items=[block];
      while(blocks[index+1]?.kind==="li")items.push(blocks[++index]);
      rendered.push(<PointCards key={block.sourceIndex} items={items.map(item=>({key:item.sourceIndex,text:item.text}))}/>);
    }else if(block.kind==="h3")rendered.push(<h3 key={block.sourceIndex}>{block.text}</h3>);
    else rendered.push(<p key={block.sourceIndex}>{block.text}</p>);
  }
  return rendered;
}

function topicsFor(section:DocumentSection){
  const first=section.blocks.findIndex(block=>block.kind==="h3");
  const topics:{heading:DocumentBlock;blocks:DocumentBlock[]}[]=[];
  if(first>=0)for(const block of section.blocks.slice(first)){
    if(block.kind==="h3")topics.push({heading:block,blocks:[]});
    else topics.at(-1)!.blocks.push(block);
  }
  return {intro:first<0?section.blocks:section.blocks.slice(0,first),topics};
}

function Heading({section,icon}:{section:DocumentSection;icon:ServiceIconName}){
  return <SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name={icon}/>}/>;
}

function Photo({image,hero=false,broad=false}:{image:ContentImage;hero?:boolean;broad?:boolean}){
  return <figure className={styles.photo}>
    <ResponsiveImage src={image.src} alt={image.alt} fill quality={90} preload={hero}
      sizes={broad?"(max-width: 767px) calc(100vw - 2rem), (max-width: 1263px) calc(100vw - 4rem), 1200px":"(max-width: 767px) calc(100vw - 2rem), (max-width: 1263px) 46vw, 576px"}
      style={{objectFit:"cover",objectPosition:image.position??"center"}}/>
  </figure>;
}

function Hero({page,design}:{page:DocumentPage;design:ServiceDesign}){
  const image=design.heroImage?serviceImage(design.heroImage):page.image;
  const inlineFacts=design.hero!=="broad";
  const facts=page.facts.length>0&&<div className={`${styles.facts} ${presentation.summaryBoxes}${inlineFacts?` ${styles.inlineFacts}`:""}`}><PointCards compact columns={inlineFacts||(page.group==="maintenance"&&design.hero==="broad")?1:undefined} items={page.facts.map(fact=>({key:fact,text:fact}))}/></div>;
  const spacingClass=page.slug==="drainlaying-drainage"?` ${styles.drainlayingHero}`
    :page.slug==="bathroom-renovations"?` ${styles.bathroomHero}`
    :page.slug==="new-builds"?` ${styles.newBuildsHero}`:"";
  return <section className={`${styles.hero} ${styles[design.hero]}${spacingClass}`} aria-labelledby="page-title" data-service-hero={`${page.group}-${design.hero}`}>
    <div className="container"><Breadcrumbs items={documentBreadcrumbs(page)}/>
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <p className="eyebrow"><ServiceIcon name={categoryIcons[page.group]}/>{page.eyebrow}</p>
          <h1 id="page-title">{page.heading}</h1>
          <p className={styles.lead}>{page.introduction}</p>
          {inlineFacts&&facts}
          <ContactActions/>
        </div>
        <Photo image={image} hero broad={design.hero==="broad"}/>
        {!inlineFacts&&facts}
      </div>
    </div>
  </section>;
}

function Introduction({page,section,index,design}:{page:DocumentPage;section:DocumentSection;index:number;design:ServiceDesign}){
  return <InnerPointsSection section={section} icon={categoryIcons[page.group]} anchors={<Anchors page={page} index={index}/>} image={design.images[0]?serviceImage(design.images[0]):undefined} splitHeading={page.slug==="residential-plumbing"||design.maintenanceDropdown||design.moreDropdown}/>;
}

function Features({page,section,index,design}:{page:DocumentPage;section:DocumentSection;index:number;design:ServiceDesign}){
  const {intro,topics}=topicsFor(section);
  const images=design.images.slice(1);
  const gallery=images.length>0;
  const balancedSection=
    (page.slug==="residential-plumbing"&&section.id==="plumbing-repairs-installations-across-wellington")||
    (page.slug==="bathroom-renovations"&&section.id==="plumbing-work-for-wellington-bathroom-renovations")||
    (page.slug==="water-quality-filters"&&section.id==="water-quality-and-filters-in-wellington")||
    (page.slug==="water-filter-installation"&&section.id==="installing-under-bench-whole-house-and-tank-water-filters");
  if(balancedSection)return <section className={`${styles.section} ${styles.features}`} id={section.id} aria-label={section.heading} data-service-layout="plumbing-grid-gallery">
    <div className="container"><Anchors page={page} index={index}/>
      <div className={styles.bathroomServicesIntro}>
        <div><Heading section={section} icon={categoryIcons[page.group]}/><div className={styles.bathroomServicesCopy}><Copy blocks={intro}/></div></div>
        <div className={presentation.supportingImage}>{images.map(subject=><InnerImageBox key={subject} image={serviceImage(subject)}/>)}</div>
      </div>
      <div className={styles.bathroomServiceCards}><PointCards columns={3} items={topics.map(topic=>({key:topic.heading.sourceIndex,title:topic.heading.text,icon:topicIcon(topic.heading.text,categoryIcons[page.group]),content:<Copy blocks={topic.blocks}/>}))}/></div>
    </div>
  </section>;
  return <section className={`${styles.section} ${styles.features} ${styles[design.features]}`} id={section.id} aria-label={section.heading} data-service-layout={`${page.group}-${design.features}${gallery?"-gallery":""}`}>
    <div className="container"><Anchors page={page} index={index}/>
      <div className={styles.featureHeading}><Heading section={section} icon={categoryIcons[page.group]}/><div className={styles.copy}><Copy blocks={intro}/></div></div>
      <div className={gallery?styles.featureComposition:undefined}>
        <PointCards columns={design.maintenanceDropdown||design.moreDropdown?3:undefined} items={topics.map(topic=>({key:topic.heading.sourceIndex,title:topic.heading.text,icon:topicIcon(topic.heading.text,categoryIcons[page.group]),content:<Copy blocks={topic.blocks}/>}))}/>
        {gallery&&<div className={`${styles.photoGrid} ${presentation.supportingImage}`}>{images.map(subject=><InnerImageBox key={subject} image={serviceImage(subject)}/>)}</div>}
      </div>
    </div>
  </section>;
}

function Checklist({page,section,index}:{page:DocumentPage;section:DocumentSection;index:number;design:ServiceDesign}) {
  return <InnerPointsSection section={section} icon={categoryIcons[page.group]} anchors={<Anchors page={page} index={index}/>} splitHeading={page.slug==="new-builds"&&section.id==="what-to-check-before-the-slab-and-walls-are-closed"}/>;
}

function Options({page,section,index}:{page:DocumentPage;section:DocumentSection;index:number;design:ServiceDesign}) {
  return <InnerPointsSection section={section} icon={categoryIcons[page.group]} anchors={<Anchors page={page} index={index}/>} splitHeading={page.slug==="new-builds"&&section.id==="which-plumbing-decisions-need-to-be-made-at-each-stage"}/>;
}

function Process({section}:{page:DocumentPage;section:DocumentSection;design:ServiceDesign}) {
  return <InnerProcess section={section}/>;
}

function Information({page,section,index,reasons=false}:{page:DocumentPage;section:DocumentSection;index:number;reasons?:boolean}) {
  return reasons?<InnerReasons section={section}/>:<InnerPricing section={section} anchors={<Anchors page={page} index={index}/>}/>;
}

function FAQ({section}:{page:DocumentPage;section:DocumentSection;design:ServiceDesign}) {
  return <InnerFAQ section={section}/>;
}

function Enquiry({page,section,index,design}:{page:DocumentPage;section:DocumentSection;index:number;design:ServiceDesign}){
  return <section className={`${styles.section} ${styles.enquiry} ${styles[design.enquiry]}${page.slug==="residential-plumbing"?` ${styles.residentialEnquiry}`:""}`} id={section.id} aria-label={section.heading} data-service-layout={`${page.group}-enquiry-${design.enquiry}`}>
    <div className={`container ${styles.enquiryGrid}`}><div><Anchors page={page} index={index}/><Heading section={section} icon={categoryIcons[page.group]}/><div className={styles.copy}><Copy blocks={section.blocks}/></div></div><ContactActions/></div>
  </section>;
}

export function ServiceDocumentPage({page}:{page:DocumentPage}){
  const design=serviceDesigns[page.slug];
  if(!design)throw new Error(`No service design for ${page.slug}`);
  return <div className={`${styles.root} ${styles[page.group]}${design.maintenanceDropdown?` ${styles.maintenanceDropdown}`:""}${design.moreDropdown?` ${styles.moreDropdown}`:""} service-page`}>
    <Hero page={page} design={design}/>
    <div id="details">{page.sections.map((section,index)=>{
      const props={page,section,index,design};
      if(section.kind==="process")return <Process {...props} key={section.id}/>;
      if(section.kind==="faq")return <FAQ {...props} key={section.id}/>;
      if(index===0)return <Introduction {...props} key={section.id}/>;
      if(index===page.sections.length-1)return <Enquiry {...props} key={section.id}/>;
      if(section.eyebrow==="Pricing")return <Information {...props} key={section.id}/>;
      if(section.eyebrow==="Why Choose Us")return <Information {...props} reasons key={section.id}/>;
      if(section.blocks.some(block=>block.kind==="h3"))return <Features {...props} key={section.id}/>;
      if(index===2)return <Checklist {...props} key={section.id}/>;
      return <Options {...props} key={section.id}/>;
    })}</div>
  </div>;
}

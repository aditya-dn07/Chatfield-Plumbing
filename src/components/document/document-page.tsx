import { innerSectionImage } from "@/lib/content/inner-section-images";
import { HeroServiceCollage } from "@/components/home/hero-service-collage";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ButtonLink } from "@/components/ui/links";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhotoCredits } from "@/components/ui/photo-credits";
import { QuoteForm } from "@/components/forms/quote-form";
import { Hero, QuoteSection } from "@/components/home/home-sections";
import { DocumentAreas, DocumentFAQ, DocumentProcess, DocumentReasons } from "@/components/home/document-home-sections";
import { WaterFlow } from "@/components/visuals/water-flow";
import { Bubbles, FooterTap, SectionEmblem, WaterRibbon } from "@/components/visuals/section-accents";
import { ContactIcon, ServiceIcon } from "@/components/visuals/icons";
import { business } from "@/lib/content/business";
import { homepage as retained } from "@/lib/content/homepage";
import { innerPages as retainedPages } from "@/lib/content/inner-pages";
import { documentBreadcrumbs, documentHome, documentPages, getDocumentPage, sectionItems, type DocumentBlock, type DocumentPage, type DocumentSection } from "@/lib/content/document-pages";
import type { ContentImage, ServiceIconName } from "@/lib/content/types";

const commonProblemsImage: ContentImage = {
  src: "/images/pages/home-common-problems.webp", width: 1536, height: 1024,
  alt: "Conceptual illustration of a leaking basin waste pipe, falling water and a small puddle",
  sourceUrl: "references/full-page-images/home-common-problems.png", provenance: "conceptual-service-image",
};
const quoteHref = "/contact-us/#quote";
const iconFor = (page: DocumentPage): ServiceIconName => page.group === "gas" ? "flame" : page.group === "hot-water" ? "hot-water" : page.group === "maintenance" ? "tools" : "water";
const normalized = (text: string) => text.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]/g,"");
const labelAliases: Record<string,string> = {
  plumbing:"residential-plumbing", plumbinganddrainage:"residential-plumbing", gasfitting:"gasfitting", hotwatersystems:"hot-water", propertymaintenance:"plumbing-maintenance",
  drainlayinganddrainage:"drainlaying-drainage", kitchenrenovation:"kitchen-renovation-plumbing", residentialandlightcommercialgasfitting:"gasfitting",
  newbuildplumbing:"new-builds", lightcommercialplumbing:"commercial", hotwateroverview:"hot-water", hotwaterrepairsandreplacements:"hot-water-repairs-replacements",
};
function subjectHref(label: string) {
  const key=normalized(label);
  const page=documentPages.find(page=>normalized(page.label)===key) ?? getDocumentPage(labelAliases[key]??"");
  return page ? `/${page.slug}/` as const : undefined;
}
function Photo({image, priority=false}: {image:ContentImage;priority?:boolean}) {
  return <figure className="document-photo source-page-photo"><div><ResponsiveImage src={image.src} alt={image.alt} fill quality={90} preload={priority} sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1439px) 46vw, 608px" /></div></figure>;
}
function Action({text,home=false}: {text:string;home?:boolean}) {
  return <ButtonLink href={text.startsWith("Call ")?business.phone.href:home?"#quote":quoteHref} variant={text.startsWith("Call ")?"secondary":"primary"}>{text}</ButtonLink>;
}
const formLabels = ["Your name","Phone number","Email address","Property address or suburb","Service needed","Tell us about the job"];
function ContactValue({text}: {text:string}) {
  const href=text.startsWith("Phone:")?business.phone.href:text.startsWith("Mobile:")?"tel:+64220430164":text.startsWith("Email:")?business.email.href:undefined;
  return href?<a href={href}>{text}</a>:text;
}
function CopyBlocks({blocks, directory=false, contactForm=false,home=false}: {blocks:DocumentBlock[];directory?:boolean;contactForm?:boolean;home?:boolean}) {
  const result=[];
  for(let index=0;index<blocks.length;index++) {
    const block=blocks[index];
    if(contactForm && formLabels.includes(block.text)) continue;
    if(block.kind==="li") {
      const items=[block];
      while(blocks[index+1]?.kind==="li") items.push(blocks[++index]);
      result.push(<ul className="capability-list" key={block.sourceIndex}>{items.map(item=><li key={item.sourceIndex}><ContactValue text={item.text}/></li>)}</ul>);
    } else if(block.kind==="action") result.push(<div className="source-inline-action" key={block.sourceIndex}><Action text={block.text} home={home}/></div>);
    else if(block.kind==="h3") {
      const href=directory?subjectHref(block.text):undefined;
      result.push(<h3 key={block.sourceIndex}>{href?<Link href={href}>{block.text}</Link>:block.text}</h3>);
    } else {
      result.push(<p key={block.sourceIndex}><ContactValue text={block.text}/></p>);
    }
  }
  return result;
}
function SourceHeading({section}: {section:DocumentSection}) {
  return <SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<SectionEmblem label={section.eyebrow}/>}/>;
}
const legacyIds: Record<string,Record<string,number>> = {
  services:{plumbing:0,drainage:0,"hot-water":1}, "residential-plumbing":{fixtures:1,kitchens:1,bathrooms:1,"water-systems":1,outside:1},
  commercial:{installations:0,drainage:1,maintenance:1,gas:1}, "bathroom-renovations":{renovation:1,coordination:1,planning:2},
  "plumbing-maintenance":{leaks:0,blockages:0,cylinders:0,upkeep:1},"new-builds":{installations:0,drainage:1,coordination:2},
  gasfitting:{"hot-water":0,appliances:1,projects:2},about:{story:0,capabilities:2,local:4},
};
function LegacyAnchors({page,index}: {page:DocumentPage;index:number}) {
  return <>{Object.entries(legacyIds[page.slug]??{}).filter(([,position])=>position===index).map(([id])=><span id={id} className="source-anchor" key={id}/>)}</>;
}
function Process({section,home=false,inner=false,image}: {section:DocumentSection;home?:boolean;inner?:boolean;image?:ContentImage}) {
  return <div id={section.id} className={inner?"inner-process-shell":undefined}><DocumentProcess enhanced={home||inner} visual={image?<div className="inner-section-visual"><Photo image={image}/></div>:undefined} content={{eyebrow:section.eyebrow,heading:section.heading,steps:sectionItems(section).map(item=>({title:item.title.replace(/^\d+\.\s*/,""),description:item.paragraphs.join(" ")}))}}/></div>;
}
function FAQ({section,home=false,image}: {section:DocumentSection;home?:boolean;image?:ContentImage}) {
  return <div id={home?undefined:section.id}><DocumentFAQ visual={image?<div className="inner-section-visual"><Photo image={image}/></div>:undefined} content={{eyebrow:section.eyebrow,heading:section.heading,items:sectionItems(section).map(item=>({question:item.title,answer:item.paragraphs.join(" ")}))}}/></div>;
}
function ContactForm({section}: {section:DocumentSection}) {
  return <section className="document-section source-contact-section" id="quote"><div className="container document-split"><div className="inner-contact-copy"><SourceHeading section={section}/><div className="source-section-copy"><CopyBlocks blocks={section.blocks} contactForm/></div><div className="inner-section-visual"><Photo image={innerSectionImage("contact-us",section.id)}/></div></div><QuoteForm notice={retained.quote.previewNotice} phone={business.phone.label} email={business.email.label} compact labels={{name:"Your name",phone:"Phone number",email:"Email address",address:"Property address or suburb",service:"Service needed",message:"Tell us about the job"}}/></div></section>;
}
function topicIcon(text: string, page: DocumentPage): ServiceIconName {
  const title=text.toLowerCase();
  if (/drain|stormwater|block/.test(title)) return "drain";
  if (/hot water|cylinder|heat pump/.test(title)) return "hot-water";
  if (/gas|lpg|fire|heater/.test(title)) return "flame";
  if (/shower|bathroom|toilet|bath /.test(title)) return "bath";
  if (/renovat|new build|plans|quote|price/.test(title)) return "plans";
  if (/commercial|rental|landlord|property/.test(title)) return "building";
  if (/repair|maintenance|servic/.test(title)) return "tools";
  if (/water|tap|sink|pipe|leak|filter/.test(title)) return "water";
  return iconFor(page);
}
function InnerContentSection({section,page,index}: {section:DocumentSection;page:DocumentPage;index:number}) {
  const blocks=[...section.blocks];
  const actions: DocumentBlock[]=[];
  while(blocks.at(-1)?.kind==="action") actions.unshift(blocks.pop()!);
  const firstTopic=blocks.findIndex(block=>block.kind==="h3");
  const topics: {heading:DocumentBlock;blocks:DocumentBlock[]}[]=[];
  if(firstTopic>=0) for(const block of blocks.slice(firstTopic)) {
    if(block.kind==="h3") topics.push({heading:block,blocks:[]});
    else topics.at(-1)!.blocks.push(block);
  }
  const image=innerSectionImage(page.slug,section.id);
  const sectionSymbol=section.eyebrow==="Why Choose Us" || index===0 ? <SectionEmblem label="Why Choose Us"/> : /booking|warning|before/i.test(section.eyebrow) ? <SectionEmblem label="Common Problems"/> : <ServiceIcon name={topicIcon(`${section.eyebrow} ${section.heading}`,page)}/>;
  const heading=<SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={sectionSymbol}/>;
  const intro=<div className="source-section-copy inner-section-intro"><CopyBlocks blocks={firstTopic>=0?blocks.slice(0,firstTopic):blocks} directory={page.slug==="services"}/></div>;
  const ctas=actions.length>0&&<div className="inner-section-actions"><CopyBlocks blocks={actions}/></div>;
  return <section className={`document-section source-section inner-content-section${section.eyebrow==="Why Choose Us"?" inner-content-section--reasons":""}`} id={section.id}>
    <div className="container inner-content-container"><LegacyAnchors page={page} index={index}/>
      <div className="inner-section-media-layout"><div>{heading}{intro}{topics.length===0&&ctas}</div><div className="inner-section-visual"><Photo image={image}/></div></div>
      {topics.length>0&&<><div className="inner-topic-grid">{topics.map(topic=><article className="inner-topic-row" key={topic.heading.sourceIndex}>
        <span className="inner-topic-icon" aria-hidden="true"><ServiceIcon name={topicIcon(topic.heading.text,page)}/></span>
        <div className="source-section-copy"><CopyBlocks blocks={[topic.heading,...topic.blocks]} directory={page.slug==="services"}/></div>
      </article>)}</div>{ctas}</>}

    </div>
  </section>;
}
function StandardSection({section,page,index}: {section:DocumentSection;page:DocumentPage;index:number}) {
  if(section.kind==="process") return <Process section={section} inner={!!page.slug} image={page.slug?innerSectionImage(page.slug,section.id):undefined}/>;
  if(section.kind==="faq") return <FAQ section={section} image={page.slug?innerSectionImage(page.slug,section.id):undefined}/>;
  if(page.slug==="contact-us" && section.blocks.some(block=>block.text==="Your name")) return <ContactForm section={section}/>;
  if(page.slug) return <InnerContentSection section={section} page={page} index={index}/>;
  const reasons=section.eyebrow==="Why Choose Us";
  return <section className={`document-section source-section${reasons?" source-section--reasons":""}`} id={section.id}>
    {reasons&&<><WaterRibbon/><Bubbles/></>}
    <div className="container source-section-grid"><LegacyAnchors page={page} index={index}/><SourceHeading section={section}/><div className="source-section-copy"><CopyBlocks blocks={section.blocks} directory={page.slug==="services"}/></div></div>
  </section>;
}
function InnerIntro({page}: {page:DocumentPage}) {
  const split=page.heading.lastIndexOf(" in Wellington");
  return <section className="page-intro source-page-intro" aria-labelledby="page-title"><div className="container"><Breadcrumbs items={documentBreadcrumbs(page)}/><div className="page-intro-body page-intro-body--split"><div>
    <p className="eyebrow"><ServiceIcon name={iconFor(page)}/>{page.eyebrow}</p><h1 id="page-title">{split>0?<>{page.heading.slice(0,split)}<span className="inner-title-accent">{page.heading.slice(split)}</span></>:page.heading}</h1>
    <p className="page-lead">{page.introduction}</p>
    {page.facts.length>0&&<ul className="source-hero-facts">{page.facts.map(fact=><li key={fact}>{fact}</li>)}</ul>}
    <div className="page-actions">{(page.heroActions.length?page.heroActions:["Get a Quote"]).map((text,index)=><Action text={text} key={`${text}-${index}`}/>)}</div>
  </div><Photo image={page.image} priority/></div></div><WaterFlow idPrefix={`document-intro-${page.slug}`}/></section>;
}
export function FullDocumentInnerPage({page}: {page:DocumentPage}) {
  const spouting=retainedPages.find(page=>page.slug==="services")?.topics.find(topic=>topic.id==="spouting");
  return <><InnerIntro page={page}/><div id="details" className="source-sections">{page.sections.map((section,index)=><StandardSection section={section} page={page} index={index} key={section.id}/>)}</div>
    {page.slug==="services"&&spouting&&<section id="spouting" className="document-section inner-content-section"><div className="container inner-section-media-layout"><div><h2>{spouting.heading}</h2><div className="source-section-copy inner-section-intro">{spouting.paragraphs.map(p=><p key={p}>{p}</p>)}</div></div><div className="inner-section-visual"><Photo image={innerSectionImage("services","spouting")}/></div></div></section>}
    {page.slug==="gallery"&&<div className="container source-concept-notice"><p>The images on this page are illustrative concepts. No verified Chatfield project photographs are currently published here.</p></div>}
    {page.slug==="contact-us"&&<section className="document-section" id="privacy"><div className="container inner-section-media-layout"><div className="source-section-copy"><h2>Privacy and this enquiry form.</h2>{retainedPages.find(page=>page.slug==="contact-us")?.topics[0].paragraphs.map(text=><p key={text}>{text}</p>)}<PhotoCredits/></div><div className="inner-section-visual"><Photo image={innerSectionImage("contact-us","privacy")}/></div></div></section>}
    <nav className="container source-related" aria-label="Explore services"><ButtonLink href="/services/" variant="secondary">All Services</ButtonLink><ButtonLink href={quoteHref}>Get a Quote</ButtonLink></nav>
    <div className="inner-footer-waterline" aria-hidden="true"><WaterFlow idPrefix={`document-footer-${page.slug}`}/><FooterTap/></div>
  </>;
}
function LocalTeamContent({section}: {section:DocumentSection}) {
  const firstPoint = section.blocks.findIndex(block => block.kind === "h3");
  return <div className="source-section-copy">
    <CopyBlocks blocks={section.blocks.slice(0, firstPoint)} home/>
    <ul className="local-team-points">{sectionItems(section).map((item,index) => <li key={item.title}>
      <span className="local-team-point-icon" aria-hidden="true">{index === 0 ? <SectionEmblem label="Why Choose Us"/> : index === 1 ? <ContactIcon name="clock"/> : <ServiceIcon name="plans"/>}</span>
      <div><h3>{item.title}</h3>{item.paragraphs.map(text => <p key={text}>{text}</p>)}</div>
    </li>)}</ul>
    <CopyBlocks blocks={section.blocks.filter(block => block.kind === "action")} home/>
  </div>;
}
function HomeSection({section,index}: {section:DocumentSection;index:number}) {
  const home=documentHome;
  if(section.kind==="process") return <Process section={section} home/>;
  if(section.kind==="faq") return <FAQ section={section} home/>;
  if(section.eyebrow==="Get Started") return <QuoteSection content={{eyebrow:section.eyebrow,heading:section.heading,introduction:section.blocks.filter(block=>block.kind==="p").map(block=>block.text).join(" "),previewNotice:retained.quote.previewNotice}} compact/>;
  if(section.eyebrow==="Service Areas") return <DocumentAreas content={{eyebrow:section.eyebrow,heading:section.heading,paragraphs:section.blocks.filter(block=>block.kind==="p").map(block=>block.text),places:["Wellington City","Lower Hutt","Upper Hutt"],image:retained.areas.image,cta:{label:"Call 04 979 6576",href:business.phone.href}}}/>;
  if(section.eyebrow==="Why Choose Us") {
    const paragraphs=section.blocks.filter(block=>block.kind==="p"||block.kind==="li");
    return <DocumentReasons content={{eyebrow:section.eyebrow,heading:section.heading,description:paragraphs[0].text,items:paragraphs.slice(1).map((block,index)=>{const split=block.text.indexOf(". ");return{title:block.text.slice(0,split+1),description:block.text.slice(split+2),icon:(["building","plans","water","tools"] as const)[index%4]};}),cta:{label:"Get a Quote",href:"#quote"}}}/>;
  }
  if(section.eyebrow==="Our Services") return <section className="document-services document-section" id="services"><div className="container"><div className="document-heading document-heading--centered"><SourceHeading section={section}/><p className="document-section-description">{section.blocks.find(block=>block.kind==="p")?.text}</p></div><ul className="service-list">{sectionItems(section).map((item,index)=><li key={item.title}><Link className="service-link" href={subjectHref(item.title)??quoteHref}><ServiceIcon name={(["water","hot-water","flame","tools"] as const)[index%4]}/><span className="service-name">{item.title}</span>{item.paragraphs.map(p=><p className="service-summary" key={p}>{p}</p>)}<WaterRibbon/></Link></li>)}</ul><div className="document-centered-action"><Action text="Get a Quote" home/></div></div></section>;
  if(section.eyebrow==="Common Problems") return <section className="document-problems document-section"><Bubbles/><div className="container document-split"><div><SourceHeading section={section}/><div className="source-section-copy"><CopyBlocks blocks={section.blocks} home/></div></div><Photo image={commonProblemsImage}/></div></section>;
  if(index===0) return <section className="document-specialists document-section"><WaterRibbon/><div className="container document-split"><Photo image={getDocumentPage("about")!.image}/><div><SourceHeading section={section}/><LocalTeamContent section={section}/></div></div></section>;
  return <StandardSection section={section} page={home} index={index}/>;
}
export function FullDocumentHome() {
  const page=documentHome;
  const hero={identifier:page.eyebrow,heading:page.heading.replace("Gasfitting & Heating","\nGasfitting & Heating\n"),description:page.introduction,primary:{label:"Get a Quote",href:"#quote"},secondary:{label:"Call 04 979 6576",href:business.phone.href},facts:page.facts.slice(0,3).map((label,index)=>({label,icon:(["owner","plans","calendar"] as const)[index]})),image:page.image};
  return <><Hero content={hero} media={<HeroServiceCollage/>}/><div className="container source-trust-line">{page.facts.slice(3).map(fact=><p key={fact}>{fact}</p>)}</div>{page.sections.map((section,index)=><HomeSection section={section} index={index} key={section.id}/>)}<div className="quote-waterline" aria-hidden="true"><WaterFlow idPrefix="full-document-home-footer"/><FooterTap/></div></>;
}

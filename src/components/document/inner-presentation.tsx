import type { ReactNode, CSSProperties } from "react";
import Link from "next/link";
import { DocumentFAQ, DocumentProcess } from "@/components/home/document-home-sections";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactIcon, ServiceIcon } from "@/components/visuals/icons";
import { sectionItems, type DocumentSection } from "@/lib/content/document-pages";
import type { ContentImage, ServiceIconName } from "@/lib/content/types";
import styles from "./inner-presentation.module.css";

export interface PointItem { key:string|number; text?:string; title?:ReactNode; content?:ReactNode; icon?:ServiceIconName; href?:string }
function PointIcon({text,fallback="tools"}:{text:string;fallback?:ServiceIconName}) {
  if(/^(phone|mobile):/i.test(text))return <ContactIcon name="phone"/>;
  if(/^email:/i.test(text))return <ContactIcon name="email"/>;
  if(/^hours:|timing|visit|date|aftercare|after the|when|schedule/i.test(text))return <ContactIcon name="clock"/>;
  const icon:ServiceIconName=/drain|stormwater|gurgle|pooling|blockage/i.test(text)?"drain":/cylinder|hot water|heat pump/i.test(text)?"hot-water":/gas|lpg|fireplace/i.test(text)?"flame":/shower|bath|toilet/i.test(text)?"bath":/quote|price|plan|builder|model|specification|paperwork|record/i.test(text)?"plans":/rental|property|home|team|access/i.test(text)?"building":fallback;
  return <ServiceIcon name={icon}/>;
}

export function PointCards({items,compact=false,columns,benefits=false,label}:{items:PointItem[];compact?:boolean;columns?:1|2|3;benefits?:boolean;label?:string}) {
  if(!items.length)return null;
  return <ul data-point-cards="true" data-point-density={compact?"compact":undefined} aria-label={label} className={`${styles.pointGrid} ${compact?styles.compact:""} ${columns===1?styles.single:""} ${benefits?styles.benefitGrid:""}`} style={{"--point-cols":columns??(items.length===3?3:2)} as CSSProperties}>
    {items.map((item,index)=>{
      const classes=`${styles.pointCard} ${benefits&&index===0?styles.featured:""}`;
      const content=<>
        <span className={styles.pointIcon} aria-hidden="true">{item.icon?<ServiceIcon name={item.icon}/>:<PointIcon text={item.text??(typeof item.title==="string"?item.title:"")}/>}</span>
        <div className={styles.pointText}>{item.title&&<h3 className={styles.pointTitle}>{item.title}</h3>}{item.content??(item.text&&<p>{item.text}</p>)}</div>
      </>;
      return <li className={styles.pointItem} key={item.key}>
        {item.href?<Link href={item.href} prefetch={false} className={`${classes} ${styles.linkedCard}`} aria-label={typeof item.title==="string"?item.title:undefined}>{content}</Link>:<article className={classes}>{content}</article>}
      </li>;
    })}
  </ul>;
}

export function InnerImageBox({image}:{image:ContentImage}) {
  return <figure className={styles.imageBox} data-image-box="true"><div className={styles.imageMedia}>
    <ResponsiveImage src={image.src} alt={image.alt} fill quality={90} sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) 44vw, 480px" style={{objectFit:"cover",objectPosition:image.position??"center"}}/>
  </div></figure>;
}

export function InnerPointsSection({section,image,icon="tools",anchors,actions,items:customItems,splitHeading=false}:{section:DocumentSection;image?:ContentImage;icon?:ServiceIconName;anchors?:ReactNode;actions?:ReactNode;items?:PointItem[];splitHeading?:boolean}) {
  const paragraphs=section.blocks.filter(b=>b.kind==="p");
  const items=section.blocks.filter(b=>b.kind==="li");
  const description=paragraphs.map(b=><p key={b.sourceIndex}>{b.text}</p>);
  return <section className={styles.cardSection} id={section.id} aria-label={section.heading} data-service-layout="icon-image-cards">
    <div className="container">{anchors}<div className={`${styles.cardHeading}${splitHeading?` ${styles.splitHeading}`:""}`}><SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name={icon}/>}/>{splitHeading?<div className={styles.headingDescription}>{description}</div>:description}</div>
      <div className={image?styles.cardImageLayout:undefined}><PointCards items={customItems??items.map(b=>({key:b.sourceIndex,text:b.text}))}/>{image&&<InnerImageBox image={image}/>}</div>
      {actions}
    </div>
  </section>;
}

export function InnerReasons({section}:{section:DocumentSection}) {
  const icons:ServiceIconName[]=["building","plans","tools","water"];
  const items=section.blocks.filter(b=>b.kind==="li").map((b,index)=>{const split=b.text.indexOf(". ");return{key:b.sourceIndex,title:split>0?b.text.slice(0,split+1):undefined,text:split>0?b.text.slice(split+2):b.text,icon:icons[index%icons.length]};});
  return <section className={`${styles.cardSection} ${styles.reasons}`} id={section.id} aria-label={section.heading} data-service-layout="benefit-icon-cards"><div className="container">
    <div className={styles.cardHeading}><SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name="building"/>}/>{section.blocks.filter(b=>b.kind==="p").map(b=><p key={b.sourceIndex}>{b.text}</p>)}</div>
    <PointCards items={items} benefits/>
  </div></section>;
}

export function InnerPricing({section,anchors}:{section:DocumentSection;anchors?:ReactNode}) {
  return <section className={`${styles.cardSection} ${styles.pricing}`} id={section.id} aria-label={section.heading} data-service-layout="pricing-info-cards"><div className="container">{anchors}
    <div className={styles.cardHeading}><SectionHeading eyebrow={section.eyebrow} heading={section.heading} icon={<ServiceIcon name="plans"/>}/></div>
    <PointCards items={section.blocks.filter(b=>b.kind==="p"||b.kind==="li").map(b=>({key:b.sourceIndex,text:b.text,icon:"plans"}))}/>
  </div></section>;
}

export function InnerProcess({section}:{section:DocumentSection}) {
  return <div id={section.id} className={styles.commonProcess} data-service-layout="home-process"><DocumentProcess enhanced content={{eyebrow:section.eyebrow,heading:section.heading,steps:sectionItems(section).map(item=>({title:item.title.replace(/^\d+\.\s*/,""),description:item.paragraphs.join(" ")}))}}/></div>;
}

export function InnerFAQ({section}:{section:DocumentSection}) {
  return <div id={section.id} className={`${styles.commonFAQ} service-faq`} data-service-layout="home-faq"><DocumentFAQ content={{eyebrow:section.eyebrow,heading:section.heading,items:sectionItems(section).map(item=>({question:item.title,answer:item.paragraphs.join(" ")}))}}/></div>;
}


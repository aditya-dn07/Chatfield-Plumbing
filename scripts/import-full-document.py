import json, re, zipfile, hashlib
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path.cwd()
(ROOT / '.cache/qa').mkdir(parents=True, exist_ok=True)
SOURCE = ROOT / 'references/Chatfield Plumbing Content (2).docx'
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
W = '{'+NS['w']+'}'
with zipfile.ZipFile(SOURCE) as archive:
    body = ET.fromstring(archive.read('word/document.xml')).find('w:body',NS)
paragraphs=[]
for p in body.iter(W+'p'):
    text=''.join(t.text or '' for t in p.iter(W+'t')).strip()
    if not text: continue
    style=p.find('w:pPr/w:pStyle',NS)
    paragraphs.append({'sourceIndex':len(paragraphs),'text':text,'style':style.get(W+'val') if style is not None else '', 'list':p.find('w:pPr/w:numPr',NS) is not None})
plan=json.loads((ROOT/'references/full-page-plan.json').read_text(encoding='utf-8-sig'))
headings=[i for i,p in enumerate(paragraphs) if p['style']=='Heading1']
assert len(headings)==len(plan)==38
starts=[max(0,i-1) if i and not paragraphs[i-1]['style'] else i for i in headings]

def anchor(text):
    return re.sub(r'[^a-z0-9]+','-',text.lower()).strip('-')[:90]

def action(text):
    return text=='Get a Quote' or text.startswith('Call 04 ')

def clean_blocks(items):
    blocks=[]
    for p in items:
        kind='h3' if p['style']=='Heading3' else 'action' if action(p['text']) else 'li' if p['list'] else 'p'
        blocks.append({'kind':kind,'text':p['text'],'sourceIndex':p['sourceIndex']})
    return blocks

pages=[]
excluded=[]
for n, h in enumerate(headings):
    end=starts[n+1] if n+1<len(starts) else len(paragraphs)
    items=paragraphs[h+1:end]
    h2=[i for i,p in enumerate(items) if p['style']=='Heading2']
    hero_end=h2[0] if h2 else len(items)
    if hero_end and not items[hero_end-1]['style'] and not action(items[hero_end-1]['text']) and len(items[hero_end-1]['text'].split())<=7:
        hero_end-=1
    hero=items[:hero_end]
    sections=[]
    boundaries=[]
    for pos in h2:
        begin=pos
        if pos and not items[pos-1]['style'] and not action(items[pos-1]['text']) and not items[pos-1]['list'] and len(items[pos-1]['text'].split())<=7 and not items[pos-1]['text'].endswith(('.', '?', '!')):
            begin-=1
        boundaries.append(begin)
    for s,pos in enumerate(h2):
        section_end=boundaries[s+1] if s+1<len(h2) else len(items)
        title=items[pos]['text']
        if 'Customer Testimonials' in title:
            assert section_end-boundaries[s] == 1, 'Review actual testimonial content instead of dropping it'
            excluded.extend({'page':n+1,**p,'reason':'Editorial testimonial placeholder; no reviews supplied'} for p in items[boundaries[s]:section_end])
            continue
        blocks=clean_blocks(items[pos+1:section_end])
        kind='process' if any(b['kind']=='h3' and b['text'].startswith('1. ') for b in blocks) else 'faq' if any(b['kind']=='h3' and b['text'].endswith('?') for b in blocks) else 'content'
        sections.append({'id':anchor(title),'eyebrow':items[boundaries[s]]['text'] if boundaries[s]<pos else '', 'heading':title,'kind':kind,'blocks':blocks})
    slug,label,group,scene=plan[n]
    intro=hero[0]['text'] if hero else ''
    facts=[p['text'] for p in hero[1:] if not action(p['text'])]
    pages.append({'number':n+1,'slug':slug,'label':label,'group':group,'eyebrow':paragraphs[starts[n]]['text'] if starts[n]<h else '', 'heading':paragraphs[h]['text'],'introduction':intro,'facts':facts,'heroActions':[p['text'] for p in hero if action(p['text'])], 'sections':sections,'seo':{'title':(label+' | Chatfield Plumbing & Gas') if slug else 'Plumbing, Gasfitting & Heating Wellington | Chatfield','description':intro},'image':{'src':'/images/pages/'+(slug or 'home')+'.webp','width':1536,'height':1024,'alt':'Illustrative '+scene[0].lower()+scene[1:],'sourceUrl':'references/full-page-images/'+(slug or 'home')+'.png','provenance':'conceptual-service-image'},'sourceParagraphs':[p['text'] for p in paragraphs[starts[n]:end] if 'Customer Testimonials' not in p['text']]})
output={'source':str(SOURCE.relative_to(ROOT)).replace('\\','/'),'sha256':hashlib.sha256(SOURCE.read_bytes()).hexdigest(),'pages':pages,'excludedEditorialPlaceholders':excluded}
(ROOT/'src/lib/content/document-pages.json').write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(ROOT/'.cache/qa/full-document-paragraphs.json').write_text(json.dumps(paragraphs,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'pages':len(pages),'sourceParagraphs':len(paragraphs),'excludedPlaceholders':len(excluded),'sections':sum(len(p['sections']) for p in pages)}))

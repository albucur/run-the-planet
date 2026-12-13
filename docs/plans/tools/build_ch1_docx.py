# -*- coding: utf-8 -*-
"""Build the Chapter I review pack (.docx) from ch1-script.md and ch1-checkride-plan.md."""
import re, sys, json
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

BASE = '/workspace/rtp-v1-build/docs/plans/'
OUT = sys.argv[1] if len(sys.argv) > 1 else BASE + 'Run-the-Planet-Ch1-Script-and-Checkride-Plan.docx'
DATE = 'Sunday, Dec 13, 2026 (ET)'
NAVY = RGBColor(0x1B,0x36,0x5D); TERRA = RGBColor(0xC8,0x5A,0x32); SLATE = RGBColor(0x4A,0x55,0x68)
HDR_FILL="DCE6F2"; ALT_FILL="F4F6F9"; CALL_FILL="FBF0EA"; NAVY_FILL="EEF2F8"; CODE_FILL="F3F5F8"

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
sec.left_margin = sec.right_margin = Inches(0.75)
sec.top_margin = Inches(0.85); sec.bottom_margin = Inches(0.8)
sec.header_distance = Inches(0.4); sec.footer_distance = Inches(0.4)
CW = 7.0
st = doc.styles
normal = st['Normal']; normal.font.name='Calibri'; normal.font.size=Pt(10.5)
normal.element.rPr.rFonts.set(qn('w:eastAsia'),'Calibri')
normal.paragraph_format.space_after=Pt(5); normal.paragraph_format.line_spacing=1.12
for name,size,color,before,after in [('Heading 1',17,NAVY,0,8),('Heading 2',13,NAVY,12,5),('Heading 3',11,TERRA,8,3)]:
    s=st[name]; s.font.name='Calibri'; s.font.size=Pt(size); s.font.bold=True; s.font.color.rgb=color; s.font.italic=False
    rpr=s.element.get_or_add_rPr(); rf=rpr.find(qn('w:rFonts'))
    if rf is None: rf=OxmlElement('w:rFonts'); rpr.append(rf)
    for a in ('w:ascii','w:hAnsi','w:eastAsia','w:cs'): rf.set(qn(a),'Calibri')
    for a in ('w:asciiTheme','w:hAnsiTheme','w:eastAsiaTheme','w:cstheme'):
        if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
    pf=s.paragraph_format; pf.keep_with_next=True; pf.keep_together=True; pf.space_before=Pt(before); pf.space_after=Pt(after)

def p_border(pPr, side, sz, color, space=4):
    bdr=pPr.find(qn('w:pBdr'))
    if bdr is None: bdr=OxmlElement('w:pBdr'); pPr.append(bdr)
    e=OxmlElement(f'w:{side}'); e.set(qn('w:val'),'single'); e.set(qn('w:sz'),str(sz)); e.set(qn('w:space'),str(space)); e.set(qn('w:color'),color); bdr.append(e)
p_border(st['Heading 1'].element.get_or_add_pPr(),'bottom',12,'C85A32',4)

# ---------- LaTeX to readable text ----------
SUP=str.maketrans('0123456789-+()','⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺⁽⁾'); SUB=str.maketrans('0123456789','₀₁₂₃₄₅₆₇₈₉')
GREEK={'Delta':'Δ','delta':'δ','pi':'π','kappa':'κ','lambda':'λ','rho':'ρ','tau':'τ','oplus':'⊕','cdot':'·','times':'×','pm':'±','approx':'≈','partial':'∂','Rightarrow':'⇒','sum':'Σ','int':'∫','infty':'∞'}
def brace(s,i):
    depth=0
    for j in range(i,len(s)):
        if s[j]=='{': depth+=1
        elif s[j]=='}':
            depth-=1
            if depth==0: return s[i+1:j], j+1
    return s[i+1:], len(s)
def latex(s):
    s=s.replace('\\mathrm{Pb}^*','\\mathrm{Pb}_{rad}')
    out=''; i=0
    while i<len(s):
        c=s[i]
        if c=='\\':
            m=re.match(r'\\([A-Za-z]+|.)',s[i:]); cmd=m.group(1); i+=len(m.group(0))
            if cmd in ('frac','dfrac','tfrac'):
                a,i=brace(s,i); b,i=brace(s,i); a=latex(a); b=latex(b)
                num=lambda x: re.fullmatch(r'\d+(\.\d+)?',x) is not None
                simple=lambda x: num(x) or re.fullmatch(r'[A-Za-zΔδπκλρτΣ∂]{1,2}',x) is not None
                wrap=lambda x: x if simple(x) else f'({x})'
                out+= f'({a}/{b})' if (num(a) and num(b)) else (f'(1/{wrap(b)})' if a=='1' else f'{wrap(a)}/{wrap(b)}')
            elif cmd=='sqrt':
                a,i=brace(s,i); a=latex(a); out+= '√'+(a if len(a)<=1 else f'({a})')
            elif cmd in ('mathrm','text','mathit','operatorname'):
                a,i=brace(s,i); out+=latex(a)
            elif cmd in ('left','right'):
                if i<len(s) and s[i] in '.': i+=1
            elif cmd in (',',';','!','quad','qquad',' '):
                out+=' ' if cmd!='!' else ''
            elif cmd=='ln': out+='ln'
            elif cmd=='log': out+='log'
            elif cmd=='erf': out+='erf'
            elif cmd=='oplus': out+='⊕'
            elif cmd in GREEK: out+=GREEK[cmd]
            elif cmd in ('{','}','|'): out+=cmd if cmd=='|' else ''
            else: out+=cmd
        elif c in '^_':
            i+=1
            if i<len(s) and s[i]=='{': a,i=brace(s,i)
            else: a=s[i]; i+=1
            a=latex(a)
            tbl=SUP if c=='^' else SUB
            if all(ch in '0123456789-+()' for ch in a) and (c=='^' or all(ch in '0123456789' for ch in a)):
                out+=a.translate(tbl)
            elif c=='_' : out+='_'+a if len(a)>1 and ' ' in a else ('_'+a if not a.isdigit() else a.translate(SUB))
            else: out+='^'+(a if len(a)==1 else f'({a})')
        elif c in '{}': i+=1
        else: out+=c; i+=1
    out=re.sub(r'\s+',' ',out).strip()
    out=re.sub(r'([Δ∂]) (?=\w)',r'\1',out)
    out=re.sub(r'\(\(([^()]*)\)\)',r'(\1)',out)
    out=out.replace('_1/2','½').replace('t_{1/2}','t½')
    return out

TOK=re.compile(r'(\*\*.+?\*\*|`[^`]+?`|(?<![\w*])\*[^*\s][^*]*?\*(?![\w*]))')
def add_runs(p,text,size=None,color=None,bold=False,italic=False):
    for part in TOK.split(text):
        if not part: continue
        if part.startswith('**') and part.endswith('**') and len(part)>4:
            inner=part[2:-2]
            for sub in TOK.split(inner):
                if not sub: continue
                if sub.startswith('`'):
                    r=p.add_run(sub[1:-1]); code(r,size); r.bold=True
                else:
                    r=p.add_run(sub.replace('*','') if sub.startswith('*') else sub); r.bold=True; r.italic=(italic or sub.startswith('*')) or None
                    if size: r.font.size=Pt(size)
                    if color is not None: r.font.color.rgb=color
            continue
        if part.startswith('`') and part.endswith('`'):
            r=p.add_run(part[1:-1]); code(r,size)
            if bold: r.bold=True
            continue
        if part.startswith('*') and part.endswith('*') and len(part)>2:
            r=p.add_run(part[1:-1]); r.italic=True; r.bold=bold or None
        else:
            r=p.add_run(part); r.bold=bold or None; r.italic=italic or None
        if size: r.font.size=Pt(size)
        if color is not None: r.font.color.rgb=color
    return p
def code(r,size):
    r.font.name='Consolas'; r._element.get_or_add_rPr()
    rf=r._element.rPr.find(qn('w:rFonts'))
    if rf is None: rf=OxmlElement('w:rFonts'); r._element.rPr.append(rf)
    for a in ('w:ascii','w:hAnsi','w:cs'): rf.set(qn(a),'Consolas')
    r.font.color.rgb=RGBColor(0x8A,0x3A,0x1E); r.font.size=Pt((size or 10.5)-1.0)

def para(text,size=None,color=None,bold=False,italic=False,align=None,after=None,before=None,keep=False,style=None):
    p=doc.add_paragraph(style=style) if style else doc.add_paragraph()
    add_runs(p,text,size,color,bold,italic)
    if align is not None: p.alignment=align
    if after is not None: p.paragraph_format.space_after=Pt(after)
    if before is not None: p.paragraph_format.space_before=Pt(before)
    if keep: p.paragraph_format.keep_with_next=True
    return p
def H(text,lvl,page_break=False):
    h=doc.add_heading('',lvl); add_runs(h,text)
    if page_break: h.paragraph_format.page_break_before=True
    return h
def shade(cell,fill):
    tcPr=cell._tc.get_or_add_tcPr(); s=OxmlElement('w:shd'); s.set(qn('w:val'),'clear'); s.set(qn('w:color'),'auto'); s.set(qn('w:fill'),fill); tcPr.append(s)
def tbl_props(t,widths,borders=True,cellmar=(60,90,60,90)):
    tblPr=t._tbl.tblPr
    lay=OxmlElement('w:tblLayout'); lay.set(qn('w:type'),'fixed'); tblPr.append(lay)
    old=tblPr.find(qn('w:tblW'))
    if old is not None: tblPr.remove(old)
    tw=OxmlElement('w:tblW'); tw.set(qn('w:w'),str(int(sum(widths)*1440))); tw.set(qn('w:type'),'dxa'); tblPr.append(tw)
    mar=OxmlElement('w:tblCellMar')
    for side,v in zip(('top','left','bottom','right'),cellmar):
        e=OxmlElement(f'w:{side}'); e.set(qn('w:w'),str(v)); e.set(qn('w:type'),'dxa'); mar.append(e)
    tblPr.append(mar)
    if borders:
        b=OxmlElement('w:tblBorders')
        for side in ('top','left','bottom','right','insideH','insideV'):
            e=OxmlElement(f'w:{side}'); e.set(qn('w:val'),'single'); e.set(qn('w:sz'),'4'); e.set(qn('w:space'),'0'); e.set(qn('w:color'),'C9D2DE'); b.append(e)
        tblPr.append(b)
    for gc,w in zip(t._tbl.tblGrid.findall(qn('w:gridCol')),widths): gc.set(qn('w:w'),str(int(w*1440)))
    t.autofit=False
    for row in t.rows:
        trPr=row._tr.get_or_add_trPr(); trPr.append(OxmlElement('w:cantSplit'))
        for c,w in zip(row.cells,widths): c.width=Inches(w)
def gap(pts=4):
    p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(0); p.paragraph_format.space_before=Pt(0)
    r=p.add_run(); r.font.size=Pt(pts)
    pPr=p._p.get_or_add_pPr(); sp=pPr.find(qn('w:spacing'))
    if sp is None: sp=OxmlElement('w:spacing'); pPr.append(sp)
    sp.set(qn('w:line'),str(int(pts*20))); sp.set(qn('w:lineRule'),'exact')
def col_widths(rows,total=CW):
    n=len(rows[0]); w=[]
    for ci in range(n):
        L=max(len(re.sub(r'[*`]','',r[ci])) if ci<len(r) else 0 for r in rows)
        w.append(max(min(L,70),4)**0.75)
    s=sum(w); w=[max(x/s*total,0.55) for x in w]; s=sum(w)
    return [x/s*total for x in w]
def table(header,rows,widths=None,size=9.0,first_bold=False):
    rows=[r+['']*(len(header)-len(r)) for r in rows]
    if widths is None and header[:2]==['ID','Fmt']: widths=[0.5,0.55,0.5,2.2,0.4,1.55,0.6,0.7]
    widths=widths or col_widths([header]+rows)
    t=doc.add_table(rows=1+len(rows),cols=len(header)); t.alignment=WD_TABLE_ALIGNMENT.CENTER
    tbl_props(t,widths)
    hr=t.rows[0]; hr._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
    for i,h in enumerate(header):
        c=hr.cells[i]; shade(c,HDR_FILL); c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(0); p.paragraph_format.line_spacing=1.0
        add_runs(p,h.replace('**',''),size,NAVY,bold=True)
    for ri,row in enumerate(rows):
        r=t.rows[ri+1]
        bold_row=row[0].startswith('**') and row[0].endswith('**')
        for ci,val in enumerate(row):
            c=r.cells[ci]
            if bold_row: shade(c,NAVY_FILL)
            elif ri%2==1: shade(c,ALT_FILL)
            p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(0); p.paragraph_format.line_spacing=1.04
            add_runs(p,val,size,NAVY if (first_bold and ci==0) else None,bold=(first_bold and ci==0))
    gap(); return t
def callout(title,lines,fill=CALL_FILL,accent='C85A32',title_color=TERRA,size=10):
    t=doc.add_table(rows=1,cols=1); t.alignment=WD_TABLE_ALIGNMENT.CENTER
    tbl_props(t,[CW],borders=False,cellmar=(100,170,100,150))
    c=t.rows[0].cells[0]; shade(c,fill)
    tcPr=c._tc.get_or_add_tcPr(); b=OxmlElement('w:tcBorders')
    for side,val in (('left','single'),('top','nil'),('bottom','nil'),('right','nil')):
        e=OxmlElement(f'w:{side}'); e.set(qn('w:val'),val)
        if val!='nil': e.set(qn('w:sz'),'36'); e.set(qn('w:space'),'0'); e.set(qn('w:color'),accent)
        b.append(e)
    tcPr.append(b)
    p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(3)
    if title: add_runs(p,title,size+0.5,title_color,bold=True)
    for i,ln in enumerate(lines):
        q=p if (not title and i==0) else c.add_paragraph()
        q.paragraph_format.space_after=Pt(3); q.paragraph_format.line_spacing=1.08
        add_runs(q,ln,size)
    gap(6); return t
def kv_card(card):
    pairs=[]
    lab={'plain':'Plain','eq':'Equation','sym':'Symbol key','who':'Who','when':'When','limits':'Limits','stack':'Stack link'}
    for k in ('plain','eq','sym','who','when','limits','stack'):
        v=card.get(k)
        if k=='eq' and v: v=latex(v)
        if k=='sym' and v: v='; '.join(f"{latex(x['s'])} = {x['m']}" + (f" [{x['u']}]" if x['u'] and x['u']!='none' else '') for x in v)
        if v: pairs.append((lab[k],v))
    t=doc.add_table(rows=1+len(pairs),cols=2); t.alignment=WD_TABLE_ALIGNMENT.CENTER
    widths=[1.25,5.75]; tbl_props(t,widths)
    top=t.rows[0]; a=top.cells[0].merge(top.cells[1]); shade(a,NAVY_FILL)
    p=a.paragraphs[0]; p.paragraph_format.space_after=Pt(0)
    add_runs(p,card['title'],9.8,NAVY,bold=True)
    meta=f"   id {card['id']} · sub {card['sub']} · kind {card['kind']}" + (' · BONUS: true' if card['bonus'] else '')
    r=p.add_run(meta); r.font.size=Pt(8.3); r.font.color.rgb=SLATE
    for i,(k,v) in enumerate(pairs):
        c0,c1=t.rows[i+1].cells
        p0=c0.paragraphs[0]; p0.paragraph_format.space_after=Pt(0); add_runs(p0,k,8.8,NAVY,bold=True)
        p1=c1.paragraphs[0]; p1.paragraph_format.space_after=Pt(0); p1.paragraph_format.line_spacing=1.04
        if k=='Equation':
            rr=p1.add_run(v); rr.font.name='Cambria Math'; rr.font.size=Pt(9.6)
            rf=rr._element.get_or_add_rPr().find(qn('w:rFonts'))
            if rf is None: rf=OxmlElement('w:rFonts'); rr._element.rPr.append(rf)
            for a2 in ('w:ascii','w:hAnsi','w:cs'): rf.set(qn(a2),'Cambria Math')
        else: add_runs(p1,v,8.8)
        if i%2==1: shade(c1,ALT_FILL)
    gap(5)

def field_run(p,code_,size=8.5):
    def fc(t):
        r=p.add_run(); e=OxmlElement('w:fldChar'); e.set(qn('w:fldCharType'),t); r._r.append(e); r.font.size=Pt(size)
    fc('begin'); r=p.add_run(); it=OxmlElement('w:instrText'); it.set(qn('xml:space'),'preserve'); it.text=f' {code_} '; r._r.append(it); r.font.size=Pt(size)
    fc('separate'); r=p.add_run('1'); r.font.size=Pt(size); r.font.color.rgb=SLATE; fc('end')

# ---------- markdown renderer ----------
def render_md(path, part_label, part_title):
    lines=open(path,encoding='utf-8').read().splitlines()
    i=0; first_h1=True
    while i<len(lines):
        ln=lines[i]
        if ln.startswith('# '):
            p=para(part_label,10,TERRA,bold=True,before=0,after=2); p.paragraph_format.page_break_before=True; p.paragraph_format.keep_with_next=True
            para(part_title,24,NAVY,bold=True,after=8,keep=True)
            i+=1; continue
        if ln.startswith('#### '): H(ln[5:],3); i+=1; continue
        if ln.startswith('### '): H(ln[4:],2); i+=1; continue
        if ln.startswith('## '):
            H(ln[3:],1,page_break=not first_h1); first_h1=False; i+=1; continue
        if ln.strip()=='---' or not ln.strip(): i+=1; continue
        if ln.startswith('```'):
            j=i+1; block=[]
            while not lines[j].startswith('```'): block.append(lines[j]); j+=1
            for b in block:
                if b.strip().startswith('{'): kv_card(json.loads(b))
            i=j+1; continue
        if ln.startswith('>'):
            block=[]
            while i<len(lines) and lines[i].startswith('>'): block.append(lines[i].lstrip('>').strip()); i+=1
            block=[b for b in block if b]
            title=None
            m=re.match(r'^\*\*(.+?)\*\*$',block[0])
            if m: title=m.group(1); block=block[1:]
            callout(title,block); continue
        if ln.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].startswith('|'):
                cells=[c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?',c) for c in cells): rows.append(cells)
                i+=1
            first_bold = len(rows[0])==2
            table(rows[0],rows[1:],first_bold=first_bold,size=9.0 if len(rows[0])<6 else 8.3)
            continue
        m=re.match(r'^(\s*)- (.*)$',ln)
        if m:
            lvl=len(m.group(1))//2
            p=doc.add_paragraph(style='List Bullet 2' if lvl else 'List Bullet'); add_runs(p,m.group(2),9.8 if lvl else None)
            p.paragraph_format.space_after=Pt(2); i+=1; continue
        m=re.match(r'^(\d+)\. (.*)$',ln)
        if m:
            p=doc.add_paragraph(); p.paragraph_format.left_indent=Inches(0.3); p.paragraph_format.first_line_indent=Inches(-0.3)
            r=p.add_run(m.group(1)+'.  '); r.bold=True; r.font.color.rgb=TERRA
            add_runs(p,m.group(2)); p.paragraph_format.space_after=Pt(4); i+=1; continue
        # caption-style art prompts
        if ln.startswith('**Art prompt:**'):
            callout(None,[ln],fill=CODE_FILL,accent='1B365D',size=9.2); i+=1; continue
        para(ln); i+=1

# ---------- header / footer ----------
sec.different_first_page_header_footer=True
hp=sec.header.paragraphs[0]; hp.alignment=WD_ALIGN_PARAGRAPH.RIGHT
r=hp.add_run('Run the Planet · Chapter I Script & ROX ASKS Checkride Plan · Draft for Alex Bucur'); r.font.size=Pt(8.5); r.font.color.rgb=SLATE
p_border(hp._p.get_or_add_pPr(),'bottom',6,'C85A32',3)
for fp_ in (sec.footer.paragraphs[0], sec.first_page_footer.paragraphs[0]):
    fp_.alignment=WD_ALIGN_PARAGRAPH.CENTER
    def fr(t,fp_=fp_):
        r=fp_.add_run(t); r.font.size=Pt(8.5); r.font.color.rgb=SLATE
    fr('Page '); field_run(fp_,'PAGE'); fr(' of '); field_run(fp_,'NUMPAGES'); fr('   ·   Review pack for Alex Bucur   ·   '+DATE)
p_border(sec.footer.paragraphs[0]._p.get_or_add_pPr(),'top',4,'C9D2DE',4)

# ---------- cover ----------
para('MILESTONE 1 · CHAPTER I REVIEW PACK',10,TERRA,bold=True,before=50,after=4)
para('Run the Planet',40,NAVY,bold=True,after=0)
para('Chapter I · "How Old, How Hot?"',18,SLATE,after=4)
para('Script and ROX ASKS Checkride Plan',14,SLATE,after=16)
p=para('Kelvin cooled a planet on paper and got 100 million years. Radioactivity, a flowing interior, crystal clocks and one very clean lab got 4.54 billion. This pack is the complete Chapter I script and checkride plan, for approval before any Chapter I panels or code are made.',12,after=16)
p_border(p._p.get_or_add_pPr(),'left',24,'C85A32',10)
t=doc.add_table(rows=5,cols=2); t.alignment=WD_TABLE_ALIGNMENT.CENTER; tbl_props(t,[1.6,5.4])
for i,(k,v) in enumerate([('Prepared for','Alex Bucur (GitHub: albucur)'),('Learner','Avram, 14'),('Date',DATE),('Status','Draft for approval. Script and checkride plan only: no Chapter I code or panel art yet.'),('Consistent with','Approved M0 proposal (Chapter I entry) and the OWNER-RULES-LEDGER; one deliberate lineup change flagged as Open Question 1.')]):
    a,b=t.rows[i].cells; shade(a,NAVY_FILL)
    pa=a.paragraphs[0]; pa.paragraph_format.space_after=Pt(0); add_runs(pa,k,10,NAVY,bold=True)
    pb=b.paragraphs[0]; pb.paragraph_format.space_after=Pt(0); add_runs(pb,v,10)
gap(10)
callout('APPROVAL GATE',['Alex approves the script and the checkride plan, and answers the Open Questions (Part A Section 9 and Part B Section 9) by number. Any question left unanswered takes the recommended default.','After approval: Chapter I panel art (40 images), the two toy engines, four Field Surveys, the PLANET MANUAL and the 30-item ROX ASKS pool are built in M2 with no further writing.'])
para('Contents',12,NAVY,bold=True,before=6,after=3)
for s in ['Highlights: key decisions at a glance','Part A · Chapter I Script (Sections 0 to 9)','Part B · Chapter I ROX ASKS Checkride Plan (Sections 1 to 9)']:
    para(s,10.5,SLATE,after=1)

# ---------- highlights ----------
H('Highlights: Key Decisions at a Glance',1,page_break=True)
callout('THE CHAPTER IN ONE BREATH',['Avram opens the Clock & interior heat gauge. He reruns Kelvin\'s 1862 cooling calculation and gets about 96 million years, proves no allowed input can stretch it to billions, finds the two bad assumptions (no heat source, a solid interior that only conducts), turns radioactive decay into a stopwatch in zircon, and finishes in Patterson\'s clean room with 4.54 billion years.'])
table(['Decision','Value'],[
 ['Files','I.1 Kelvin\'s Cooling Ball · I.2 The Hidden Furnace · I.3 Clocks in Crystals · I.4 Patterson\'s Clean Room'],
 ['Toys','COOLING BALL (Kelvin Mode, Furnace Mode) and HALF-LIFE CLOCK (Zircon Mode, Clean Room Mode): 16 missions, 4 of them STORM MODE (BONUS:)'],
 ['Field Surveys','Lava Lake Drill · Granite Heat Hunt · Date the Zircon (flagship, from M0) · Blue-Ice Meteorites'],
 ['Anchor people','Kelvin, Holmes, Patterson; STACK LINK: Rutherford and Marie Curie (Build the Suit Ch VIII)'],
 ['Hidden trilobite','I.3 Panel 4, Dusty\'s desk, lower-left, under a sticky note'],
 ['Dusty\'s mishap','I.1 Panel 2: millions for billions; the console melts, then freezes'],
 ['Rox\'s half-smile','Final panel only, I.4 Panel 9'],
 ['Troublemaker','The Bolide, cameo in I.2 Panel 7 (starting heat and the Moon-forming hit)'],
 ['Cold Case','Kelvin\'s Missing Heat: opens I.1, partial after I.2, closes Chapter III.4 (as in M0)'],
 ['Manual','30 cards (22 LITE, 5 DEEP, 3 math tools), 2 DEPRECATED, 0 VECTOR badges'],
 ['Art','40 images: 33 story panels plus 7 CORE SAMPLE panels (24 LAB, 16 HIST)'],
],widths=[1.6,5.4],first_bold=True)
H('Checkride at a glance',2)
table(['Tier','Pool','Draw / pass','Numeric','Conceptual','Heavy'],[
 ['1 · Local Weather','8','5 / 4','6 (75%)','2 (25%)','2'],
 ['2 · Ice Age','8','4 / 3','6 (75%)','2 (25%)','5'],
 ['3 · Supercontinent','8','3 / 2','6 (75%)','2 (25%)','6'],
 ['4 · Snowball Earth (CLOAKED)','6','3 / 2','2 (33%)','4 (67%)','2'],
 ['**Total**','**30**','','**20 (67%)**','**10 (33%)**','**15**'],
])
callout('DECISION NEEDED: LESSON LINEUP (OPEN QUESTION 1)',['The approved M0 listed I.3 Falling Into Shape and I.4 The Moon-Forming Hit. This draft follows the brief\'s four files instead. Recommended default: keep the brief\'s lineup and carry the M0 material forward inside I.2 (accretion heat, iron sinking, The Bolide\'s Moon-forming hit as a cameo and a BONUS: card).'],fill='EEF2F8',accent='1B365D',title_color=NAVY)

render_md(BASE+'ch1-script.md','PART A','Chapter I Script')
render_md(BASE+'ch1-checkride-plan.md','PART B','Chapter I ROX ASKS Checkride Plan')
doc.save(OUT); print('saved',OUT)

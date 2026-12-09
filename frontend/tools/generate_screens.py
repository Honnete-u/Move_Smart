import json,re,glob,os,xml.etree.ElementTree as ET
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'figma-metadata.json')
import re as _re
_raw=json.load(open(f))[0]['text']
root=ET.fromstring(_re.sub(r'\n(?!\s*<)','&#10;',_raw))
OUT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(OUT+'/src/screens',exist_ok=True)
screens=[c for c in root if c.tag=='frame']

code=lambda n:n.get('name').split(' / ')[0]
codes=[code(s) for s in screens]
num=lambda c:int(re.sub(r'\D','',c) or 0)
OVER={'A10':'A3','A11':'A8','A12':None,'A15':None,'A16':None,'A9':None,'D8':'D1','D9':'D1','D11':'D4','D10':'D6',
 'M12':'M0','M13':'M0','M14':'M11','M15':'M11','M16':'M0','M17':'M0','M18':'M0','M1':'M0'}
def sec(c,targets):
    if c in OVER: return OVER[c]
    same=[t for t in targets if t[0]==c[0] and t not in('A9','P0') and num(t)<=num(c)]
    return max(same,key=num) if same else None
f_=lambda v:('%g'%float(v))
PRIMARY=re.compile(r'^(\+|Sign in|Save|Confirm|Register|Assign|Continue|Create|Update|Resolve|Authori|Start|Mark|Take|Submit|Apply|Retry|Accept|View current|Deliver|Pick|Complete|Add |Reassign|Download|Change|Send|Report a problem$|Deactivate|Cancel shipment$)',re.I)
OKW=re.compile(r'deliver(ed|y complete)|active|complete|confirmed|saved|success|authorized|restored|resolved|cancelled$|ready',re.I)
BADW=re.compile(r'fail|error|conflict|restrict|interrupt|inactive|deactivat|unavailable|denied|overdue|cancelled',re.I)
SIZE={15:(10,600),16:(11,600),17:(12,500),19:(13,400),20:(14,400),22:(15,600),23:(16,400),25:(17,600),26:(18,500),28:(19,600),29:(20,600),33:(23,700),35:(24,700),36:(25,700),39:(27,600),41:(28,600),44:(36,600),46:(32,600),52:(36,600),75:(52,600)}
W={400:'font-normal',500:'font-medium',600:'font-semibold',700:'font-bold'}

FULL={
"A clearer way to manage shipments":"A clearer way to manage shipments, coordinate\ndrivers and keep customers informed.",
"Accounts are created by an administrator.":"Accounts are created by an administrator.\nContact your administrator if you need access.",
"Follow your delivery from registration":"Follow your delivery from registration to arrival. No account needed.",
"This public page shows general locations":"This public page shows general locations and shipment milestones only.\n\nNames, phone numbers, full addresses and internal notes remain private.",
"Check every letter and number":"Check every letter and number, then try again. A new shipment may take a few minutes to appear.",
"Invalid format. Use the full reference":"Invalid format. Use the full reference from your receipt, such as MS-7K9P-2X4M.",
"Contact the delivery company with your receipt.":"Contact the delivery company with your receipt. Never share a password or payment details.",
"Create a shipment. A unique reference":"Create a shipment. A unique reference is generated on registration.",
"Tracking reference, registration time":"Tracking reference, registration time and initial status are generated automatically.",
"Kigali → Huye     /     Documents":"Kigali → Huye     /     Documents & books     /     2.5 kg     /     Standard",
"Assignment requires an active account":"Assignment requires an active account and available driver. A conflicting assignment must be resolved first.",
"Demo selection: Eric Mugisha. Reassigning":"Demo selection: Eric Mugisha. Reassigning replaces the previous driver and records an audit event.",
"Driver assigned. Eric will see this parcel":"Driver assigned. Eric will see this parcel in his delivery queue.",
"Review failed delivery attempts":"Review failed delivery attempts and choose the next authorized action.",
"Customer contact information is visible only":"Customer contact information is visible only to authorized staff.",
"Always hidden: phone numbers, full residential":"Always hidden: phone numbers, full residential addresses, delivery instructions and internal notes.",
"Customers can see only general origin":"Customers can see only general origin, destination, delivery status and milestone times.",
}
TODO=[]
UNRES=set()
# Ground truth from get_design_context (layer names in metadata were stale for these nodes)
BYID={'2:2155':'Shipment in demo','2:2158':'Earlier deliveries','2:2160':'NEW ASSIGNMENT','2:2165':'View current delivery'}
SAMPLE={'Sample shipment':'Sample','Sample exception':'Sample record'}
PARENT={}
def fix(n):
    t=n.get('name')
    if n.get('id') in BYID: return BYID[n.get('id')]
    pn=PARENT.get(n)
    if pn is not None and pn.startswith('Sample'): return SAMPLE.get(pn,'Sample record')
    if len(t)<59: return t
    for k,v in FULL.items():
        if t.startswith(k): return v
    if t.rstrip()[-1] in '.!?”)':  return t
    if n.get('id') not in UNRES: TODO.append((n.get('id'),t))
    UNRES.add(n.get('id')); return t+'…'
def _fill():
    for p in root.iter():
        for c in p: PARENT[c]=p.get('name') or ''
_fill()
def esc(s): return json.dumps(s,ensure_ascii=False)

def frame_cls(n,par,ctx):
    nm=n.get('name'); w=float(n.get('width')); h=float(n.get('height')); mob=ctx['mob']
    r='rounded-[12px]' if mob else 'rounded-[10px]'
    if nm=='Workspace note': return 'bg-navy2 '+r
    if nm=='Sidebar': return 'bg-navy'
    if nm in('Top bar','Public header','Bottom navigation'): return 'bg-white'
    if nm=='App bar': return 'bg-navy'
    if nm=='Welcome panel': return 'bg-navy rounded-[18px]'
    if nm=='Table header': return 'bg-head rounded-[10px]'
    if nm.endswith(' row') or nm in('Table row',): return 'bg-white'
    if nm.startswith('Status:'):
        lab=nm[7:]
        c='bg-okBg' if OKW.search(lab) and not BADW.search(lab) else 'bg-badBg' if BADW.search(lab) else 'bg-brandSoft'
        return c+' rounded-[%dpx]'%(h/2)
    if nm.startswith('Go:'):
        t=[x for x in n if x.tag=='text']; lab=t[0].get('name') if t else ''
        inside=ctx['in']
        if 'Sidebar' in inside:
            act=nm[3:]==ctx['side']
            return ('bg-brand' if act else 'hover:bg-navy2')+' rounded-[8px]' if h==44 else 'hover:opacity-80'
        if 'Bottom navigation' in inside:
            return ('bg-brandSoft' if nm[3:]==ctx['bot'] else 'hover:bg-canvas')+' rounded-[8px]'
        if 'Top bar' in inside: return 'bg-brandSoft rounded-[8px]'
        if PRIMARY.search(lab): return 'bg-brand hover:brightness-110 rounded-[%dpx]'%(12 if mob else 8)
        return 'bg-white border border-line hover:bg-canvas rounded-[%dpx]'%(12 if mob else 8)
    if nm.endswith(' field'): return None
    if nm in('Workspace','Main','Journey','Footer','Content','Form'): return ''
    if re.search(r'saved|confirmed|complete|success|restored|cancelled|resolved',nm,re.I) and h<130 and w>=300: return 'bg-okBg '+r
    if re.search(r'error|conflict|restricted|interrupted|unavailable|denied',nm,re.I): return 'bg-badBg '+r
    if re.search(r'note|privacy|info|tip|hint|guidance|summary',nm,re.I): return 'bg-brandSoft '+r
    if nm in('Register','Dispatch','Deliver') and 'Welcome panel' in ctx['in']: return 'bg-navy2 rounded-[9px]'
    if nm=='Workspace note': return 'bg-navy2 '+r
    if w>=100 and h>=40: return 'bg-white border border-line '+r
    return ''

def dark(ctx): return ctx['dark']

def text_cls(n,par,ctx,idx):
    s=fix(n); h=round(float(n.get('height'))); w=float(n.get('width')); x=float(n.get('x'))
    lines=s.count('\n')+1; lh=h/lines; hh=round(lh)
    if n.get('id') in UNRES: lh=19.0; hh=19
    size,wt=SIZE.get(hh,(max(10,round(lh/1.4)),400))
    pn=par.get('name'); inside=ctx['in']
    up=s.isupper() and len(s)>3
    if up: wt=600
    c=''
    if 'Sidebar' in inside:
        if pn.startswith('Go:'):
            act=pn[3:]==ctx['side']; c='text-white' if act else ('text-white' if s=='My account' else 'text-side'); wt=600 if act else 500
            if s=='Sign out': wt=400
            if s=='My account': wt=500
        elif s=='MoveSmart': c='text-white'; wt=700
        elif up and pn=='Sidebar': c='text-sideLabel'
        elif pn=='Workspace note': c='text-accent' if up else 'text-sideNote'
        else: c='text-side'
    elif 'App bar' in inside or pn=='App bar':
        c='text-white' if s in('MoveSmart',) or re.match(r'\d+:\d+$',s) else 'text-accent' if up else 'text-mobileMeta'
        wt=700 if s=='MoveSmart' else 600 if re.match(r'\d+:\d+$',s) else wt
    elif dark(ctx):
        c='text-accent' if re.fullmatch(r'\d\d',s) else ('text-white' if size>=16 else 'text-side')
    elif pn.startswith('Status:'):
        lab=pn[7:]; c='text-ok' if OKW.search(lab) and not BADW.search(lab) else 'text-bad' if BADW.search(lab) else 'text-brand'; wt=600 if up else 500
    elif pn.startswith('Go:') or pn.endswith('Sample') or pn.startswith('Sample'):
        fr=frame_cls(par,None,{**ctx,'in':ctx['in'][:-1]}) or ''
        c='text-white' if 'bg-brand ' in fr+' ' and 'bg-brandSoft' not in fr else ('text-brand' if 'bg-brandSoft' in fr else 'text-ink'); 
        wt=600 if c!='text-ink' or size<=13 else 600
        if 'Bottom navigation' in inside: wt=600 if 'bg-brandSoft' in fr else 500; c='text-brand' if 'bg-brandSoft' in fr else 'text-muted'
    elif up and size==10: c='text-brand'
    elif up and size<=12: c='text-muted'
    elif size>=18: c='text-brand' if 'privacy' in pn.lower() else 'text-ink'
    elif size in(13,14,16) and (idx==0 or re.match(r'MS-',s) or pn.endswith('field')): c='text-ink'; wt=500 if size==13 else wt
    elif 'bg-brandSoft' in (ctx.get('bg') or '') and idx==0: c='text-brand'; wt=600
    else: c='text-muted'
    return c+' '+W.get(wt,'font-normal')+' text-[%dpx]'%size, lh

def emit(n,par,ctx,ind,idx=0):
    pad='  '*ind
    x,y,w,h=[f_(n.get(k)) for k in('x','y','width','height')]
    if n.tag=='text':
        cls,lh=text_cls(n,par,ctx,idx)
        pc=par.get('name'); xx=float(n.get('x')); ww=float(n.get('width')); pw=float(par.get('width'))
        ctr=(pc.startswith('Go:') or pc.endswith('Sample') or 'Sample' in pc) and abs(xx+ww/2-pw/2)<3 and 'Sidebar' not in ctx['in'] and 'Top bar' not in ctx['in']
        if 'Bottom navigation' in ctx['in'] and abs(xx+ww/2-pw/2)<3: ctr=True
        if ctr: cls+=' text-center'
        return pad+'<T x={%s} y={%s} w={%s} h={%s} lh={%s} c="%s">{%s}</T>\n'%(x,y,w,h,f_(lh),cls,esc(fix(n)))
    nm=n.get('name')
    if nm.endswith(' field'):
        t=[k for k in n if k.tag=='text']
        if len(t)==1:
            mob=ctx['mob']; hh=float(n.get('height'))
            rad=12 if mob else (8 if hh>=50 else 10)
            col='text-muted' if re.search(r'@|•|Search|Enter|Select|Choose',t[0].get('name')) else 'text-ink'
            return pad+'<I x={%s} y={%s} w={%s} h={%s} px={%s} r={%d} c="%s" v={%s}/>\n'%(x,y,w,h,f_(t[0].get('x')),rad,col,esc(t[0].get('name')))
    cls=frame_cls(n,par,ctx)
    if cls is None: cls='bg-white border border-line rounded-[10px]'
    nin=ctx['in']+[nm]
    nctx={**ctx,'in':nin,'dark':ctx['dark'] or 'bg-navy' in cls,'bg':cls}
    to=nm[3:] if nm.startswith('Go:') and nm[3:] in codes else None
    if nm.startswith('Go:') or nm.startswith('Sample'): cls+=' cursor-pointer' if to else ''
    s=pad+'<B x={%s} y={%s} w={%s} h={%s}%s c="%s">\n'%(x,y,w,h,(' to="%s"'%to if to else ''),cls.strip())
    for i,k in enumerate([c for c in n if c.tag in('frame','text')]):
        s+=emit(k,n,nctx,ind+1,i)
    return s+pad+'</B>\n'

targets=set()
for s in screens:
    for e in s.iter('frame'):
        if e.get('name')=='Sidebar':
            targets|={g.get('name')[3:] for g in e if g.get('name','').startswith('Go:')}
bottoms=set()
for s in screens:
    for e in s.iter('frame'):
        if e.get('name')=='Bottom navigation': bottoms|={g.get('name')[3:] for g in e}
reg=[]
for s in screens:
    c=code(s); title=s.get('name').split(' / ',1)[1]; mob=float(s.get('width'))<500
    ctx={'mob':mob,'in':[],'dark':False,'bg':'','side':sec(c,sorted(targets)),'bot':sec(c,sorted(bottoms)) if mob else None}
    if mob and c in('M10','M11'): ctx['bot']=c
    body=''.join(emit(k,s,ctx,3,i) for i,k in enumerate([x for x in s if x.tag in('frame','text')]))
    open(f'{OUT}/src/screens/{c}.jsx','w').write(
f'''import {{ B, T, I }} from "../ui";\n\n// {s.get('name')}  (Figma node {s.get('id')})\nexport const meta = {{ code: "{c}", title: {esc(title)}, w: {f_(s.get('width'))}, h: {f_(s.get('height'))}, mobile: {str(mob).lower()} }};\n\nexport default function Screen() {{\n  return (\n    <>\n{body}    </>\n  );\n}}\n''')
    reg.append((c,title,mob))
open(OUT+'/src/screens/index.js','w').write(
 ''.join(f'import S_{c},{{ meta as M_{c} }} from "./{c}";\n' for c,_,_ in reg)+
 'export const SCREENS = {\n'+''.join(f'  {c}: {{ Component: S_{c}, ...M_{c} }},\n' for c,_,_ in reg)+'};\nexport const START = "P0";\n')
print(len(reg),'screens', sorted(targets), sorted(bottoms))

open(OUT+'/TRUNCATED_TEXT.md','w').write("# Text still truncated\n\nFigma shortens long text-layer names, and the Figma MCP call limit was reached before these could be fetched in full. Each is rendered with a trailing \u2026 in `src/screens/`. Replace with the full copy from Figma (node ids below).\n\n"+"".join(f"- node `{i}`: {t!r}\n" for i,t in TODO))
print(len(TODO),'unresolved truncated strings')

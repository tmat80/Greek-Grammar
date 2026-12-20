import re,json,glob,subprocess,unicodedata,sys,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cats=json.loads(subprocess.run(['node','-e','''
const fs=require('fs'),vm=require('vm');const ctx={W:{secs:[],cats:[]}};ctx.S=(id)=>{};ctx.C=(s,o)=>{ctx.W.cats.push([s,o.n])};vm.createContext(ctx);
const D=process.argv[1];for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.js')).sort())vm.runInContext(fs.readFileSync(D+'/'+f,'utf8'),ctx);
console.log(JSON.stringify(ctx.W.cats))''',ROOT+'/data'],capture_output=True,text=True).stdout)
def norm(w):
    w=unicodedata.normalize('NFD',w.lower()); w=''.join(c for c in w if unicodedata.category(c)[0]=='L')
    return w.replace('ς','σ')
SETS={'case':['Nom','Gen','Dat','Acc','Voc'],
 'tense':['Present','Imperfect','Future','Aorist','Perfect','Pluperfect'],
 'mood':['Indicative','Subjunctive','Optative','Imperative','Infinitive','Participle'],
 'voice':['Active','Middle','Passive']}
PICK={
 'struct':('Structural category',['Substantiver: with an adverb','Substantiver: with a prepositional phrase','Substantiver: with a genitive phrase','Substantiver: with an adjective','Substantiver: with a participle','Substantiver: with an infinitive','Substantiver: with a clause or quoted statement','Function marker: marks an attributive (adjectival) position','Function marker: with an attributive participle','Function marker: in a genitive phrase','Function marker: with a possessive pronoun','Function marker: with a demonstrative','Function marker: with an indeclinable noun (shows case)','Function marker: marks the subject or the object (vs. predicate/complement)','Article as a pronoun']),
 'anarth':('Anarthrous category',['Indefinite','Qualitative','Definite']),
 'prop':('What kind of proposition?',['Convertible (both terms definite: A = B)','Subset (B is a broader class that contains A)']),
 'pos':('Adjectival position',['First attributive (art–adj–noun)','Second attributive (art–noun–art–adj)','Third attributive (noun–art–adj)','Fourth attributive (anarthrous noun–adj)','Anarthrous adj–noun (attributive)','First predicate (adj–art–noun)','Second predicate (art–noun–adj)','Anarthrous predicate','Not in a position (substantival or adverbial)']),
 'infs':('Infinitive structure',['Anarthrous (simple) infinitive','Articular infinitive alone','Articular infinitive after a preposition','τοῦ + infinitive','ὥστε + infinitive','πρίν / πρὶν ἤ + infinitive','ὡς + infinitive']),
 'agency':('Type of agency',['Ultimate agent','Intermediate agent','Impersonal means']),
 'condsem':('Semantic category',['Cause–effect','Evidence–inference','Equivalence']),
}
errs=[]
def resolve(spec,where):
    sec,name=spec.split(':',1)
    names=[n for s,n in cats if s==sec]
    if name in names: return [sec,name]
    hits=[n for n in names if name.lower() in n.lower()]
    if len(hits)==1: return [sec,hits[0]]
    errs.append(f'{where}: use {spec} -> {hits or "no match"}'); return [sec,name]
def tok(text): return text.split()
def find(verse_text,word,occ,where):
    t=tok(verse_text); w=[norm(x) for x in word.split()]; tn=[norm(x) for x in t]; n=0
    for i in range(len(tn)-len(w)+1):
        if tn[i:i+len(w)]==w:
            n+=1
            if n==occ: return [i,i+len(w)-1]
    errs.append(f'{where}: "{word}"#{occ} not found in: {verse_text}'); return None
def parse_target(s,cur_v,verses,where):
    s=s.strip(); m=re.match(r'^(\d+:\d+)\s+(.*)$',s)
    v,w=(m.group(1),m.group(2)) if m else (cur_v,s)
    occ=1
    if '#' in w: w,o=w.rsplit('#',1); occ=int(o)
    if v not in verses: errs.append(f'{where}: verse {v} missing'); return None
    r=find(verses[v],w.strip(),occ,where)
    return {'v':v,'w':w.strip(),'i':r} if r else None
lessons=[]
for f in sorted(glob.glob(ROOT+'/source/lessons/L*.txt')):
    L=None;P=None
    for ln in open(f,encoding='utf-8'):
        ln=unicodedata.normalize('NFC',ln.rstrip('\n'))
        if not ln.strip() or ln.startswith('//'): continue
        if ln.startswith('@lesson'):
            a=[x.strip() for x in ln[7:].split('|')]
            L={'n':int(a[0]),'title':a[1],'secs':a[2].split() if len(a)>2 else [],'ps':[]}; lessons.append(L); continue
        if ln.startswith('@passage'):
            a=[x.strip() for x in ln[8:].split('|')]
            P={'ref':a[0],'kind':a[1] if len(a)>1 else '','bg':a[2] if len(a)>2 else '','vs':[],'qs':[]}; L['ps'].append(P); continue
        if ln.startswith('v '):
            v,t=ln[2:].split('|',1); P['vs'].append([v.strip(),t.strip()]); continue
        if ln.startswith('q '):
            fs=[x.strip() for x in ln[2:].split(' | ')]
            num=fs[0]; where=f'L{L["n"]} q{num}'
            verses=dict(P['vs'])
            tgt=parse_target(fs[1],P['vs'][0][0],verses,where)
            q={'n':num,'t':tgt,'parts':[],'note':'','hint':''}
            for fld in fs[2:]:
                k,_,val=fld.partition(' ')
                if k in SETS:
                    alts=val.split('/')
                    for a_ in alts:
                        if a_ not in SETS[k]: errs.append(f'{where}: bad {k} {a_}')
                    q['parts'].append({'k':k,'a':alts})
                elif k=='use':
                    q['parts'].append({'k':'use','a':[resolve(x if ':' in x else val.split(':')[0]+':'+x,where) for x in val.split('/')]})
                elif k=='two':
                    sec,names=val.split(':',1)
                    q['parts'].append({'k':'two','a':[resolve(sec+':'+x,where) for x in names.split('/')]})
                elif k=='rel':
                    alts=[]
                    for a_ in val.split('/'):
                        if a_.strip()=='none': alts.append('none')
                        else:
                            r=parse_target(a_,tgt['v'] if tgt else P['vs'][0][0],verses,where)
                            if r: alts.append(r)
                    q['parts'].append({'k':'rel','a':alts})
                elif k=='pick':
                    nm,_,ans=val.partition(':'); nm=nm.strip(); lab,opts=PICK[nm]
                    alts=[a_.strip() for a_ in ans.split('/')]
                    idx=[]
                    for a_ in alts:
                        hits=[i for i,o in enumerate(opts) if o==a_] or [i for i,o in enumerate(opts) if a_.lower() in o.lower()]
                        if len(hits)!=1: errs.append(f'{where}: pick {nm} {a_} -> {hits}')
                        else: idx.append(hits[0])
                    q['parts'].append({'k':'mc','q':lab,'o':opts,'a':idx})
                elif k=='mc':
                    qq,_,opts=val.partition('::')
                    os_=[o.strip() for o in opts.split(';;')]
                    q['parts'].append({'k':'mc','q':qq.strip(),'o':[o.lstrip('*').strip() for o in os_],'a':[i for i,o in enumerate(os_) if o.startswith('*')]})
                    if not q['parts'][-1]['a']: errs.append(f'{where}: mc has no correct option')
                elif k=='pts':
                    q['pts']=[int(x) for x in val.split()]
                elif k in('note','hint'):
                    q[k]=val
                else: errs.append(f'{where}: unknown field {k}')
            if 'pts' not in q or len(q['pts'])!=len(q['parts']):
                errs.append(f'{where}: pts {q.get("pts")} vs {len(q["parts"])} parts')
                q['pts']=[1]*len(q['parts'])
            P['qs'].append(q); continue
        errs.append(f'unparsed line in {f}: {ln[:60]}')
os.makedirs(ROOT+'/data/wb',exist_ok=True)
for L in lessons:
    open(ROOT+f'/data/wb/L{L["n"]:02d}.js','w').write('WB.push('+json.dumps(L,ensure_ascii=False)+');\n')
print('lessons',len(lessons),'passages',sum(len(L['ps']) for L in lessons),'questions',sum(len(P['qs']) for L in lessons for P in L['ps']),'points',sum(sum(q['pts']) for L in lessons for P in L['ps'] for q in P['qs']))
print('\n'.join(errs) or 'no errors')

"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
OUT=os.environ.get('OUT') or H+'/out'
W=json.load(open(H+'/voice/words.json'))
START=dict(v01=.5,v02=5.9,v03=9.9,v04=16.0,v05=22.0,v06=26.8,v07=34.5,v08=38.6,v08b=42.35,v08c=44.4,v09=48.1,v10=54.3)
N=dict(v03=1,v04=2,v05=3,v06=4)
SUB=dict(
v01=["Versez de l'huile dans l'eau :|elle flotte.","Or votre sang,|c'est surtout de l'eau !"],
v02=["Alors, comment la graisse|voyage-t-elle ? En bateau !"],
v03=["Arachides, avocat, huile de palme :","l'intestin charge la graisse|sur de gros bateaux."],
v04=["Première escale :|le cœur et les muscles.","Pour le cœur,|c'est le carburant préféré !"],
v05=["Le reste est mis en réserve,|sous la peau et dans le ventre."],
v06=["Le foie lance aussi ses bateaux,|chargés de cholestérol.","Nos cellules en ont besoin."],
v07=["Mais s'ils sont trop nombreux,|ils s'échouent dans la paroi|des artères."],
v08=["Le dépôt grossit pendant|des années, sans douleur."],
v08b=["Un jour, tout se bouche !"],
v08c=["C'est l'infarctus,|ou bien l'AVC !"],
v09=["Dans une étude camerounaise,|1 adulte sur 4 avait|trop de cholestérol.","Presque aucun ne le savait !"],
v10=["Une prise de sang suffit.|Adultes, faites doser votre cholestérol,|au moins tous les 5 ans !"])
n=lambda s:len(re.sub(r'\W','',s))
def at(i,frac):   # instant où la fraction de caractères est atteinte, d'après les mots
    w=W[i];tot=sum(n(x[0]) for x in w);c=0
    for x in w:
        if (c+.5)/tot>=frac: return x[1]
        c+=n(x[0])
    return w[-1][2]
voice=[];subs=[]
for i,t in START.items():
    d=sf.info(f'{OUT}/voice/{i}.wav').duration;voice.append(dict(id=i,t=t,dur=round(d,3)))
    parts=SUB[i];say=L[i]['text'];tot=0;cs=[]
    # part de texte parlé avant chaque morceau
    lens=[n(p.replace('1 a','un a').replace('sur 4','sur quatre').replace('5 ans','cinq ans')) for p in parts];S=sum(lens);c=0
    for k,p in enumerate(parts):
        cs.append(t+(at(i,c/S) if k else 0));c+=lens[k]
    for k,p in enumerate(parts):
        subs.append(dict(t0=round(cs[k]-(.05 if k==0 else 0),2),t1=round(cs[k+1] if k+1<len(parts) else t+d+.7,2),text=p,n=N.get(i)))
for a,b in zip(subs,subs[1:]): a['t1']=min(a['t1'],round(b['t0']-.04,2))
words={i:[[x[0],round(START[i]+x[1],2)] for x in W[i]] for i in START}
json.dump(dict(voice=voice,subs=subs,words=words),open(H+'/timeline.json','w'),ensure_ascii=False,indent=1)
f=lambda t:f"{int(t//3600):02}:{int(t//60)%60:02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
open(H+'/subtitles_fr.srt','w').write('\n'.join(f"{k+1}\n{f(s['t0'])} --> {f(s['t1'])}\n{s['text'].replace('|',chr(10))}\n" for k,s in enumerate(subs)))
for s in subs: print(s['t0'],s['t1'],round(s['t1']-s['t0'],2),s['text'])
for i in words: print(i,words[i])

"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('OUT') or H+'/out'
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
W=json.load(open(H+'/voice/words.json'))
PAUSE=dict(v01=.5,v02=1.15,v03=1.57,v04=.85,v05=.85,v06=.9,v07=.75,v08=1.9,v09=.9,v10=1.6,v11=1.0,v11b=.5,v12=1.5,v13=1.0)   # silence avant chaque réplique ; l'image et la musique suivent
START={};t=0
for i,p in PAUSE.items(): START[i]=round(t+p,2);t=START[i]+sf.info(f'{OUT}/voice/{i}.wav').duration
N=dict(v03=1.57,v04=2,v05=3,v06=4,v07=5)
SUB=dict(
v01=["Au fond de votre œil,|le monde est à l'envers !"],
v02=["Entrons, avec la lumière !"],
v03=["La cornée, c'est la vitre.|Elle concentre la lumière !"],
v04=["L'iris, c'est le rideau : il règle|la lumière qui entre."],
v05=["Le cristallin fait|la mise au point !"],
v06=["La rétine capte l'image, à l'envers,|et la change en signaux."],
v07=["Le nerf optique les porte|au cerveau.","Et là, vous voyez|à l'endroit !"],
v08=["À l'avant de l'œil,|un liquide coule sans cesse."],
v09=["S'il s'évacue mal, la pression monte,|et peut abîmer le nerf."],
v10=["Souvent sans douleur,|la vue s'efface par les bords."],
v11=["C'est le glaucome !"],
v11b=["Ce qui est perdu ne revient pas."],
v12=["Dans une étude au Ghana,","97 malades sur 100|ne le savaient pas !"],
v13=["Vu à temps, il se freine.","Dès 40 ans,|faites examiner vos yeux !"])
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
    lens=[n(p.replace('97','quatre-vingt-dix-sept').replace('100','cent').replace('40','quarante')) for p in parts];S=sum(lens);c=0
    for k,p in enumerate(parts):
        cs.append(t+(at(i,c/S) if k else 0));c+=lens[k]
    for k,p in enumerate(parts):
        subs.append(dict(t0=round(cs[k]-(.05 if k==0 else 0),2),t1=round(cs[k+1] if k+1<len(parts) else t+d+.7,2),text=p,n=N.get(i)))
for a,b in zip(subs,subs[1:]): a['t1']=min(a['t1'],round(b['t0']-.04,2))
words={i:[[x[0],round(START[i]+x[1],2)] for x in W[i]] for i in START}
json.dump(dict(voice=voice,subs=subs,words=words),open(H+'/timeline.json','w'),ensure_ascii=False,indent=1)
f=lambda t:f"{int(t//3600):02}:{int(t//60)%60:02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
open(H+'/subtitles_fr.srt','w').write('\n'.join(f"{k+1}\n{f(s['t0'])} --> {f(s['t1'])}\n{s['text'].replace('|',chr(10))}\n" for k,s in enumerate(subs)))
print('fin de la voix :',round(t+d,2))
for s in subs: print(s['t0'],s['t1'],round(s['t1']-s['t0'],2),s['text'])
for i in words: print(i,words[i])

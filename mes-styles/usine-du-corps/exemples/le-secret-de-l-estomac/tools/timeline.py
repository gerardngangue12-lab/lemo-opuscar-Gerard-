"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('OUT') or H+'/out'
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
W=json.load(open(H+'/voice/words.json'))
PAUSE=dict(v01=.55,v02=.55,v03=0.85,v04=.75,v05=0.60,v06=0.65,v07=1.42,v08=0.90,v09=1.50,v10=0.82,v11=.55,v12=1.60,v13=1.63,v14=0.82,v15=1.67)   # silence avant chaque réplique ; l'image et la musique suivent
START={};t=0
for i,p in PAUSE.items(): START[i]=round(t+p,2);t=START[i]+sf.info(f'{OUT}/voice/{i}.wav').duration
N=dict(v03=1,v04=2,v05=3,v06=3,v07=4,v08=4,v09=5)
SUB=dict(
v01=["Votre estomac|digère la viande !"],
v02=["Alors pourquoi|ne se digère-t-il pas lui-même ?"],
v03=["Suivons une bouchée !","Les dents broient,|la salive mouille."],
v04=["Une vague de muscles|la pousse vers le bas."],
v05=["Dans l'estomac, un bain d'acide|la brasse des heures."],
v06=["Et voici le secret :","une couche de mucus|protège la paroi !"],
v07=["Puis l'intestin. Bile et pancréas|découpent tout, très fin."],
v08=["Sa paroi est plissée|comme un pagne.","Dépliée :|trente mètres carrés !"],
v09=["Le sang emporte l'énergie.","Le côlon récupère l'eau."],
v10=["Mais parfois, la couche est percée."],
v11=["Une bactérie,|ou des anti-inflammatoires|pris sans avis."],
v12=["L'acide attaque la chair.|C'est l'ulcère."],
v13=["Au Cameroun, plus d'une personne|testée sur deux a cette bactérie."],
v14=["Une douleur qui revient ?|Des selles noires ?","N'attendez pas !"],
v15=["Un ulcère, ça se soigne.|Consultez !"])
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

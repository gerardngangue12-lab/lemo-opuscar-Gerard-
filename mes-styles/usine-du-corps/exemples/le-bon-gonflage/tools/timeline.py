"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('OUT') or H+'/out'
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
W=json.load(open(H+'/voice/words.json'))
PAUSE=dict(v01=.45,v02=0.50,v03=0.80,v04=.4,v05=0.85,v06=0.80,v07=.9,v08=1.50,v09=0.80,v10=1.05,v11=2.20,v12=1.20,v13=.55,v14=1.45,v15=1.55)   # silence avant chaque réplique ; l'image et la musique suivent
START={};t=0
for i,p in PAUSE.items(): START[i]=round(t+p,2);t=START[i]+sf.info(f'{OUT}/voice/{i}.wav').duration
N=dict(v03=1,v04=1,v05=2,v06=3,v07=3)
SUB=dict(
v01=["Un pneu trop gonflé ?","À l'œil, vous ne voyez rien !"],
v02=["Il faut mesurer.|Vos artères, c'est pareil !"],
v03=["Votre cœur bat|cent mille fois par jour."],
v04=["À chaque coup, il pousse.","Cette poussée,|c'est la tension !"],
v05=["Sans elle,|rien n'arrive au cerveau."],
v06=["Deux chiffres :|le cœur pousse,|puis il se relâche."],
v07=["À partir de 14/9,|c'est trop."],
v08=["Vous ne sentez rien.|Mais vos artères durcissent."],
v09=["Cerveau, cœur, yeux, reins :|tout s'abîme."],
v10=["Un jour, une artère se bouche.|Ou elle éclate."],
v11=["C'est l'AVC,|l'attaque au cerveau."],
v12=["En ville, au Cameroun,|presque un adulte sur trois|est touché."],
v13=["Et la plupart|ne le savaient pas !"],
v14=["Moins de sel, de la marche,|un suivi : ça se contrôle !"],
v15=["C'est rapide et sans douleur.","Faites mesurer votre tension !"])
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

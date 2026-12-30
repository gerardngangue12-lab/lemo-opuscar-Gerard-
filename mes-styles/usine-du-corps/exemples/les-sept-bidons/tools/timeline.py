"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('OUT') or H+'/out'
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
W=json.load(open(H+'/voice/words.json'))
PAUSE=dict(v01=.5,v02=.55,v03=.4,v04=.85,v05=2.15,v06=.9,v07=.8,v08=1.35,v09=.4,v10=.75,v11=1.1,v12=.7,v13=1.9,v14=.85,v15=.6)   # silence avant chaque réplique ; l'image et la musique suivent
START={};t=0
for i,p in PAUSE.items(): START[i]=round(t+p,2);t=START[i]+sf.info(f'{OUT}/voice/{i}.wav').duration
N=dict(v04=1,v05=2,v06=3,v07=4)
SUB=dict(
v01=["Chaque jour, vos deux reins filtrent|sept bidons de liquide !"],
v02=["Il n'en sort qu'une bouteille."],
v03=["Où passe le reste ? Allons voir !"],
v04=["Dans votre dos, deux reins.","Dans chacun,|un million de tamis !"],
v05=["L'eau et les déchets traversent.|Les protéines restent !"],
v06=["Puis le corps récupère|presque toute l'eau."],
v07=["Le reste, c'est l'urine."],
v08=["Mais l'hypertension et le diabète|abîment les tamis."],
v09=["Certains antidouleurs aussi,|pris longtemps sans avis."],
v10=["Un tamis percé|laisse fuir les protéines."],
v11=["Sept bidons, puis cinq, puis trois.","Souvent, vous ne sentez rien !"],
v12=["À un seul bidon,|les reins ne suffisent plus."],
v13=["La maladie rénale touche|environ un adulte sur dix,","au Cameroun."],
v14=["Deux examens la trouvent :|les urines et le sang !"],
v15=["Tension ou diabète ?|Faites contrôler vos reins !"])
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

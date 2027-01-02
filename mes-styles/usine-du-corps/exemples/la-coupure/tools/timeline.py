"""Place les voix, découpe les sous-titres sur les mots réellement prononcés -> timeline.json + subtitles_fr.srt"""
import json,os,re
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('OUT') or H+'/out'
import soundfile as sf
L={l['id']:l for l in json.load(open(H+'/voice/lines.json'))}
W=json.load(open(H+'/voice/words.json'))
PAUSE=dict(v01=.85,v02=.5,v03=1.45,v04=1.15,v05=.6,v06=1.5,v07=.9,v08=1.05,v09=.85,v10=1.35,v11=1.25,v12=1.25,v13=.9,v14=1.6,v15=2.0)   # silence avant chaque réplique ; l'image et la musique suivent
START={};t=0
for i,p in PAUSE.items(): START[i]=round(t+p,2);t=START[i]+sf.info(f'{OUT}/voice/{i}.wav').duration
N=dict(v06=1,v07=2,v08=3)
SUB=dict(
v01=["Coupure de courant !","On attend, et ça revient."],
v02=["Mais si ça coupe|dans le cerveau,","n'attendez jamais !"],
v03=["Une artère se bouche,|ou elle éclate :","c'est l'AVC."],
v04=["Chaque minute,|près de deux millions|de cellules s'éteignent."],
v05=["Et elles ne se rallument pas."],
v06=["Trois gestes !","Souriez :|la bouche penche ?"],
v07=["Levez les deux bras :|un bras tombe ?"],
v08=["Parlez :|les mots se mélangent ?"],
v09=["Un seul signe suffit.|C'est une urgence !"],
v10=["Notez l'heure.","Et partez vers un hôpital|avec scanner !"],
v11=["Rien à boire, rien à manger,|aucun remède."],
v12=["Une étude à Douala :","trois patients sur quatre arrivent|plus de quatre heures après !"],
v13=["Plus on arrive tôt,|plus on sauve de cerveau !"],
v14=["Les signes disparaissent ?|Partez quand même !"],
v15=["L'AVC n'attend pas le matin.|Partez !"])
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

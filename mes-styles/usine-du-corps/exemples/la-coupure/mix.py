"""La coupure : musique originale, makossa à 120 (basse devant, guitare en contretemps, charleston), et bruitages -> out/mix.wav
Une horloge bat la seconde sous tout le film et donne le tempo. Elle ne s'arrête qu'une fois : quand l'artère se bouche. Tout se cale sur timeline.json."""
from son import *
import re,unicodedata as U
Vt={v['id']:v['t'] for v in TL['voice']};Vf={v['id']:v['t']+v['dur'] for v in TL['voice']};W=TL['words']
nu=lambda w:U.normalize('NFD',w.lower().replace('œ','oe')).encode('ascii','ignore').decode()
mot=lambda i,r:next(w[1] for w in W[i] if re.search(r,nu(w[0])))
# les mêmes instants que film.js
coupe=Vt['v01']-.22;rev=mot('v01','revien')-.1;bougie=coupe+.55;recul=Vf['v01']+.05;jam=Vt['v02']+.28;bloc=Vt['v03']-.75;bou=mot('v03','bouch')-.15;ecl=mot('v03','eclat')-.15;avc=mot('v03','avc|^a$|^c$|^c.?est')-.05
mill=Vt['v04']-.1;m0=Vt['v04']+.1;m1=Vt['v05']+.3;ges=Vf['v05']+.75;sou=Vt['v06']-.35;pen=mot('v06','bouche')-.05;lev=Vt['v07']-.38;tom=mot('v07','tomb')-.35;par=Vt['v08']-.36;mel=mot('v08','mel')-.25;seul=Vt['v09']-.15;urg=seul+.85
heS=Vt['v10']-.75;note=mot('v10','heure')+.12;rou=mot('v10','part')+.1;sca=rou+.3;itd=[mot('v11',r)-.1 for r in('boire','mang','aucun')];itd[2]-=.15;hor=Vt['v12']-.45;tou=Vt['v12']+.2;deu=Vt['v13']-.4;tot=Vt['v13']-.2;tard=tot+.75;pas=Vt['v14']-1.35;ral=Vt['v14']+.5;mem=mot('v14','part')-.25;hop=Vt['v15']-.4;rap=Vt['v15']+.1
s=.125;BAR=16*s;T0=0
CH={'A':['A1','E2','A2','C#4','E4','A4'],'D':['D2','A2','D3','D4','F#4','A4'],'E':['E2','B2','E3','B3','E4','G#4'],'Am':['A1','E2','A2','C4','E4','A4'],'F':['F1','C2','F2','C4','F4','A4']}
def horloge(a,b,g=.12):
    k=int(np.ceil(a/.5-1e-6))
    while k*.5<b-1e-6:A(X.click(1.15 if k%2 else .8,.8),k*.5,g*(1 if k%2==0 else .6),.25 if k%2 else -.25);k+=1
LIGNE=[(0,0,.9),(3,0,.6),(6,1,.8),(8,2,.75),(10,1,.6),(11,2,.7),(14,1,.65)]         # la basse chante, c'est elle le makossa
def groove(a,b,prog,lev=1,parts=''):
    bar=int(np.floor(a/BAR));t=bar*BAR
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]];ok=lambda k:a-1e-6<=t+k*s<b-1e-6
        if 'b' in parts:
            for k,n,v in LIGNE:ok(k) and E(t+k*s,'electric_bass',c[n],.2,v*lev)
        for k in range(16):
            if not ok(k):continue
            x=t+k*s
            if 'k' in parts and k%4==0:E(x,'bass_drum',None,None,(.5 if k%8==0 else .4)*lev)
            if 'c' in parts and k in(4,12):E(x,'claps',None,None,.3*lev,-.15)
            if 'h' in parts:E(x,'shaker','down' if k%4==2 else 'up',None,(.26 if k%4==2 else .1)*lev,.4)
            if 'g' in parts and k in(2,5,7,10,13,15):[E(x,'electric_guitar',c[q],.09,(.44 if k in(2,10) else .34)*lev,.35) for q in((3,4) if k%2==0 else (4,5))]
            if 'l' in parts and k in(0,3,6,10,12):E(x,'log_drum',None,None,.2*lev,-.35)
            if 't' in parts and k in(7,11,14,15):E(x,'conga',{7:'muted',11:'quinto',14:'conga',15:'quinto'}[k],None,.28*lev,.15)
        t+=BAR;bar+=1
TH=[(0,'E5'),(3,'A5'),(4,'C#6'),(6,'B5'),(8,'A5'),(11,'F#5'),(12,'E5')];RP=[(0,'C#5'),(2,'E5'),(4,'F#5'),(6,'A5'),(10,'G#5'),(12,'A5')];SO=[(0,'E5'),(3,'C5'),(6,'B4'),(10,'A4')]
grille=lambda t,n=4:np.ceil(t/(n*s)-1e-6)*n*s
def tune(t,v=.34,inst='tenor_sax_stac',tr=TH,d=.2):
    t=grille(t)
    for k,p in tr:E(t+k*s,inst,p,d,v,-.12)
P=['A','D','A','E'];M=['Am','F']
# le quartier vit, puis plus rien ; une bougie ; ça repart
groove(0,coupe,P,1,'bghkc');horloge(.5,bloc-.02,.09)
groove(rev,bloc-.02,P,1,'bghk');tune(recul+.1,.36,'tenor_sax_stac',RP)
# l'artère se bouche : tout s'arrête, même l'horloge
E(bloc+.02,'gran_cassa',None,None,.5);E(avc+.05,'contrabass','A1',1.5,.45);E(avc+.05,'gran_cassa',None,None,.4)
E(Vt['v03'],'contrabass','E2',1.9,.28)
horloge(Vt['v03']-.05,Vf['v05']+.1,.16);groove(mill,Vf['v05'],M,.8,'bl')
for k in range(14):E(m0+(m1-m0)*k/13,'vibraphone',['A5','G#5','G5','F#5','F5','E5','D#5','D5','C#5','C5','B4','A#4','A4','G#4'][k],.3,.24-.006*k,.3)
# trois gestes : un instrument de plus à chaque fois, et chacun déraille au signe
horloge(ges,59,.085)
groove(ges+.1,lev,P,.9,'bhl');groove(lev,par,P,.95,'bhlg');groove(par,seul,P,.95,'bhlgk')
E(pen+.3,'trombone_stac','G#3',.3,.4,-.2);E(pen+.3,'trombone_stac','D3',.3,.4,-.2)
for i,p in enumerate(('E4','D4','C4','A#3')):E(tom+.1+i*.1,'trombone_stac',p,.14,.34,-.2)
for i,p in enumerate(('A5','D#5','G5','C#5','F5')):E(mel+.05+i*.09,'xylophone',p,.1,.26,.3)
for i,p in enumerate(('A2','C3','E3')):E(seul+.15+i*.2,'trombone_stac',p,.3,.5,0)
groove(seul+.6,heS,M,.9,'bk')
# l'heure, puis la route : le makossa roule
E(note,'hand_chimes','A5',.8,.3);groove(rou,hor,P,1,'bghkct');tune(sca+.5,.34)
for i,g in enumerate(itd):E(g+.16,'trombone_stac',('E3','D3','C3')[i],.25,.42,-.3+.3*i)
# les horloges, sans harmonie majeure
horloge(hor,deu,.2);groove(hor+.2,deu,M,.8,'bl');tune(tou+.6,.28,'clarinet_stac',SO,.3)
groove(deu,pas,P,.9,'bhg');E(tard+.15,'contrabass','A1',1.2,.36)
for i,p in enumerate(('A4','C#5','E5','A5')):E(tot+.15+i*.07,'vibraphone',p,.6,.3,.2)
for i in range(12):E(ral+i*.035,'vibraphone',['A4','B4','C#5','E5','F#5','A5'][i%6],.3,.1,.3)
for i,p in enumerate(('E3','A3')):E(mem+.1+i*.12,'trombone_stac',p,.25,.45,0)
groove(mem+.25,hop,M,.9,'bk')
fin=58.5;groove(hop,fin-.02,P,1,'bghkct');tune(hop+.6,.34,'tenor_sax_stac',RP);tune(Vf['v15']+.05,.4)
for p in('A1','E2'):E(fin,'electric_bass',p,1.3,.8)
for p in('C#4','E4','A4','C#5'):E(fin,'electric_guitar',p,1.4,.42,.2)
E(fin,'bass_drum',None,None,.55);E(fin,'claps',None,None,.4);E(fin,'tenor_sax_stac','A5',.3,.4)
# --- bruitages
def moteur(a,b,g):
    n=int((b-a)*SR);u=np.arange(n)/SR;f=np.interp(u,[0,.5,1,b-a],[46,72,62,64]);ph=np.cumsum(f)/SR;x=np.sin(2*np.pi*ph)+.5*np.sin(4*np.pi*ph+.6)+.3*lp(rng.standard_normal(n),700)*6*.3;x*=np.interp(u,[0,.3,(b-a)-.35,b-a],[0,1,1,0]);A(x/np.abs(x).max(),a,g)
n=int(coupe*SR);u=np.arange(n)/SR;A(np.sin(2*np.pi*50*u)+.5*np.sin(2*np.pi*100*u)+.2*np.sin(2*np.pi*300*u),0,.018)           # le transformateur bourdonne
A(X.clack(.6),coupe-.02,.34);A(tone(190,45,.5,.18),coupe-.02,.26);A(X.thump(1,58),coupe-.02,.3)
A(bp(rng.standard_normal(int(.22*SR)),2500,7000)*np.exp(-np.arange(int(.22*SR))/SR/.06),bougie,.07)
A(X.clack(1.2),rev,.24);[A(X.click(1.2+.05*k,.8),rev+.03*k,.1,-.4+.08*k) for k in range(10)];A(tone(60,120,.35,.3),rev,.14)
A(X.whoosh(.9),recul-.05,.3);A(X.thump(1,80),jam+.16,.26);A(X.whoosh(.35),bloc-.25,.24)
A(X.thump(1,60),bloc+.1,.5);A(tone(210,55,.45,.2),bloc+.08,.24)
for k in range(9):A(X.click(1.4-.06*k,.7),bloc+.2+k*.045,.1,.3)
A(X.pop(),bou+.05,.16,-.3);A(X.pop(),ecl+.05,.16,.3);A(X.thump(1,64),avc+.06,.3)
for k in range(14):A(X.click(1.5-.05*k,.7),m0+(m1-m0)*k/13,.13,.35);A(tone(420-14*k,200,.1,.05),m0+(m1-m0)*k/13,.06,.35)
A(X.whoosh(.7),ges-.05,.26)
for t in(sou,lev,par):A(X.thump(1,90),t+.17,.2,-.3)
A(X.clack(.8),pen+.38,.18);A(X.whoosh(.4),lev-.1,.14);A(X.whoosh(.45),tom,.2,-.4);A(X.thump(1,70),tom+.5,.3,-.4);A(X.pop(),par+.1,.18,.4)
for i in range(3):A(X.clack(.9),seul+.05+i*.22,.2,-.3+.3*i)
A(X.thump(1,58),urg+.12,.34);A(X.whoosh(.6),heS-.24,.26);A(X.clack(1.3),note,.24);A(X.whoosh(.6),rou-.32,.26)
moteur(rou-.15,hor+.15,.07);A(tone(440,436,.16,.3)+.7*tone(554,550,.16,.3),rou+.42,.05,.2)
A(X.thump(1,78),sca+.16,.24)
for i,g in enumerate(itd):A(X.thump(1,88),g+.05,.2,-.4+.4*i);A(X.clack(.8),g+.2,.18,-.4+.4*i)
A(X.whoosh(.6),hor-.24,.26)
for k in range(26):A(X.click(1.7,.5),tou+2.1*(k/26)**1.3,.08,-.3+.6*(k%2))
A(X.whoosh(.6),deu-.24,.24);A(X.thump(1,80),tot+.16,.2);A(X.thump(1,64),tard+.16,.28);A(X.whoosh(.6),pas-.24,.24)
for k in range(13):A(X.click(1.2+.05*k,.8),ral+.035*k,.05,.3)
A(X.thump(1,70),mem+.16,.3);A(X.whoosh(.6),hop-.24,.28);moteur(hop+.05,59.2,.05)
for i in range(3):A(X.pop(),rap+.05+i*.2,.14,-.3+.3*i)
nuit([(0,.5),(coupe,.5),(coupe+.2,1.5),(rev,1.3),(recul,.3),(bloc,0),(Vt['v10'],0),(rou,.35),(hor,0),(hop,.5),(59.3,.9),(60,0)])
def cle(i,*ms):return [(w[1]-.12,w[1]+.62) for w in W[i] if any(m in nu(w[0]) for m in ms)]
finir(silences=((coupe,rev),(bloc+.1,Vt['v03']-.05),(Vf['v05']+.12,ges)),arret=(bloc+.5,Vt['v03']-.05),mots=[(Vt[i]-.12,Vt[i]+.3) for i in Vt]+cle('v01','coupure','revient')+cle('v02','coupe','cerveau','jamais')+cle('v03','bouche','eclate','avc')+cle('v04','millions','cellules')+cle('v05','rallum')+cle('v06','souriez','bouche','penche')+cle('v07','bras','tombe')+cle('v08','parlez','melang')+cle('v09','urgence')+cle('v10','heure','hopital','scanner')+cle('v11','boire','manger','remede')+cle('v12','trois','quatre')+cle('v13','tot','sauve')+[(Vt['v14']-.12,Vt['v14']+1.0)]+cle('v14','partez')+cle('v15','avc','matin','partez'))

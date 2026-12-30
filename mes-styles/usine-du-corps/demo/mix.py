"""Le voyage des graisses : musique originale à quatre temps, 100 à la noire, balancement de pirogue (makossa lent), et bruitages -> out/mix.wav"""
from son import *
Q=.6;s=Q/4
CH={'G':['G1','D2','G4','B4','D5','G5'],'C':['C2','G2','G4','C5','E5','G5'],'D':['D2','A2','F#4','A4','D5','F#5'],'Em':['E2','B2','G4','B4','E5','G5'],'Am':['A1','E2','A4','C5','E5','A5'],'B':['B1','F#2','F#4','B4','D#5','F#5']}
def groove(a,b,prog,lev=1,parts=''):
    t=a;bar=0
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(16):
            x=t+k*s+(.012 if k%2 else 0)
            if x>=b-1e-6:break
            if 'b' in parts and k in(0,3,6,10,12,14):E(x,'contrabass_pizz',c[{0:0,3:0,6:1,10:1,12:0,14:1}[k]],.35,(.8 if k in(0,10) else .58)*lev)
            if 'm' in parts and k in(2,3,6,7,10,11,14):E(x,'marimba',c[{2:3,3:4,6:5,7:4,10:3,11:4,14:2}[k]],.3,(.52 if k%4==2 else .4)*lev,-.25)
            if 'z' in parts and k in(0,4,5,8,12,13):E(x,'mbira',c[{0:5,4:4,5:3,8:5,12:4,13:2}[k]],.4,.5*lev,.3)
            if 's' in parts and k%2==0:E(x,'shaker','down' if k%4==0 else 'up',None,(.2 if k%4==0 else .3)*lev,.4)
            if 'k' in parts and k in(0,4,8,12):E(x,'bass_drum',None,None,.42*lev)
            if 'c' in parts and k in(3,6,7,11,14,15):E(x,'conga',{3:'conga',6:'quinto',7:'muted',11:'conga',14:'quinto',15:'quinto'}[k],None,.36*lev,.2)
            if 'l' in parts and k in(0,3,6,10,12):E(x,'log_drum','hi' if k in(3,6) else 'lo',None,.34*lev,-.4)
        t+=16*s;bar+=1
def tune(t,deg,v=.45,inst='clarinet_stac',pan=.12):
    for k,p in deg:E(t+k*s,inst,p,.3,v,pan)
# 0-5,4 : l'énigme. Un vibraphone goutte à goutte, une contrebasse qui hésite
for t,p in((.05,'G2'),(1.25,'D2'),(2.45,'E2'),(3.65,'D2')):E(t,'contrabass_pizz',p,.8,.66)
for k,(t,p) in enumerate(((.05,'D5'),(.95,'G5'),(1.35,'B5'),(1.85,'A5'),(2.55,'E5'),(3.3,'B4'),(3.65,'F#5'))):E(t,'vibraphone',p,1.3,.34,(-1)**k*.25)
for k in range(8):E(4.42+k*.125,'marimba',['D4','E4','F#4','A4','B4','D5','E5','F#5'][k],.3,.3+.04*k,-.2)
# 5,45-33 : le fleuve
P=['G','C','G','D'];T=5.45
groove(T,T+4.8,P,1,'bms');groove(T+4.8,T+9.6,P,1,'bmsz');groove(T+9.6,T+16.8,['G','C','D'],1,'bmszlk');groove(T+16.8,T+21.6,['Em','C'],.9,'bmsz');groove(T+21.6,T+28.8,['G','C','D'],1,'bmszlc')
tune(T+1.2,[(0,'B5'),(2,'D6'),(3,'B5'),(6,'G5'),(8,'A5'),(11,'B5')]);tune(15.05+.6,[(0,'D5'),(2,'G5'),(3,'B5'),(6,'D6')],.42);tune(20.9,[(0,'B5'),(3,'A5'),(4,'G5'),(7,'D5')],.42);tune(26.0,[(0,'G5'),(2,'B5'),(4,'D6'),(7,'E6')],.42);tune(32.0,[(0,'D6'),(2,'B5'),(4,'G5'),(6,'E5'),(8,'D5')],.45)
E(7.72,'glockenspiel','G6',1.4,.5,.1);E(7.87,'glockenspiel','D7',1.4,.45,.1)
# 34,25-43,75 : le même balancement, mineur ; il se vide à mesure que l'artère se ferme
for i,(c,pt,l) in enumerate((('Em','bms',.85),('Am','bm',.8),('Em','bm',.72),('B','b',.7))):groove(34.25+i*2.4,min(34.25+(i+1)*2.4,43.7),[c],l,pt)
for k in range(24):E(34.25+k*.395,'contrabass' if k%6==0 else 'log_drum','E2' if k%6==0 else 'lo',1.4 if k%6==0 else None,.32,-.3)
# 44,45-47 : ce qui s'éteint ; 47,95 : silence ; puis l'étude, presque nue
E(44.45,'gran_cassa',None,None,.6);E(44.45,'contrabass','E2',2,.45);E(45.2,'gran_cassa',None,None,.5);E(45.2,'contrabass','C2',1.7,.42)
for i,c in enumerate(('Em','C')):
    t=48.4+i*2.4
    for k in(0,6,10):E(t+k*s,'contrabass_pizz',CH[c][0 if k!=6 else 1],.6,.6)
    for k in(4,7,12):E(t+k*s,'marimba',CH[c][{4:3,7:4,12:2}[k]],.4,.36,-.2)
for i in range(4):E(49.6+i*.3,'vibraphone',['G5','A5','E5','B5'][i],1.2,.38,.2)
# 53,7-60 : le rideau se lève
groove(53.75,58.55,['C','D'],.95,'bmszlkc')
for i in range(4):E(56.05+i*.25,'glockenspiel',['D6','F#6','A6','D7'][i],1,.42,.1)
for p in('G1','G2'):E(58.55,'contrabass_pizz',p,1.2,.8)
for p in('G4','B4','D5','G5'):E(58.55,'marimba',p,1.2,.5,-.2);E(58.55,'mbira',p,1.2,.42,.2)
E(58.55,'glockenspiel','G6',1.3,.45);E(58.55,'bass_drum',None,None,.55)
# --- bruitages : chaque geste visible a son bruit
A(X.whoosh(.5),.12,.2);eau(.7,2.4,.12,300,1500);A(X.clack(.6),.66,.12)
for k in range(13):A(tone(300+22*k,560+25*k,.09,.04),.95+k*.13+1.2,.12,(k%3-1)*.2)
A(X.whoosh(.5),2.42,.16);eau(2.6,3.7,.025,200,600);A(X.pop(),3.3,.1,.2);A(X.whoosh(1.2),4.3,.34);eau(5.35,6.2,.17,200,1300)
chain(6.62,0,.24);plouf(8.5,.16);motor(10.3,15,5.7/np.pi,.06,-.3)
for a in(9.95,10.5,11.15,12.2,13,13.8):A(X.whoosh(.3),a,.1,-.3);A(X.thump(1,120),a+.4,.24,-.3)
for k in range(13):A(X.thump(1,85),10.47+k*np.pi/5.7,.13,-.3);A(X.clack(.6),10.47+k*np.pi/5.7,.06,-.3)
for k in range(8):A(X.pop(),10.9+k*.55,.08,-.1)
for k in range(3):plouf(12.75+k*.55,.12,.1)
eau(6.3,33.5,.022,250,1100);A(X.whoosh(1.4),15.1,.34)
for k in range(9):A(X.click(1.1,.6),16.9+k*.62+.5,.09,-.2);A(X.pop(),16.9+k*.62+1.55,.09)
A(X.ignite(),18.1,.3);motor(18.1,21.8,5,.05)
for n in range(18,22):A(X.thump(1,62),n+.2,.3,.1);A(X.thump(1,78),n+.37,.2,.1)
for k in range(3):A(X.clack(.8),18.6+k*1.5,.1,-.1)
A(X.whoosh(1),21.4,.3)
for i in range(4):
    for j in(0,1):t=22.75+i*.28+(.32 if j==0 else 1.02);A(tone(330+45*i+90*j,480+45*i+90*j,.16,.06),t,.13,-.2);A(X.pop(),t,.07,-.2)
A(X.clack(.8),23.4,.18);A(X.clack(.8),24.1,.18);A(X.whoosh(1),25.6,.28)
for k in range(8):A(X.clack(1.3,.8),26.35+k,.14,-.2);A(X.thump(1,110),26.9+k,.12);A(X.creak(),26.65+k,.045) if k%2==0 else None;plouf(27.95+k,.14,.1) if k<5 else None
chain(29.1,0,.16);chain(30.25,.3,.16)
for k in range(15):A(X.clack(1+.04*(k%3),.7),29.3+k*.13,.08,.3)
A(X.whoosh(1.5),32.3,.36)
for i in range(14):a=35.7+i*.52;A(X.thump(1,90),a,.24,(-.3,.3)[i%2]);A(X.creak(),a-.12,.05+.004*i,(-.3,.3)[i%2]);A(X.clack(.7),a,.1,(-.3,.3)[i%2])
eau(34.2,43.7,.03,200,800);chain(38.2,-.2,.16)
for k in range(1,6):A(X.clack(1.2),38.5+k*.78,.24,-.2);A(X.click(.9),38.54+k*.78,.16,-.2)
A(X.thump(1,50),43.75,.8);A(X.crash(.5),43.74,.1);A(X.click(.6),43.76,.3)
for t,p in((44.45,.2),(45.2,0)):A(tone(420,140,.6,.2),t,.16,p);A(X.click(.6),t,.24,p);chain(t+.28,p,.15) if t<45 else A(X.thump(1,95),t+.26,.12)
A(X.whoosh(1.0),46.85,.34);A(X.thump(1,100),48.45,.24);A(X.clack(1),48.45,.2)
for i in range(4):A(X.whoosh(.2),49.55+i*.3,.12,-.3+.2*i);A(X.click(1.1),49.8+i*.3,.18,-.3+.2*i)
A(X.creak(),50.4,.16,.1);A(X.clack(1),50.55,.16);A(tone(700,1300,.13,.05),52.4,.24,.2)
for k in range(8):A(X.click(1.2+.05*k,.8),53.74+k*.075,.13)
A(X.clack(1),54.36,.26)
for i in range(4):A(tone(260+40*i,560+60*i,.3,.14),54.78+i*.2,.12,-.3+.2*i);A(X.pop(),55.1+i*.2,.08);A(X.whoosh(.18),56+i*.25,.1);A(X.clack(1),56.14+i*.25,.24,-.3+.2*i)
nuit([(0,.3),(4.5,.3),(5.4,0),(47.4,0),(48,1),(59.3,1),(60,0)])
finir(silences=((43.75,44.43),(47.05,48.35)),arret=(43.95,44.3),mots=((2.65,3.3),(45.35,46.2)))

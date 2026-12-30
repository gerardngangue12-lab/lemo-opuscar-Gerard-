"""Prise retenue -> rognée, silences internes raccourcis, débit ajusté sans changer la hauteur -> out/voice + words.json
python poser.py <dossier film> <choix.json : {id:[fichier,allure,silence_max]}> <texte.json : {id:texte}>
words.json est réécrit en entier : donner toutes les phrases du film."""
import sys,json,re,subprocess,unicodedata,difflib,numpy as np,librosa,soundfile as sf
from faster_whisper import WhisperModel
F,CH,TX=sys.argv[1],json.load(open(sys.argv[2])),json.load(open(sys.argv[3]));M=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4);W={}
def rythme(y,sr,sil,al):
    h=int(.01*sr);e=np.sqrt(np.convolve(y**2,np.ones(3*h)/(3*h),'same'))[::h];m=e<.03*np.percentile(e,95);out,i,d=[],0,0
    while i<len(m):
        j=i
        while j<len(m) and m[j]:j+=1
        if 0<i and j<len(m) and (j-i)*h>sil*sr:g=int(sil*sr/2);out.append(y[d:i*h+g]);d=j*h-g
        i=max(j,i+1)
    out.append(y[d:]);f=int(.008*sr);z=out[0]
    for x in out[1:]:k=np.linspace(0,1,f);z=np.concatenate([z[:-f],z[-f:]*(1-k)+x[:f]*k,x[f:]])
    if al!=1:z=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'rubberband=tempo={al}:formant=preserved:pitchq=quality','-f','f32le','-'],input=z.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32)
    return z
for i,(f,al,sil) in CH.items():
    y,sr=sf.read(f);y=y.astype(np.float32);_,(a,b)=librosa.effects.trim(y,top_db=38);y=y[max(0,a-int(.03*sr)):b+int(.06*sr)];y=rythme(y,sr,sil,al).copy();n=int(.01*sr);y[:n]*=np.linspace(0,1,n);y[-2*n:]*=np.linspace(1,0,2*n)
    sf.write(f'{F}/out/voice/{i}.wav',y,sr);s,_=M.transcribe(librosa.resample(y,orig_sr=sr,target_sr=16000),language='fr',word_timestamps=True,initial_prompt=TX[i],condition_on_previous_text=False)
    W[i]=[[w.word.strip(),round(w.start,2),round(w.end,2)] for x in s for w in x.words];print(i,round(len(y)/sr,2),' '.join(f'{w[0]}@{w[1]}' for w in W[i]),flush=True)
json.dump(W,open(F+'/voice/words.json','w'),ensure_ascii=False,indent=1)

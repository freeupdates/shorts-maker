# usage: voice/venv/bin/python voice.py content/<file>.json ...  -> build/<name>.wav + build/<name>.timing.json
import json,sys,re,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
R=os.path.dirname(os.path.abspath(__file__));os.makedirs(R+'/build',exist_ok=True)
k=Kokoro(R+'/voice/kokoro.onnx',R+'/voice/voices.bin')
clean=lambda s:re.sub('<[^>]+>','',s)
for f in sys.argv[1:]:
    d=json.load(open(f));n=os.path.basename(f)[:-5]
    lines=[d.get('say') or clean(d['hook'])]+[i.get('say') or clean(i['h'])+'. '+clean(i['d']) for i in d['items']]+[d.get('ctaSay') or clean(d['cta']),'Subscribe for more!' if d.get('platform')=='youtube' else 'Follow for more!']
    out=[];lens=[]
    for j,l in enumerate(lines):
        a,r=k.create(l,voice=d.get('voice','am_michael'),speed=1.12,lang='en-us')
        a=np.concatenate([np.zeros(int(.15*r)),a,np.zeros(int((.8 if j==len(lines)-1 else .3)*r))])
        if j==len(lines)-1: a=np.pad(a,(0,max(0,int(3.2*r)-len(a))))  # room for the follow animation
        lens.append(len(a)/r);out.append(a)
    a=np.concatenate(out);sf.write(f'{R}/build/{n}.wav',a/np.abs(a).max()*.89,r)
    json.dump(lens,open(f'{R}/build/{n}.timing.json','w'));print(n,round(sum(lens),1),'s')

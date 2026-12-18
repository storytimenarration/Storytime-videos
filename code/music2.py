import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
import json,sys
name=sys.argv[1]; TLJ=json.load(open(f"{name}/timeline.json")); P=json.load(open(f"{name}/music.json"))
SR=48000; END=TLJ["duration"]; N=int(END*SR)
TEN=P["tension"]; HIT=P["hit"]; RES=P["resolve"]
L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(P.get("seed",7))
def midi(m): return 440*2**((m-69)/12)
def env(n,a,r):
    e=np.ones(n); a=min(int(a*SR),n//2); r=min(int(r*SR),n//2)
    e[:a]=np.linspace(0,1,a)**2; e[n-r:]*=np.linspace(1,0,r)**2; return e
def lp(x,fc,order=2): return sosfilt(butter(order,fc,fs=SR,output='sos'),x)
def add(x,t0,gain=1.0,pan=0.0):
    i=int(t0*SR); n=min(len(x),N-i)
    if n<=0: return
    L[i:i+n]+=x[:n]*gain*np.cos((pan+1)*np.pi/4); R[i:i+n]+=x[:n]*gain*np.sin((pan+1)*np.pi/4)
def pad(notes,t0,dur,gain,bright=1400):
    n=int(dur*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for m in notes:
        f=midi(m)
        for det in (-0.12,0.0,0.12):  # detuned saws -> warm chorus
            ph=rng.random()
            x+=2*(((f*(1+det/100*6))*t+ph)%1)-1
    x=lp(x/len(notes)/3,bright)*env(n,1.2,1.4)
    lfo=1+0.15*np.sin(2*np.pi*0.25*t)
    add(x*lfo,t0,gain,-0.3); add(x*lfo[::-1],t0,gain,0.3)
def pluck(m,t0,gain,pan):
    n=int(2.2*SR); t=np.arange(n)/SR; f=midi(m)
    x=(np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)+0.1*np.sin(6*np.pi*f*t))*np.exp(-t*2.6)
    x[:200]*=np.linspace(0,1,200); add(x,t0,gain,pan)
    add(x*0.35,t0+0.33,gain,-pan)  # echo
def bass(m,t0,dur,gain):
    n=int(dur*SR); t=np.arange(n)/SR; f=midi(m)
    x=(np.sin(2*np.pi*f*t)+0.2*np.sin(4*np.pi*f*t))*env(n,0.4,0.8); add(x,t0,gain)
def thump(t0,gain):
    n=int(0.6*SR); t=np.arange(n)/SR
    f=55*np.exp(-t*6)+38; x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7); add(x,t0,gain)

# chords (D minor, wistful): Dm Bb F C
prog=[([50,53,57,62],38),([46,50,53,58],34),([45,48,53,57],41),([43,48,52,55],36)]
arps=[[62,65,69,72],[58,62,65,70],[60,65,69,72],[60,64,67,72]]
# Part A 0-43.5 : 2.67s per chord (~90bpm feel), calm
cl=P.get("chord",2.2); t=0.0; k=0
while t<TEN-0.5:
    notes,b=prog[k%4]; d=min(cl+1.2,TEN-t+1.5)
    pad(notes,t,d,0.16); bass(b,t,min(cl+0.4,d),0.22)
    if t>=2.0:  # arpeggio enters after the opening line
        for j in range(4):
            pluck(arps[k%4][(j*3)%4],t+j*cl/4,0.07,[-0.5,0.4,-0.2,0.5][j])
    t+=cl; k+=1
# Part B 43.5-57 : tension - low drone, dissonance, heartbeat, rising swell
tb=TEN; n=int((RES-tb)*SR); tt=np.arange(n)/SR
dr=(np.sin(2*np.pi*midi(38)*tt)+0.5*np.sin(2*np.pi*midi(39)*tt*1.001)+0.4*np.sin(2*np.pi*midi(45)*tt))
dr*=env(n,1.5,0.4)*(0.5+0.5*(tt/tt[-1])**1.5)
add(lp(dr,500),tb,0.22)
noise=lp(rng.standard_normal(n),900)*(tt/tt[-1])**2.5*env(n,0.1,0.3); add(noise,tb,0.05)
beat=0.0; per=1.1
while tb+beat<HIT-0.2:
    thump(tb+beat,0.45); thump(tb+beat+0.22,0.25); per=max(0.55,per*0.95); beat+=per
for i,m in enumerate([62,63,62,63,65,66]):  # creeping high motif
    if TEN+1.0+i*1.4<HIT: pluck(m,TEN+1.0+i*1.4,0.05,0.4 if i%2 else -0.4)
# hit on "light" ~55.8
for h in ([HIT]+P.get('hits2',[])):
    add(lp(rng.standard_normal(int(2.5*SR))*np.exp(-np.arange(int(2.5*SR))/SR*1.6),1800),h,0.10); thump(h,0.7)
# Part C 57.1-end : hopeful resolve Bb F C Dm -> F
tc=RES
for i,(notes,b) in enumerate([([46,50,53,58],34),([45,48,53,57],41),([43,48,52,55],36),([45,48,53,57,60],41)]):
    st=tc+i*1.0; d=(1.0+1.4 if i<3 else END-st)
    if st>=END-0.3: break
    pad([x+12 if x<50 else x for x in notes],st,d,0.15,2200); bass(b,st,min(1.6,d),0.2)
    for j in range(4): pluck(arps[(i+1)%4][j]+(12 if i==3 else 0),st+j*0.25,0.06,[-0.4,0.4,-0.2,0.2][j])
# master fade in/out, normalize
fade=np.ones(N); fi=int(0.8*SR); fo=int(1.5*SR)
fade[:fi]=np.linspace(0,1,fi); fade[-fo:]=np.linspace(1,0,fo)
st=np.stack([L*fade,R*fade],1); st/=np.max(np.abs(st))*1.12
wavfile.write(f"{name}/music.wav",SR,(st*32767).astype(np.int16))

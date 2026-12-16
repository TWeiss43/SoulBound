"""Rebuild the SoulBound soundtrack from the repository root with Python 3,
NumPy, SciPy, libfluidsynth3, TimGM6mb and FFmpeg. OMP_NUM_THREADS=1 recommended.
Each line specifies cue, tonic, mode, tempo, eighths per bar, harmony, two
melodic phrases (scale degrees), lead, ostinato, backing, rhythm and intensity.
"""
import ctypes as c
import subprocess
import sys
import numpy as np
from scipy.signal import fftconvolve

score = """
start 62 m 86 8 05260354 1--5-32-3--65-3- 8--79-5-6-532--- 60 46 52 0 1
map 60 M 100 6 03541340 3-5-89a-985- 6-431-2--35- 73 24 49 1 1
shop 62 d 118 6 03063420 135-65.32-31 5-68-5765-3- 71 25 45 1 2
rest 65 M 68 8 03541340 5---3-2-1----23- 6--5-3--2---1--- 46 0 49 0 0
mirror 64 p 72 8 01053010 8---92--5---21-- 6--59---8---75-- 10 8 52 0 0
caravan 60 d 111 8 06306340 5-321-3-4--5653- 8--7565-4-321--- 21 105 48 1 2
fountain 62 M 92 6 31450340 8-9a-95--3-- 456-589--8-- 9 46 89 0 1
shrine 57 p 76 6 01540160 1---25-42--- 8--92-1----- 53 14 52 2 1
reward 65 M 120 8 03405340 1-358---9-a-5--- 8-65-3--5-89a--- 11 46 48 1 1
evolve 60 l 84 6 01450140 1--358a--9-- b--a986-58-- 52 9 89 0 1
dead 62 m 63 8 05430240 5---432-1------- 3---21--2------- 42 0 49 0 0
victory 63 M 112 8 03405340 1--3558-a---9-8- 5-658---9-a-b--- 56 46 48 3 2
convergence 60 p 94 6 01051041 1--21-5--61- 2--5--6-521- 52 45 61 2 2
duo 60 p 148 8 01540163 121-5--46-54-21- 8-98-56-542-121- 61 45 52 4 3
fight1 62 d 132 6 06305630 135-653-2-12 8--675643-2- 40 25 48 2 2
fight2 60 m 142 8 05623064 5-8-935-6--5789- a-987-5-6-435--- 60 45 48 3 2
fight3 64 m 144 8 02563450 8-5-3-529--8-75- a--98-657-5-38-- 81 10 52 4 2
elite 59 p 150 8 01035014 1-15-4211-26-54- 5--68-92 61 48 52 4 3
grove 57 d 128 6 00360543 1-151-4--32- 6-85653-421- 60 45 48 2 3
radiant 62 M 138 8 05341534 1--558a-9--5789- a-8-b-a-985-6-5- 56 48 52 3 3
dragon 60 m 158 8 05260456 8-7-58-3a--98-75 b-a-985-6-75-321 52 46 61 4 3
hart 55 d 126 6 03542054 1-35-685-3-- 8-a9653-2-1- 60 45 48 2 3
moth 62 p 144 8 01650314 8-9-85-321-35-6- b-a986-5-4-3-21- 73 10 52 3 3
scarab 57 p 138 8 01045314 1-15-621-15-32-- 5-68-a8-65-42-1- 56 46 61 4 3
pyre 60 l 158 8 03450634 1-358-a-987-5-3- 5-8-b-a-985-654- 48 45 52 3 3
depths 53 m 118 6 05426054 8-51--6-32-- 1-358-a-8-5- 42 46 52 2 3
regent 58 m 152 8 06150454 1--35-8-75-4-32- 8-85-a-9-8-6543- 19 48 61 4 3
rook 57 p 146 8 01360154 1-1-58-61-4-32-- 8-98-5-432-151-- 60 45 52 4 3
current 62 d 132 6 05230654 8-95-653-21- a-985-321-5- 73 46 48 2 3
"""
scales = dict(m=[0,2,3,5,7,8,10], M=[0,2,4,5,7,9,11], d=[0,2,3,5,7,9,10],
              p=[0,1,3,5,7,8,10], l=[0,2,4,6,7,9,11])
rate = 32000
lib = c.CDLL('libfluidsynth.so.3')
ptr = c.c_void_p
lib.new_fluid_settings.restype = lib.new_fluid_synth.restype = ptr
settings = ptr(lib.new_fluid_settings())
lib.fluid_settings_setnum(settings,b'synth.sample-rate',c.c_double(rate))
lib.fluid_settings_setnum(settings,b'synth.gain',c.c_double(.45))
synth = ptr(lib.new_fluid_synth(settings))
assert lib.fluid_synth_sfload(synth,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)>=0

def compose(row,phase):
    name,key,mode,bpm,meter,roots,a,b,lead,arp,pad,drums,force=row.split()
    key,bpm,meter,lead,arp,pad,drums,force=map(int,(key,bpm,meter,lead,arp,pad,drums,force))
    if phase:
        name+='2'
        bpm+=14
    length=16*meter
    frames=round(length*30*rate/bpm)
    lib.fluid_synth_system_reset(synth)
    for ch,program in enumerate([lead,arp,pad,43 if force>=2 else 32,47,48,60,46]):
        lib.fluid_synth_program_change(synth,ch,program)
        lib.fluid_synth_cc(synth,ch,10,[64,39,80,64,54,89,47,83][ch])
    def pitch(n):
        return key+scales[mode][n%7]+12*(n//7)
    events=[]
    def note(t,d,ch,n,v):
        frame=round(t*frames/length)
        events.append((frame,1,ch,n,v))
        events.append((frame+round(d*frames/length),0,ch,n,0))
    for bar in range(16):
        t=bar*meter
        r=int(roots[bar%8])
        if bar==15:r=0
        bass=pitch(r)-24
        if bass<35:bass+=12
        # Invert the upper chord to keep the voices in a common register.
        chord=[pitch(r+j) for j in (0,2,4)]
        for j,n in enumerate(chord):
            note(t+.04*j,meter-.14,2,n-12 if n>key+4 else n,41+force*5)
        note(t,meter*.9,3,bass,64+force*9)
        for i in range(meter):
            u=t+i
            if force or (i%2==0 and bar%4!=3):
                pattern=([0,4,7,9,7,4],[0,4,2,7,4,9,7,2])[meter==8]
                degree=r+pattern[i]
                n=pitch(degree)-(12 if degree>10 or force>=2 else 0)
                note(u,.62 if force>=2 else 1.35,1,n,49+force*7+(10 if i%3==0 else 0))
            if force>=2 and (i%2==0 or phase):
                note(u,.55,5,pitch(r+(4 if i%3==2 else 0))-12,65+phase*19)
            if phase:
                note(u+.5,.38,7,pitch(r+[0,2,4,7][i%4]),72)
            if drums:
                hit=i in {1:[0],2:[0,3,5],3:[0,3,4],4:[0,2,5,6]}[drums]
                if hit:
                    note(u,.7,9,36 if drums!=1 else 64,49+force*16)
                    if drums>=2:note(u,.86,4,bass+12 if i else bass,72+force*9)
                if drums==3 and i in (2,6) or drums==4 and i in (3,7):
                    note(u,.6,9,38,75+phase*17)
                if i%2 or phase:note(u,.45,9,42 if force>=2 else 70,36+phase*12)
                if force>=2 and i==0 and bar%4==0:note(u,3,9,49,67)
                if force>=2 and bar%4==3 and i>=meter-2:
                    note(u+.5,.4,9,45+i%3*2,86)
        # A / answer / bridge / return, with a second voice on the reprise.
        phrase=(a,b,b,a,a,b,a,b)[bar//2]
        for i in range(meter):
            k=bar%2*meter+i
            symbol=phrase[k%len(phrase)]
            if symbol in '.-':continue
            degree=int(symbol,16)-1
            if 8<=bar<12:degree+=2
            if bar==15:
                if i:continue
                degree=7 if force else 0
            duration=1
            while k+duration<len(phrase) and phrase[k+duration]=='-':duration+=1
            if bar==15:duration=meter
            n=pitch(degree)
            if lead==42:n-=12
            note(t+i,duration*.93,0,n,82+force*6)
            if phase or (bar>=12 and force>=2):
                note(t+i,duration*.88,6,n-12,74)
            if bar>=8 and i==0 and force<2:
                note(t,2,7,pitch(r+7),51)
    # Fold release tails over the beginning so the loop retains its ambience.
    audio=np.zeros((frames+rate*5,2),dtype=np.float32)
    pos=0
    for end,on,ch,n,v in sorted(events)+[(len(audio),0,0,0,0)]:
        if end>pos:
            buf=ptr(audio[pos:].ctypes.data)
            lib.fluid_synth_write_float(synth,end-pos,buf,0,2,buf,1,2)
            pos=end
        if on:lib.fluid_synth_noteon(synth,ch,n,v)
        else:lib.fluid_synth_noteoff(synth,ch,n)
    rng=np.random.default_rng(74)
    tail=np.exp(-np.arange(rate*2)/(rate*.36))
    for ch in range(2):
        ir=rng.normal(size=len(tail))*tail
        ir[:800]=0
        audio[:,ch]+=.004*fftconvolve(audio[:,ch],ir)[:len(audio)]
    audio[:rate*5]+=audio[frames:]
    audio=audio[:frames]
    audio=.89*np.tanh(audio*(.135/np.sqrt(np.mean(audio**2))))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','-',
                    '-b:a','128k','music/'+name+'.mp3'],input=audio.tobytes(),check=True)
    print(name,round(frames/rate,2),flush=True)

for row in score.strip().splitlines():
    name=row.split()[0]
    if len(sys.argv)>1 and name not in sys.argv:continue
    compose(row,0)
    if name in ['grove','radiant','dragon','hart','moth','scarab','pyre','depths','regent']:compose(row,1)

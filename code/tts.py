import asyncio, json, os, sys, subprocess, edge_tts
P=os.environ["HTTPS_PROXY"]; name=sys.argv[1]
st=json.load(open("stories.json"))[name]; os.makedirs(f"{name}/seg",exist_ok=True)
GAP=0.22
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
async def one(i,txt,voice):
    c=edge_tts.Communicate(txt.replace("3:33","three thirty-three"),voice,rate=st["rate"],boundary="WordBoundary",proxy=P)
    words=[];f=f"{name}/seg/{i:02d}.mp3"
    with open(f,"wb") as fh:
        async for ch in c.stream():
            if ch["type"]=="audio": fh.write(ch["data"])
            elif ch["type"]=="WordBoundary": words.append([ch["offset"]/1e7,(ch["offset"]+ch["duration"])/1e7,ch["text"]])
    return f,words
async def main():
    t=0.35; tl=[]; files=[]
    for i,item in enumerate(st["sentences"]):
        scene,txt=item[0],item[1]  # optional 3rd item: voice for that line (character dialogue)
        f,w=await one(i,txt,item[2] if len(item)>2 else st["voice"])
        lead=w[0][0]; d=dur(f)
        # trim leading silence: shift
        tr=f"{name}/seg/{i:02d}.wav"
        subprocess.run(["ffmpeg","-v","error","-y","-ss",str(max(0,lead-0.03)),"-i",f,"-af","areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",tr],check=True)
        d=dur(tr); off=max(0,lead-0.03)
        tl.append({"scene":scene,"text":txt,"voice":item[2] if len(item)>2 else st["voice"],"start":t,"end":t+d,"words":[[t+a-off,t+b-off,x] for a,b,x in w]})
        files.append((tr,t)); t+=d+(0.45 if txt.endswith("...") else GAP)
    # map spoken words back to display words (3:33 / 2 forms)
    total=t+1.6
    ins=[];fl=[]
    for k,(f,s) in enumerate(files): ins+=["-i",f]; fl.append(f"[{k}]adelay={int(s*1000)}:all=1[a{k}]")
    fc=";".join(fl)+";"+"".join(f"[a{k}]" for k in range(len(files)))+f"amix=inputs={len(files)}:normalize=0,apad,atrim=0:{total:.3f},loudnorm=I=-16:TP=-1.5[o]"
    subprocess.run(["ffmpeg","-v","error","-y",*ins,"-filter_complex",fc,"-map","[o]","-ar","48000","-ac","1",f"{name}/narration.wav"],check=True)
    json.dump({"duration":total,"sentences":tl},open(f"{name}/timeline.json","w"),indent=1)
    print(name,"duration",round(total,2))
    for s in tl: print(f'{s["start"]:6.2f}-{s["end"]:6.2f} {s["scene"]:7} {" ".join(w[2] for w in s["words"])}')
asyncio.run(main())

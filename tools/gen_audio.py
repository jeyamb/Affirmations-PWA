# Generates calm neural-voice MP3s for every line of every week.
import asyncio, json, os, sys, edge_tts
weeks = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
VOICE = {"en": "en-IN-NeerjaNeural", "ta": "ta-IN-PallaviNeural"}
async def one(text, lang, path):
    if os.path.exists(path): return
    await edge_tts.Communicate(text, VOICE[lang], rate="-20%", pitch="-4Hz").save(path)
async def main():
    for w in weeks:
        d = os.path.join(out, f"week-{w['n']:02d}"); os.makedirs(d, exist_ok=True)
        jobs = [one(t["en"] if k=="en" else t["ta"], k, os.path.join(d, f"{k}-{i+1:02d}.mp3"))
                for i, t in enumerate(w["lines"]) for k in ("en","ta")]
        jobs.append(one(w["title"]["en"], "en", os.path.join(d, "en-00.mp3")))
        jobs.append(one(w["title"]["ta"], "ta", os.path.join(d, "ta-00.mp3")))
        await asyncio.gather(*jobs)
        print("week", w["n"], len(os.listdir(d)), "files")
asyncio.run(main())

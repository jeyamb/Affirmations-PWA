# Generates calm neural-voice MP3s for every line of every week.
import asyncio, json, os, re, sys, edge_tts
weeks = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
VOICE = {"en": "en-IN-NeerjaNeural", "ta": "ta-IN-PallaviNeural"}
def speakable(text, lang):
    """Week 12 has blanks (__________) for the person's name. The voice says 'my loved one' / 'அவர்கள்'."""
    if lang == "en":
        return re.sub(r"_+", "my loved one", text)
    for pat, rep in ((r"_+க்காக", "அவர்களுக்காக"), (r"_+யின்", "அவர்களின்"), (r"_+யை", "அவர்களை")):
        text = re.sub(pat, rep, text)
    return re.sub(r"_+", "அவர்கள்", text)

async def one(text, lang, path):
    text = speakable(text, lang)
    if os.path.exists(path): return
    await edge_tts.Communicate(text, VOICE[lang], rate="-20%", pitch="-4Hz").save(path)
async def main():
    for w in weeks:
        d = os.path.join(out, f"week-{w['n']:02d}"); os.makedirs(d, exist_ok=True)
        jobs = [one(t["en"] if k=="en" else t["ta"], k, os.path.join(d, f"{k}-{i+1:02d}.mp3"))
                for i, t in enumerate(w["lines"]) for k in ("en","ta")]
        jobs.append(one(w["title"]["en"], "en", os.path.join(d, "en-00.mp3")))
        jobs.append(one(w["title"]["ta"], "ta", os.path.join(d, "ta-00.mp3")))
        for k in range(0, len(jobs), 8): await asyncio.gather(*jobs[k:k+8])   # a few at a time, kinder to the service
        print("week", w["n"], len(os.listdir(d)), "files")
asyncio.run(main())

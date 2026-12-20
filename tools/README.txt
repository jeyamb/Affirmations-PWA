Make audio for new weeks (after adding them to data.js):
  pip install edge-tts
  node -e "global.window={};eval(require('fs').readFileSync('data.js','utf8'));console.log(JSON.stringify(window.APP_DATA.weeks))" > weeks.json
  python tools/gen_audio.py weeks.json audio
Only missing files are generated. Then bump VERSION in sw.js.
Voices: en-IN-NeerjaNeural and ta-IN-PallaviNeural, rate -20%, pitch -4Hz (edit VOICE in gen_audio.py).

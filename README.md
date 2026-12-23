# 52 Weekly Affirmations · 52 வார உறுதிமொழிகள்

A bilingual (English / தமிழ்) offline app for a one-affirmation-a-week practice.
Poster, Read, One-line and Practice views, calm recorded voice with drone and singing bowl,
sleep timer, private journal, wallpaper export, topic search, streaks and local backup.
Everything is saved on the device only.

**Status:** Weeks 1–32 are complete. Weeks 33–52 are being added.

## Credit
The affirmations come from *52 Weekly Affirmations and Other Practical Techniques to Unleash the
Power of Your Subconscious Mind* by Joseph Murphy and Joe Kysack (© JMW Group Inc.). This is an
unofficial, non-commercial study aid and is not affiliated with or endorsed by the authors or
publisher. Please buy the book. Tamil text and the app are by the project owner.

This practice supports well-being; it is not medical treatment.

## Run locally
    python -m http.server 8000      # then open http://localhost:8000

## Add a week
Add the week to `data.js` (or a weeks file like `weeks_02_20.js`), drop the poster in `posters/`, generate audio with `tools/README.txt`,
then bump `VERSION` in `sw.js`.

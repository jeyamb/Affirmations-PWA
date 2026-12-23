# 52 Weekly Affirmations · 52 வார உறுதிமொழிகள்

A bilingual (English / தமிழ்) offline app for a one-affirmation-a-week practice.
Poster, Read, One-line and Practice views, calm recorded voice with drone and singing bowl,
sleep timer, private journal, wallpaper export, topic search, streaks and local backup.
Everything is saved on the device only.

**Status:** All 52 weeks are complete.

## Credit
The affirmations come from *52 Weekly Affirmations and Other Practical Techniques to Unleash the
Power of Your Subconscious Mind* by Joseph Murphy and Joe Kysack (© JMW Group Inc.). This is an
unofficial, non-commercial study aid and is not affiliated with or endorsed by the authors or
publisher. Please buy the book. Tamil text and the app are by the project owner.

This practice supports well-being; it is not medical treatment.

## Run locally
    python -m http.server 8000      # then open http://localhost:8000

## Test before publishing
```
python tests/run.py
```
Opens the app in headless Edge (or Chrome) and checks about 500 things in under a minute: all 52 weeks, every tab, English/Tamil/both, two phone widths, every theme and sheet, search, favourites, the 7-day reflection, poster and audio files, and basic accessibility. Exits with an error if anything fails.

## Add a week
Add the week to `data.js` (or a weeks file like `weeks_02_20.js`), drop the poster in `posters/`, generate audio with `tools/README.txt`,
then bump `VERSION` in `sw.js`.

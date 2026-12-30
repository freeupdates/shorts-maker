# Daily TikTok routine

Four videos a day, always in this order. All times are US Eastern (America/New_York).

| Post at | Category |
|---|---|
| 7:00 am | Sports |
| 11:00 am | Gaming |
| 12:00 pm | Music |
| 3:00 pm | Anime |

Each run makes and posts ONE video: the one for the next slot.

1. **Avoid repeats.** Pull `main`. Read `posted.md` and the last week of `content/` for this category. If this slot is already in `posted.md` for today, stop. Lines marked "launch batch" don't count as a slot, but their stories still count as used.
2. **Find news.** Search for stories from the last 24 to 72 hours. Pick three, strongest first. Don't reuse a story unless something new happened.
3. **Check every fact.** Each name, number, date and claim needs two independent sources, or one official source. Drop anything that conflicts or can't be confirmed. Leave out rumours, gossip about private people, and graphic or tragic stories. Word it so it is still true at posting time.
4. **Write** `content/YYYY-MM-DD-<category>.json` (if that name is taken, add `-2`; never overwrite an old one), copying the shape and colours of the newest file in that category. `say` fields are the narration: spell out numbers and hard names. Check hard names with `voice/venv/bin/python sayit.py "name"` and respell them in `say` if the voice gets them wrong (EXO is "Eckso"). Limits: hook about 40 characters, headline 35, detail 95. Total length 25 to 38 seconds.
   Every video ends with the "Follow for more" animation. `follow.js` and `voice.py` add it by themselves, so don't write a follow line in the script, and never remove it.
5. **Make it:** `./make.sh content/<file>.json`. Open the check image. Make sure text fits and nothing overlaps.
6. **Upload:** commit the script and video to `main` and push. Confirm the raw GitHub link returns 200 with the full file size.
7. **Post** at the slot time, not before, to the TikTok account only, with `is_ai_generated` true, a one-line caption with a question, and about 5 hashtags.
8. **Log it:** add a line to `posted.md` and push. If the post call errors or times out, check the action history before trying again, so nothing is posted twice. Retry at most once.

If there aren't three solid stories, make the video with two. If there are none, skip the slot and say so. Never use team logos, footage, artwork or music that belongs to someone else.

## YouTube (sports only)

The 7:00 am sports video also goes to the owner's YouTube channel, The Weeb In Space, every day from 2026-12-31. Do the TikTok post first; a YouTube problem must never delay it.

- Make it with `./make.sh content/<file>.json youtube`, which writes `out/<file>-yt.mp4` with the "Subscribe for more" ending. Check it, then push it with the TikTok version.
- Post once: connector `youtube`, action `upload_video`, public, not made for kids, category 17, a title under 100 characters, the caption and hashtags as the description.
- The Windsor trial allows one YouTube upload a day, reset at 3 am Eastern. If it is refused, don't retry; report it.
- Log it in `posted.md` as `youtube sports`.

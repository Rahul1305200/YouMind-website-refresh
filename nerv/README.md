# Nerv. × YouMind: one 45-minute session (TeamHub 87)

One page with one player: play and pause, back 10 seconds, forward 30 seconds, and a bar to drag. Guests open the link on their own phone on Fri 22 January 2027, 16:30 Sri Lanka time.

## To put it live
1. Upload everything in `site/`.
2. Put Yassine's file at `site/assets/session.mp3` and set `PREVIEW = false` at the top of `assets/session.js`.
3. Serve the file from a server that allows range requests, so that phones can start and go on after a break.
4. Record the plays: define `window.sendPlay(data)`. It gets the session, the event (play, pause, finished, left), the time and the seconds really played. Nothing else may be recorded: the agreement allows only which session, when and for how long.
5. Test on an iPhone and an Android phone, on mobile data, with headphones: the sound must go on when the screen is locked, to the end.
6. On 1 February 2027 the page closes by itself. Take the audio file down that day too.

The Nerv. logo is Jude's cream file. Do not recolor, stretch or redraw it. Check: `node check/walk.js` (server on port 8363).

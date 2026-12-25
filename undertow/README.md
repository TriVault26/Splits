# Undertow

A social deduction game for two phones. You, one friend and the computer-played islanders are cut off on a tidal rock. A quick game has 10 people and two secret Wreckers; a full one has 24 and three. It also plays solo.

Static site, no build step, no backend, no accounts.

## Play
One phone taps **Host for two players** and sends the invite link. The other opens it and taps **Join that island**. A quick game takes about 15 minutes against a clock, a full one runs about 11 days untimed, and can be resumed.

## How the phones connect
The host's phone runs the whole game and sends the guest only what that player may know. The phones link directly over WebRTC using PeerJS. Its free public server introduces the two phones, so both need internet. Keep the host's phone open.

## Files
- `engine.js`: rules, voting, and how each islander builds suspicion. Pure logic, no page code.
- `lines.js`: what islanders say, and how they read typed messages.
- `test/talk.js` measures how often the table repeats itself.
- `cast.js`: the 23 islanders and their temperaments.
- `tasks.js`: the eight phone tasks.
- `net.js`, `ui.js`, `art.js`, `sound.js`: linking, screens, drawings and synthesised audio.
- `vendor/`: PeerJS 1.5.4 (MIT).

## Test
`npm test` plays 400 whole games, checks no secret role ever reaches a player who should not see it, and prints the balance.

## Deploy
Pushing changes in this folder to `main` runs `.github/workflows/deploy-undertow.yml`, which publishes to Vercel like Mini 18.

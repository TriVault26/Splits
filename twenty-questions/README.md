# Twenty questions

A two-player guessing game on one shared phone. No build step, no backend.

## How to play
1. The keeper takes the phone and gets a secret person: one of 72 examples, or their own choice.
2. Put the phone between you. The guesser asks yes or no questions: pick an idea, type one, or say it out loud.
3. The keeper taps Yes, No or Sort of. They can hold **Hold to peek** to check the secret.
4. A wrong guess costs a question. After 20 there is one last guess. Then swap.

## Files
- `index.html`: the game.
- `data.js`: example people and questions. Edit this to add your own.
- `sw.js`, `manifest.webmanifest`, icons: home-screen install and offline play.

## Deploy
`.github/workflows/deploy-twenty-questions.yml` deploys to Vercel on every push
to `main` touching `twenty-questions/**`. Names and scores stay on the phone.

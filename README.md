# Bollywood Heads Up

A React party game for guessing Bollywood songs. One player holds the phone to their forehead while friends read the song title and give clues.

[Play on Netlify](https://headsupforu.netlify.app/)

## How to play

1. Choose Easy (90 seconds), Medium (60 seconds), or Hard (30 seconds).
2. Choose from 251 song entries across Before 2000, 2000s, and 2010s+, or play all eras.
3. Select **Start Game**. If your browser asks for motion access, allow it to use tilt controls.
4. Tap **Correct** or **Skip** at any time. With motion enabled, tilt up for a correct answer or down to skip, then return to neutral before the next tilt.
5. The round ends at the deadline or after 10 songs. The results show your score and a **Play Again** button.

Motion support depends on the device and browser. The on-screen buttons work when motion is unavailable or permission is denied.

## Run locally

The production build was tested with Node.js **22.23.5**.

```sh
git clone https://github.com/samrudhi-builds/HeadsUp.git
cd HeadsUp/bollywood-heads-up
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

From the same directory, run `npm run build` to create the production files in `build/`.

## Verification

[GitHub Actions](https://github.com/samrudhi-builds/HeadsUp/actions/workflows/verify.yml) builds the app, audits the locked dependencies, and checks gameplay in desktop Chrome. The tilt checks simulate motion events and permission responses. Test phone sensors separately on a physical device.

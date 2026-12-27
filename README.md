# Session tape

Replay a Zenbot 4 session against the market close, one period at a time.

**[▶ Replay the trading session](https://iskornienko.github.io/zb-status/)** · [Still preview](preview.png)

[![A replay reveals buy and sell markers as the session progresses.](preview.gif)](https://iskornienko.github.io/zb-status/)

> **Just for fun** · I created this repo on May 22, 2017, before I used generative AI. I gave it a quick AI-assisted cleanup for fun, without checking whether the idea is still relevant or useful. Treat it as a playground.

Scrub back from the last close to reveal each buy and sell. The synthetic session runs for 100 one-minute periods and contains four fills.

## Run locally

Use Node 22.12+ and npm. From the repository root run

```sh
npm ci
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173).

Paste an object with `periods` containing numeric `time` and `close` fields and `trades` containing `time` and `type` (buy or sell). Use Unix milliseconds for both. The adapter accepts a single session and sorts records in time order. Fills between bars keep their own timestamps. The scale uses the complete price range. This viewer has no exchange connection, execution or P&L calculation.

Start with [the input fixture](examples/input.json). Open **Use your own JSON** to edit it and download the result. Import `analyze` from `src/core.js` for the same calculation outside the browser.

## Verify and publish

```sh
npx playwright install chromium
npm test
```

The suite builds `dist/`, checks core behavior and runs Chromium against the built application. Use `CAPTURE=1 npm test` to refresh the still preview. Pull requests run verification. The published demo uses the static build on `gh-pages`. To switch to automatic deployment on default-branch updates, select GitHub Actions as the Pages source and run the experience workflow.

[Earlier implementation · MongoDB oplog adapter](https://github.com/iskornienko/zb-status/tree/43531360486589d2800e873c88abf725a49e428b) · Original code is covered by [MIT](LICENSE). The historical screenshot is included for reference.

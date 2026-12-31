# devcore_trivia

![In-game preview](preview.jpg)

*Shown with [devcore_rpchat](https://github.com/veyzzdevv/devcore_rpchat); without it the lines appear in the standard chat.*

A wizarding quiz in chat for ArcaneMP / HogwartsMP. Tested on ArcaneMP 1.20.3.

- 25 questions included; add your own in `server/config.js`
- The first right answer gets a point; case and accents do not matter
- Asks every 10 minutes when at least 2 players are online, both adjustable
- Points are saved in `data/devcore_trivia.json` beside the server

| Command | What it does |
| --- | --- |
| `/a <answer>` | Answer the question |
| `/quiztop` | Best five players |

## Install

1. Open your server's `resources` folder and run `git clone https://github.com/veyzzdevv/devcore_trivia`. If you download the ZIP instead, rename the folder to `devcore_trivia`.
2. Adjust `server/config.js` if you want.
3. Restart the server.

No database and no Foundations needed.

## Credit

veyzzdev (DevCore). MIT license.

Unofficial fan project, not affiliated with ArcaneMP or Warner Bros.

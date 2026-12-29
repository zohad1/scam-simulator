# Scam Simulator

**This phone wants your money.** Live one day with it. Some messages are scams. Others are from people who need you, so you cannot simply refuse everybody. In English and Urdu.

**[Open scam-simulator-gamma.vercel.app](https://scam-simulator-gamma.vercel.app)**

[![CI](https://github.com/zohad1/scam-simulator/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zohad1/scam-simulator/actions/workflows/ci.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-cf1539)](LICENSE)

![A caller from a false fraud department gets the code and takes Rs 25,000](docs/images/demo.webp)

## What you can do

- **Live a day of ten events**, in about six minutes. Six are scams, four are real.
- **Check like in real life.** Open your wallet, read old messages, or call the person yourself.
- **See what gave it away.** The explanation comes in the evening, not in the moment.
- **Print the poster** with three habits for your family.

| In Urdu | On a phone |
| --- | --- |
| ![The same call in Urdu, from right to left](docs/images/urdu.webp) | <img src="docs/images/phone.webp" alt="Sana asks for a code" width="260"> |

## Why it works this way

Most trainings show you a scam and tell you at once that you fell for it. Research says that this is not enough:

- [Training did not change how often people clicked](https://arxiv.org/abs/2506.19899), in a study with 12,511 people at one company.
- [Explaining later, and to everybody, worked better](https://www.usf.edu/business/news/2025/11-3-usf-study-smarter-way-train-employees-against-phishing-scams.aspx) than explaining only to those who clicked.
- [Practice helped where written tips did not](https://pmc.ncbi.nlm.nih.gov/articles/PMC9786522), and it also has to be measured on real messages. The effect faded within weeks.

So every scam here has a real twin. A rider needs your code, and so does a thief. Your brother needs money, and so does somebody who uses a friend's name.

This simulator itself has not been tested in a study.

## How it works

- [Step by step, with the reasons](docs/how-it-works.md)
- [Architecture, folder rules and API](docs/architecture.md)
- [Four ways to tell the story, compared](docs/adr/0001-the-day-as-data.md)
- [Design notes and references](docs/design.md)

Built with TypeScript, React, Vite, Fastify and PostgreSQL.

## Safe by design

- Every name, company, number and address is made up.
- There is no field to type into, not even on the false payment page.
- Nothing is sent anywhere, unless you add your day to the count. Then only sums are stored.

## Run it

You need Node 22.18 or newer. There are no accounts or keys.

```bash
git clone https://github.com/zohad1/scam-simulator.git
cd scam-simulator
npm install
npm run dev        # http://localhost:5173
npm run api        # optional, in a second terminal: the count, with its own PostgreSQL
```

| Command | What it does |
| --- | --- |
| `npm test` | Walks every way through the day, and tests the API on a real PostgreSQL |
| `npm run build && npm run test:e2e` | Plays the day in a browser, on desktop and phone sizes. Needs Chrome |

## Help with the words

The Urdu was written with the help of AI. If a sentence sounds wrong to you, please open an issue. The texts are in [`packages/story/src/episodes`](packages/story/src/episodes).

## If it happened to you

In Pakistan, call the cybercrime helpline **1799**, and tell your bank or wallet at once.

## Licence

[MIT](LICENSE)

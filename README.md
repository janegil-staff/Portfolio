# Jan Egil Staff – App developer

I build complete apps on my own: the iPhone and Android app, the web app and the
server behind them, through my company Qup DA in Norway.

This repository is my portfolio website: a one-page Next.js site showing my apps
with screenshots. Below are the apps and my open-source packages, with links.

## Apps

| App | What it is | Links |
| --- | --- | --- |
| <img src="public/screens/space-icon.png" width="20" alt="" /> **Qup Space** | A shared board for small teams: live boards where everyone sees each change land, board, list and calendar views, Today and an inbox, comments with @mentions, and search. Free, with a demo that needs no account. | App Store (soon) · [Google Play](https://play.google.com/store/apps/details?id=com.qup.space) · [space.qupda.com](https://space.qupda.com) |
| <img src="public/screens/recover-icon.png" width="20" alt="" /> **Qup Recover** | A daily companion for recovery from substance use: check-ins, a calendar of cravings and mood, validated questionnaires, and sharing with a clinician through a one-time code. | [App Store](https://apps.apple.com/app/id6762452909) · [Google Play](https://play.google.com/store/apps/details?id=com.qupda.recover) · [recover.qupda.com](https://recover.qupda.com) |
| <img src="public/screens/pulse-icon.png" width="20" alt="" /> **Qup Pulse** | What's happening right around you: a feed ranked by distance, people nearby, chat, and voice and video calls. | [App Store](https://apps.apple.com/us/app/qup-pulse/id6790453535) · [Google Play](https://play.google.com/store/apps/details?id=com.qup.pulse) · [pulse.qupda.com](https://pulse.qupda.com) |
| <img src="public/screens/asi-icon.png" width="20" alt="" /> **Qup ASI** | A guide to artificial superintelligence: key ideas in plain language, expert forecasts on one chart, a timeline and who is working on it, in 35 languages. | [App Store](https://apps.apple.com/app/id6829129341) · Google Play (soon) · [asi.qupda.com](https://asi.qupda.com) |
| <img src="public/screens/dating-icon.png" width="20" alt="" /> **Qup Dating** | Meet people near you, in your own language: swiping and Likes You, profiles with prompts and a verified badge, live chat, video calls between phone and browser, photo checks and scam warnings, in 35 languages. | App Store (coming soon) · Google Play (coming soon) · [dating.qupda.com](https://dating.qupda.com) |

Each app is one Expo / React Native codebase for iPhone and Android, a Next.js
website on the same account and data, and a Node.js API with MongoDB.

<p>
  <img src="public/screens/space-today.webp" width="190" alt="Qup Space Today screen" />
  <img src="public/screens/recover-home.webp" width="190" alt="Qup Recover home screen" />
  <img src="public/screens/pulse-feed.webp" width="190" alt="Qup Pulse local feed" />
  <img src="public/screens/asi-forecasts.webp" width="190" alt="Qup ASI forecast chart" />
  <img src="public/screens/dating-hero.webp" width="190" alt="Qup Dating Discover screen" />
</p>

## Open-source packages

Small, well-tested JavaScript libraries that solve the hard parts of my apps. Each has
TypeScript types, no or few dependencies, and a README with the reasoning behind it.

| Package | What it does | Links |
| --- | --- | --- |
| **fieldsync** [![npm](https://img.shields.io/npm/v/fieldsync)](https://www.npmjs.com/package/fieldsync) | Offline-first sync for Expo, React Native and web apps: a crash-safe queue, field-by-field merging with a hybrid logical clock, React hooks, and a server for Express and MongoDB. | [npm](https://www.npmjs.com/package/fieldsync) · [GitHub](https://github.com/janegil-staff/fieldsync) |
| **recoverykit** [![npm](https://img.shields.io/npm/v/recoverykit)](https://www.npmjs.com/package/recoverykit) | Training load, readiness and trends: session-RPE and heart-rate load, the acute:chronic ratio, readiness against each person's own baseline, and the words to show it in 12 languages. | [npm](https://www.npmjs.com/package/recoverykit) · [GitHub](https://github.com/janegil-staff/recoverykit) |
| **symptomkit** [![npm](https://img.shields.io/npm/v/symptomkit)](https://www.npmjs.com/package/symptomkit) | The hard parts of a symptom diary app: days that are right across time zones and clock changes, diary definitions for any condition, a log that knows a good day from a missing one, honest statistics and medication overuse. | [npm](https://www.npmjs.com/package/symptomkit) · [GitHub](https://github.com/janegil-staff/symptomkit) |
| **fairroster** [![npm](https://img.shields.io/npm/v/fairroster)](https://www.npmjs.com/package/fairroster) | Fair rosters for households and volunteers: points that carry over between seasons, swaps, and a reason for every shift. | [npm](https://www.npmjs.com/package/fairroster) · [GitHub](https://github.com/janegil-staff/fairroster) |
| **tickstep** [![npm](https://img.shields.io/npm/v/tickstep)](https://www.npmjs.com/package/tickstep) | Deterministic simulation for JavaScript games: fixed-point math, seeded random, flow-field pathfinding and lockstep networking, bit-identical in browsers, Node and React Native. | [npm](https://www.npmjs.com/package/tickstep) · [GitHub](https://github.com/janegil-staff/tickstep) |

## What I work with

- **Mobile:** Expo and React Native, from the first screen through App Store and Google Play review.
- **Web:** Next.js sites and dashboards sharing the same accounts and data as the apps.
- **Servers and data:** Node.js and Express APIs, MongoDB, sign-in, admin tools, WebRTC calls, hosting on DigitalOcean and Vercel.
- **Quality:** automated tests, TypeScript types for every package, and apps in up to 35 languages, including right-to-left.

## Contact

Have an app idea? Email me at [jan.egil.staff@qupda.com](mailto:jan.egil.staff@qupda.com).

---

## About this repository

A one-page Next.js 15 site (App Router, React 19, plain JavaScript, no other dependencies).

```bash
npm install
npm run dev      # http://localhost:3000
```

- **Content:** all text, links and images live in `src/data/projects.js` (name, email, each app's text, store links and screenshots).
- **Screenshots:** put images in `public/screens/` and set the matching `src` in `src/data/projects.js`. An image left as `null` shows a styled placeholder frame. Phone screenshots look best taken at the iPhone's native size (for example 1206 × 2622) and saved as .webp about 720 px wide.
- **Deploy:** import the repository on Vercel, or run `npm run build && npm start` on any Node.js host.

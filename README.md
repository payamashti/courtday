# Courtday

A separate tennis counterpart to [Matchday](https://github.com/payamashti/matchday), preserving its navy/mint palette, rounded cards, narrow mobile layout, follows, match centre, news and manual version checks. Soccer is unchanged.

## Run and test

Requires Node 22+. No packages or credentials required. A dependency-free build bundles the app and ranking snapshot into one browser script.

```
npm run build
npm start
npm test
npm run verify:providers
```

Open http://127.0.0.1:4173. Serve the folder over HTTPS for PWA installation. GitHub Pages can publish `main` / root directly.

## Features

- Multi-select latest provider ATP and WTA singles top 50; publication dates and snapshot fallback are visible. Stable tour/player IDs and saved player records keep follows after ranking drops. Follows remain on this browser/device.
- Independent Australian Open, Roland-Garros, Wimbledon and US Open follows include both singles draws. Combined provider feeds are filtered by draw slug, excluding doubles and opposite-tour duplicates.
- Live/upcoming/completed matches, local schedule times, a 60-day lookback/lookahead around the selected date, per-set and tiebreak scores, conditional current points, 30-second foreground refresh, round-by-round Slam draw browser and archive dates.
- Tennis statistics and point history when actually supplied; explicit unavailable states otherwise. No invented points, statistics, rankings or future draw pairings.
- Player faces and flags where supplied, initials fallback, swipeable ESPN news ranked by followed names/tournaments, article links and general tour news.
- Separate manifest/app identity, icons, scoped service worker, cached app shell/rankings and version/update controls. No push notifications or offline live scores.

## Maintenance

Run `npm run verify:providers` to refresh bundled ranking/photo snapshots and coverage evidence. Runtime rankings refresh independently, preserving stored portraits when the ranking feed omits them. For releases, update package.json, app.js VERSION, version.json, index.html asset versions and sw.js CACHE/assets together, then run `npm run build`. `npm test` rebuilds automatically. The initial player picker uses the bundled snapshot immediately, including offline or blocked/slow network conditions; each tour refreshes independently in the background. All storage/cache names are Courtday-specific and scope is relative to this site's path.

See [provider coverage](PROVIDERS.md) and [machine-readable probe results](data/provider-verification.json).

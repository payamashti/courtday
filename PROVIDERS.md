# Provider verification — 8 December 2026

Courtday currently uses ESPN's unofficial, publicly reachable tennis endpoints. No paid account or key is configured. These are undocumented feeds: availability, accuracy, delay, redistribution rights and future access are not guaranteed. A working endpoint is not a licensed commercial data agreement.

## Direct checks

- `https://site.api.espn.com/apis/site/v2/sports/tennis/{atp|wta}/rankings`: HTTP 200, 150 ranks per tour; 50 selected per tour. The returned publication date is shown in the UI (3 December 2026 in the initial probe), rather than claiming today's official ranking.
- `.../{atp|wta}/scoreboard?dates=YYYYMMDD`: returns tournaments with `events[].groupings[].competitions[]`, including matches throughout each active tournament. It is not a strict day-only match filter. Date ranges were also verified across the 2026/2027 boundary; the match centre requests 60 days either side of the selected date for automatic recent results and upcoming fixtures. Both feeds can include both tours and doubles; Courtday explicitly selects men's or women's singles groups.
- All four 2026 Grand Slams, both singles draws, were probed. Exact counts, rounds, set-score counts and match-detail flags are in `data/provider-verification.json`. Results describe supplied records, not an audit against every official draw entrant. Qualifying may be included. Season/date selectors let users inspect past draws; future draws are displayed only after publication.
- Competition-specific core endpoints return match information, serving/status fields where supplied, and conditional statistics/play resources. The generic site `summary` endpoint returned HTTP 400 for tested tennis IDs; Courtday uses tournament + competition core paths instead.
- The initial Wimbledon men's final probe returned an empty plays collection and no competitor statistics (404). Point history and advanced tennis stats are therefore conditional, with honest unavailable messages. Historical checks cannot establish latency or point coverage in a currently live match. No ATP/WTA match was live during this verification.
- ATP/WTA news endpoints provide ESPN headlines, descriptions, publication dates and article links. Relevance is a local name/tournament match, not a full editorial service or guaranteed player-specific coverage. Full articles are not copied.
- Player profile endpoints were checked for portraits; flags come from rankings/scores. Missing images use initials. See the image count in the probe report.

## Limits and paid alternative

The free implementation supports scores and available draws but cannot promise complete live point-by-point or statistics. For contracted coverage, [api.tennis](https://point.tennis/api) advertises ATP/WTA, Grand Slams, rankings, live scores and match stats. Its published pricing on the verification date lists Free ($0/month, 100 requests/day, schedules/final results), Startup ($49/month, 10,000 requests/day, 30-second live polling), and Pro ($199/month, 100,000 requests/day, WebSocket and point-by-point). These are vendor claims and were not tested with credentials; validate exact tournaments, portraits, licensing, latency and point availability before purchasing. No subscription was created.

A paid provider would need a small server-side adapter/proxy and explicit ID mapping. Private API keys must never be embedded in GitHub Pages JavaScript. Current Courtday has no backend, paid-provider integration or hidden credential dependency.

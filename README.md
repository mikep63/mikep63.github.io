# mikep63.github.io

The source for my personal web page: [https://mikep63.github.io](https://mikep63.github.io)

A single `index.html` (Pico CSS from a CDN, no build step). Pushing to `main` updates the live site within about a minute. See `NOTES.md` for setup details.

## Projects listed on the page

- [DeepSky Tonight](https://mikep63.github.io/astrotonight-web/)
- [Worldpane](https://mikep63.github.io/worldpane/)
- [DXDial](https://mikep63.github.io/dxdial/)
- [Baseball Games](https://mikep63.github.io/baseball-games/)
- [Baseball Records](https://mikep63.github.io/baseball-records/)
- [RSBL](https://rsbl.org/)
- [Top 5 Trivia](https://mikep63.github.io/top5/)
- [Word5](https://mikep63.github.io/word5/)
- [Connect 4](https://mikep63.github.io/conn4/)
- [WK1 Converter](https://mikep63.github.io/wk1-converter/)


## Forwarding pages for moved sites (2026-12)

Three sites moved from GitHub Pages to Cloudflare Pages on jmpar.com, their
repositories made private. Their old addresses are served from here:

| Old address | New address |
|---|---|
| /astrotonight-web/ | https://deepsky.jmpar.com/ |
| /baseball-records/ | https://baseball.jmpar.com/ |
| /dxdial/ | https://dxdial.jmpar.com/ |

`forward.js` carries each reader's saved data (logbook, favorites, settings),
which a browser keeps per address, across to the new address in the link, and
keeps the rest of the old link. Each folder's `sw.js` replaces the old offline
worker and deletes its stale copy. `404.html` forwards other old links to the
moved sites and shows "Page not found" for anything else. The home page's
cards point at the new addresses.

The other project sites (wk1-converter, worldpane, baseball-games, top5,
word5, conn4) are untouched: each repository serves its own path and takes
precedence over this one.

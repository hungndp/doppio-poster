# Doppio poster — build notes

Entry for make.fun bounty `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`
($2, winner-take-all on X engagement; entries close 2026-11-29T17:00Z).

## Creative

Hook: "Never take meeting notes again." — the one thing everyone who has
ever sat through a meeting wants. The poster leads with the official Doppio
logo (dark-background variant per the brief), the hook, then only facts from
the brief: 60+ languages incl. Bangla + English mid-sentence, no bot joins,
audio never stored, summary + action items right after the meeting, Ask
Doppio with timestamped answers, free 2 hours a month with no card. MCP is
Pro and up, so it is deliberately not on the poster. A mock "Meeting notes,
done" card on the right shows what the product delivers without inventing
any feature or price.

## How it was made (in this session)

1. Read `RULES.txt` and `competition.yaml` from the kit.
2. Downloaded Outfit (variable font, wght 100–900) from Google Fonts and
   vendored it at `fonts/Outfit-Variable.woff2` — the render never touches a
   system font path.
3. Wrote `poster.html` (1200×675) with the official logo SVG inline,
   `#3B2C56` → `#F3EEE9` for the dark background, exactly as the brief says.
4. Rendered with headless Chrome:
   `chrome-headless-shell --no-sandbox --disable-gpu --hide-scrollbars
   --window-size=1200,675 --virtual-time-budget=6000
   --screenshot=poster.png poster.html`
   Result: `poster.png`, 1200×675, verified with PIL and viewed.
5. Repo files: `poster.png`, `poster.html`, `assets/doppio-logo.svg`,
   `fonts/Outfit-Variable.woff2`, `main.ts` (kit starter, unchanged),
   `POST.json` (starter placeholder — the X post does not exist yet),
   `post.txt` (exact caption for the X post), `README.md`, `LICENSE` (MIT).

## Status

NOT submitted. The X post has not been made yet — Hung posts it himself
from his public account with `poster.png` attached and the text in
`post.txt`. Once he sends the post URL, update `POST.json` and submit.

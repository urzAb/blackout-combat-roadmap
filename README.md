# Blackout Combat roadmap

Static, English-language roadmap for GitHub Pages. No framework, dependencies, or build step.

## Preview

Open `index.html` directly, or run `node preview.cjs` and visit http://127.0.0.1:4173. Stop the local server with Ctrl+C. Node is only needed for this optional preview server.

## Update content

Edit the single `ROADMAP` block at the top of `roadmap.js`: title, ISO date, categories, milestone statuses, descriptions, effects, and initial selection. Set `discordUrl` to your real invitation URL to show the Discord link; an empty string hides it.

Descriptions were transcribed from the supplied `Roadmap 2.png`, including cooldowns and damage types. Categories and the eight-step sequence follow `Layout.png`. All statuses default to **Planned**, following the visual concept; the source does not establish individual release statuses. The stat-enchantment description update is grouped under Luck.

The original logo is stored in `assets/blackout-combat-logo.png`. Bamboo, mountains, icons and the ink trail are independent SVG elements, not a flattened screenshot.

The five original ability sprites are stored in `assets/` and mapped by each effect's `image` field in `ROADMAP`. Effects without an image show text only. Trail badges always use the same icon and color as their category in the legend: Combat (swords), Progression (ranks), Enchantments (three cards), Status (heart), and Mechanic (gear). Parry and Launch Enemies belong to Mechanic. Status is available for future assignments.

## Interaction and hosting

Number circles reflect each milestone's `status`: `Planned` is black, `In Progress` is blue, `Completed` is green, and `Canceled` is red. Selecting a canceled milestone also turns the details border red. Capitalization is ignored for coloring. The red ring indicates selection independently of status. Status is also included in each button's accessible name and tooltip. Changing the status in `ROADMAP` and refreshing the page updates the color; the trail fills green through the last consecutively completed milestone from the start, then blue through the last In Progress milestone. With no In Progress milestone, only the completed prefix is filled. The fill stops at the number center, independently of selection, and adapts to expanded mobile details. Planned gaps before the last In Progress milestone are included in the blue path; this assumes sequential development.

Desktop creates as many rows as needed, with four milestones per row: 1–4 left to right, 5–8 right to left, 9–12 left to right, and so on. The ink trail turns at every row boundary and follows the number centers. Add or remove objects in `ROADMAP.milestones` without changing the layout; give each milestone a unique `id` and an existing category. The final row may be incomplete. At 760px and below, milestones form a sequential vertical list with details immediately after the selected button. Tutorial is selected initially.

Tab focuses each milestone; Enter or Space selects it. Arrow keys move focus through the sequence, and Home/End focus the first/last milestone. Selection has a visible red ring and an accessible announcement.

For GitHub Pages, publish the repository root using the desired branch. All asset paths are relative, so project subpaths work. No deployment or push has been performed.

## Verification

- Clicked all eight milestones at 1440px and 390px; verified matching panel headings and selected states.
- Activated all eight by keyboard at both widths; checked arrow keys and Home/End.
- Verified the mobile panel belongs to the selected item, only one item is expanded, and no horizontal overflow occurs at 390px.
- Originally verified initial New Passives selection (the default is now Tutorial), hidden unconfigured Discord link, and no browser console errors.
- `node --check roadmap.js` and `git diff --check`.

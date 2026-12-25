/* EDIT THIS BLOCK to update content. Descriptions: Roadmap 2.png.
 * Planned is an editorial default from Layout.png, not a release confirmation.
 * Leave discordUrl empty to hide the invitation until a real invite is available. */
const ROADMAP = {
    title: 'V1 Improvements', updated: '2026-12-02', discordUrl: 'https://discord.gg/82A5VxfG6V', initialMilestone: 'tutorial',
    categories: {
        combat: { label: 'Combat', color: '#617b54', icon: 'swords' },
        progression: { label: 'Progression', color: '#80568e', icon: 'ranks' },
        enchantments: { label: 'Enchantments', color: '#bd8b2d', icon: 'cards' },
        status: { label: 'Status', color: '#aa5963', icon: 'heart' },
        mechanic: { label: 'Mechanic', color: '#587b8b', icon: 'gear' }
    },
    milestones: [
        { id: 'tutorial', title: 'Tutorial', category: 'combat', status: 'Completed', effects: [{ title: 'Learn the essentials', description: 'Learn attacks, dashes and abilities.' }] },
        { id: 'game-volume', title: 'Game Volume', category: 'progression', status: 'Completed', effects: [{ title: 'Game volume', description: 'Music, SFX and Ambient volume' }] },
        { id: 'parry', title: 'Parry', category: 'mechanic', status: 'Completed', effects: [{ title: 'Time your defense', description: 'Time your defense against an incoming hit.' }] },
        { id: 'launch', title: 'Launch Enemies', category: 'mechanic', status: 'Canceled', effects: [{ title: 'Take the fight airborne', description: 'Attacks and abilities can launch enemies in any direction. Airborne enemies cannot fight back; follow-up hits keep them aloft briefly.' }] },
        { id: 'luck', title: 'Luck', category: 'status', status: 'Completed', effects: [{ title: 'Higher-tier enchantments', description: 'Increases the chance of higher-tier enchantments.' }, { title: 'Clearer stat descriptions', description: 'Updated stat enchantment descriptions.' }] },
        { id: 'combo-ranks', title: 'Combo Ranks', category: 'progression', status: 'Completed', effects: [{ title: 'Make every hit count', description: 'Hit counter and combo ranks: D, C, B, A, S.' }] },
        {
            id: 'new-passives', title: 'New Passives', category: 'enchantments', status: 'Completed', effects: [
                { title: 'Combo Lightning', image: 'assets/combo-lightning.png', type: 'Passive', description: 'Hit the same target three times with attacks or abilities to call down lightning for magic damage. 15s cooldown.' },
                { title: 'Golden Flourish', image: 'assets/golden-flourish.png', type: 'Passive', description: 'Reach S rank to gain gold. 10s cooldown.' },
                { title: 'Perfect Riposte', image: 'assets/perfect-riposte.png', type: 'Passive', description: 'Your next attack after a successful parry is a guaranteed critical strike. If the attack would already deal critical damage, half of the damage is converted into true damage.' }
            ]
        },
        { id: 'earthbender', title: 'Earthbender', category: 'enchantments', status: 'Completed', effects: [{ title: 'Earthbender', image: 'assets/earthbender.png', type: 'Active', description: 'Raise a boulder for physical damage. Strike it to launch it forward, dealing physical damage to every target in its path.' }] },
        { id: 'wildfire-rhythm', title: 'Wildfire Rhythm', category: 'enchantments', status: 'In Progress', effects: [{ title: 'Wildfire Rhythm', image: 'assets/wildfire-rhythm.png', type: 'Legendary Fireball Blessing', description: 'Cast one extra Fireball, plus one more for every 20 bonus Attack Speed.' }] }
    ]
};
// Presentation only below this line.
const ICONS = {
    cards: '<rect x="11" y="7" width="13" height="23" rx="2"/><path d="m8 27-5-1a2 2 0 0 1-1-2L6 5a2 2 0 0 1 2-1l7 1m11 2 3 1a2 2 0 0 1 2 2l1 18a2 2 0 0 1-2 2l-3 1M17.5 13l3.5 5-3.5 5-3.5-5Z"/>',
    heart: '<path d="M17 29 5 17C-3 8 9-1 17 9 25-1 37 8 29 17Z"/>',
    gear: '<path d="m13 3 1-2h6l1 5 3 2 5-1 3 5-3 4v3l3 4-3 5-5-1-3 2-1 4h-6l-1-4-3-2-5 1-3-5 3-4v-3l-3-4 3-5 5 1 3-2Z"/><circle cx="17" cy="17" r="6"/>',
    swords: '<path d="m7 5 22 22M5 5l2 7 5-5Zm20 0L5 27m24-22-2 7-5-5M5 22l7 7m10-2 5-5M4 30l4-4m18 0 4 4"/>',
    shield: '<path d="M16 3c4 3 8 3 11 3v10c0 7-7 12-11 15C12 28 5 23 5 16V6c3 0 7 0 11-3Zm0 0v27"/>',
    launch: '<path d="M6 29V13m-4 4 4-6 4 6m6 12V5m-4 5 4-7 4 7m6 19V13m-4 4 4-6 4 6"/>',
    dice: '<path d="m16 2 13 7v16l-13 7-13-7V9Zm0 14v16M3 9l13 7 13-7M10 7l5 3m7-1h.1M8 17h.1m3 8h.1m10-6h.1m4 4h.1"/>',
    ranks: '<path d="M4 29V20h4v9m6 0V15h4v14m6 0V8h4v21M3 15 14 9l6 1 9-8m-7 0h7v6"/>',
    lotus: '<path d="M16 28C3 24 1 16 3 11c7 0 12 6 13 17Zm0 0c13-4 15-12 13-17-7 0-12 6-13 17Zm0-24c-9 9-8 16 0 24 8-8 9-15 0-24ZM3 29h26"/>',
    lightning: '<path d="m21 1-17 18h11l-4 14 18-20H18Z" fill="currentColor" stroke="none"/>',
    coins: '<ellipse cx="11" cy="19" rx="9" ry="4"/><path d="M2 19v8c0 6 18 6 18 0v-8M2 23c0 6 18 6 18 0"/><ellipse cx="23" cy="8" rx="8" ry="4"/><path d="M15 8v5c0 5 16 5 16 0V8"/>',
    earth: '<path d="m2 29 5-13 6-3 4 16m-7 0 5-24 7-3 5 27m-7 0 5-11 5 3 2 8M7 16l3 5m5-16 5 6v13"/>',
    fire: '<path d="M17 2c3 9-4 10 2 16 3-2 4-6 4-8 12 14 7 22-7 22C3 32-2 22 7 12c-1 6 2 8 4 9 5-7 0-10 6-19Z"/><path d="M16 20c5 5 5 8 0 11-5-3-4-6 0-11Z"/>'
};
function icon(name) { return `<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.lotus}</svg>`; }
function el(tag, className, text) { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; }
const list = document.querySelector('#milestones');
const details = document.querySelector('#details');
const mobile = window.matchMedia('(max-width: 760px)');
let selectedId = ROADMAP.initialMilestone;
document.querySelector('#roadmap-title').textContent = ROADMAP.title;
const date = document.querySelector('#updated');
date.dateTime = ROADMAP.updated;
date.textContent = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${ROADMAP.updated}T00:00:00Z`));
if (ROADMAP.discordUrl) { const link = document.querySelector('#discord'); link.href = ROADMAP.discordUrl; link.hidden = false; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
for (const category of Object.values(ROADMAP.categories)) {
    const item = el('li'); const badge = el('span', 'category-icon'); badge.style.backgroundColor = category.color; badge.innerHTML = icon(category.icon); item.append(badge, document.createTextNode(category.label)); document.querySelector('#legend').append(item);
}
const TRAIL_COLUMNS = 4;
function milestonePosition(index) {
    const row = Math.floor(index / TRAIL_COLUMNS);
    const offset = index % TRAIL_COLUMNS;
    return { row: row + 1, column: row % 2 === 0 ? offset + 1 : TRAIL_COLUMNS - offset };
}
ROADMAP.milestones.forEach((milestone, index) => {
    const item = el('li', 'milestone'); item.dataset.id = milestone.id;
    item.dataset.state = statusKey(milestone.status);
    const position = milestonePosition(index);
    item.style.setProperty('--column', position.column);
    item.style.setProperty('--row', position.row);
    const button = el('button', 'milestone-button'); button.type = 'button'; button.id = `milestone-${milestone.id}`; button.setAttribute('aria-controls', 'details');
    button.setAttribute('aria-label', `${index + 1} ${milestone.title}, ${milestone.status}`);
    button.title = `${milestone.title} — ${milestone.status}`;
    const badge = el('span', 'category-icon'); badge.style.backgroundColor = ROADMAP.categories[milestone.category].color; badge.innerHTML = icon(ROADMAP.categories[milestone.category].icon);
    button.append(el('span', 'number', String(index + 1)), badge, el('span', 'milestone-title', milestone.title));
    button.addEventListener('click', () => selectMilestone(milestone.id, true));
    button.addEventListener('keydown', event => {
        let next; const count = ROADMAP.milestones.length;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count;
        if (event.key === 'Home') next = 0; if (event.key === 'End') next = count - 1;
        if (next !== undefined) { event.preventDefault(); list.children[next].querySelector('button').focus(); }
    }); item.append(button); list.append(item);
});
function placeDetails() { const parent = mobile.matches ? [...list.children].find(item => item.dataset.id === selectedId) : document.querySelector('#desktop-details'); parent.append(details); }
function statusKey(status) { return status.trim().toLowerCase().replace(/\s+/g, '-'); }
function selectMilestone(id, announce = false) {
    const milestone = ROADMAP.milestones.find(item => item.id === id) || ROADMAP.milestones[0]; selectedId = milestone.id;
    details.dataset.state = statusKey(milestone.status);
    for (const item of list.children) { const selected = item.dataset.id === selectedId; item.classList.toggle('selected', selected); item.querySelector('button').setAttribute('aria-expanded', String(selected)); }
    details.replaceChildren(); details.append(el('p', 'eyebrow', ROADMAP.categories[milestone.category].label));
    const heading = el('h2', '', milestone.title); heading.id = 'detail-title'; details.append(heading, el('span', 'status', milestone.status));
    const effects = el('ul', 'effects');
    milestone.effects.forEach(effect => {
        const row = el('li', 'effect');
        if (effect.image) {
            const graphic = el('span', 'effect-icon effect-art');
            const sprite = el('img');
            sprite.src = effect.image;
            sprite.alt = ''; // The adjacent heading already names the ability.
            sprite.width = 512;
            sprite.height = 512;
            graphic.append(sprite);
            row.append(graphic);
        }
        const copy = el('div');
        copy.append(el('h3', '', effect.title));
        if (effect.type) copy.append(el('p', 'effect-type', effect.type));
        copy.append(el('p', 'effect-description', effect.description));
        row.append(copy);
        effects.append(row);
    });
    details.append(effects); placeDetails();
    if (announce) document.querySelector('#announcement').textContent = `${milestone.title} selected. ${milestone.status}. Details ${mobile.matches ? 'below' : 'in the right panel'}.`;
}
mobile.addEventListener('change', placeDetails);
selectMilestone(selectedId);

// Progress is derived from statuses, never from the selected milestone.
function progressEndpoints(statuses) {
    const states = statuses.map(status => status.trim().toLowerCase());
    let completed = -1;
    while (states[completed + 1] === 'completed') completed++;
    return { completed, active: states.lastIndexOf('in progress') };
}

const trail = document.querySelector('.ink-path');
// Keep the ink filter; build paths from the actual number centers at each size.
trail.querySelectorAll(':scope > path').forEach(path => path.remove());
const trailPaths = ['base', 'active', 'completed'].map(kind => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('class', `trail-${kind}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('filter', 'url(#rough)');
    trail.append(path);
    return path;
});
function updateTrail() {
    const bounds = list.getBoundingClientRect();
    const centers = [...list.querySelectorAll('.number')].map(number => {
        const rect = number.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
    });
    if (!bounds.width || !centers.length) return;
    trail.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    const filter = trail.querySelector('#rough');
    filter.setAttribute('filterUnits', 'userSpaceOnUse');
    filter.setAttribute('x', '-10');
    filter.setAttribute('y', '-10');
    filter.setAttribute('width', bounds.width + 20);
    filter.setAttribute('height', bounds.height + 20);
    const first = centers[0];
    let path = mobile.matches ? `M${first.x} ${Math.max(0, first.y - 35)}` : `M12 ${first.y + 5}`;
    const prefixes = centers.map((point, index) => {
        if (!mobile.matches && index > 0 && index % TRAIL_COLUMNS === 0) {
            const previous = centers[index - 1];
            const row = Math.floor(index / TRAIL_COLUMNS);
            const turn = row % 2 === 1 ? bounds.width - 7 : 7;
            path += ` C${turn} ${previous.y} ${turn} ${point.y} ${point.x} ${point.y}`;
        } else {
            path += ` L${point.x} ${point.y}`;
        }
        return path;
    });
    const last = centers.at(-1);
    const lastRow = Math.floor((centers.length - 1) / TRAIL_COLUMNS);
    const direction = lastRow % 2 === 0 ? 1 : -1;
    // A short outgoing stroke follows the last row, including partial rows.
    const tailX = Math.max(12, Math.min(bounds.width - 12, last.x + direction * 70));
    const tail = mobile.matches ? ` L${last.x} ${last.y + 30}` : ` Q${tailX} ${last.y} ${tailX} ${Math.min(bounds.height - 5, last.y + 65)}`;
    const { completed, active } = progressEndpoints(ROADMAP.milestones.map(item => item.status));
    trailPaths[0].setAttribute('d', path + tail);
    trailPaths[1].setAttribute('d', active > completed ? prefixes[active] : '');
    trailPaths[2].setAttribute('d', completed >= 0 ? prefixes[completed] : '');
}
// Opening mobile details changes the distance between milestones.
new ResizeObserver(updateTrail).observe(list);
window.addEventListener('resize', updateTrail);
updateTrail();

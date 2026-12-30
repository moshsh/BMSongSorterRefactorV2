const KEY = "bm-sorter-v1";
const $ = id => document.getElementById(id);
const byId = new Map(SONGS.map(s => [s.id, s]));
let state = null, undo = [];

const idsFor = names => SONGS.filter(s => names.includes(s.album)).map(s => s.id);

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}
function load() {
    try {
        const s = JSON.parse(localStorage.getItem(KEY));
        if (!s) return null;
        // Drop removed songs, then queue any added since the last visit.
        const known = [...s.sorted, ...s.queue];
        if (known.some(id => !byId.has(id))) return null;
        Sorter.add(s, shuffle(idsFor(s.categories).filter(id => !known.includes(id))));
        return s;
    } catch (e) { return null; }
}
const HEADINGS = {
    select: ["BABYMETAL Song Sorter", "天下一メタル武道会"],
    sort: ["天下一メタル武道会", "天下メタル対決"],
    results: ["天下一メタル武道会", "天下メタル結果"]
};
function show(view) {
    for (const v in HEADINGS) $(v).hidden = v !== view;
    [$("title").textContent, $("subtitle").textContent] = HEADINGS[view];
    document.title = HEADINGS[view][0];
    window.scrollTo(0, 0);
}
function render() {
    const pair = Sorter.pair(state);
    if (!pair) return results();
    show("sort");
    ["left", "right"].forEach((side, i) => {
        const song = byId.get(pair[i]);
        $(side + "-name").textContent = song.name;
        $(side + "-img").src = song.image;
        $(side + "-img").alt = song.name;
    });
    const total = state.sorted.length + state.queue.length;
    $("progress").textContent = `${state.sorted.length} of ${total} songs ranked`;
    $("undo").disabled = !undo.length;
}
function results() {
    show("results");
    const songs = state.sorted.map(id => byId.get(id));
    $("results-data").textContent = JSON.stringify(songs);
    const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text ?? "" });
    const top = songs.length >= 3 ? 3 : 0;
    $("podium").replaceChildren(...(top ? [1, 0, 2] : []).map(i => {
        const box = el("div", "top-result " + ["first", "second", "third"][i] + "-place");
        const button = el("div", "card-button");
        button.innerHTML = '<hover-tilt tilt-factor="1.3" scale-factor="1.05"><div class="card result-card"><img></div></hover-tilt>';
        Object.assign(button.querySelector("img"), { src: songs[i].image, alt: songs[i].name });
        const info = el("div", "song-info");
        info.append(el("h2", "", songs[i].name));
        const block = el("div", "podium-block");
        block.append(el("div", "podium-number", i + 1));
        box.append(button, info, block);
        return box;
    }));
    $("ranking").replaceChildren(...songs.slice(top).map((s, i) => {
        const item = el("div", "result-grid-item");
        item.style.backgroundImage = `url("${s.image}")`;
        item.append(el("div", "rank", i + top + 1), el("div", "song-name", s.name));
        return item;
    }));
}
function choose(leftWins) {
    undo.push(JSON.stringify(state));
    Sorter.choose(state, leftWins);
    save();
    render();
}
function home() {
    show("select");
    $("resume").hidden = !state;
}

const ROW = 5;
for (let start = 0; start < ALBUMS.length; start += ROW) {
    const row = document.createElement("div");
    row.className = "card-row";
    row.innerHTML = '<input class="row-select" type="checkbox" aria-label="Select row"><div class="row-cards"></div>';
    for (const album of ALBUMS.slice(start, start + ROW)) {
        const tilt = document.createElement("hover-tilt");
        tilt.setAttribute("tilt-factor", "1.3");
        tilt.setAttribute("scale-factor", "1.1");
        tilt.innerHTML = '<div class="card" role="button" tabindex="0"><img><div class="card-name"></div></div>';
        const card = tilt.firstChild;
        card.dataset.category = album.name;
        card.querySelector("img").src = album.image;
        card.querySelector("img").alt = album.name;
        card.querySelector(".card-name").textContent = album.name;
        card.onclick = () => card.classList.toggle("selected");
        card.onkeydown = e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.click();
            }
        };
        row.lastChild.append(tilt);
    }
    row.firstChild.onchange = e => row.querySelectorAll(".card").forEach(c => c.classList.toggle("selected", e.target.checked));
    $("albums").append(row);
}
$("start").onclick = () => {
    const categories = [...document.querySelectorAll(".card.selected")].map(c => c.dataset.category);
    if (!categories.length) return alert("Select at least one category!");
    if (state && !confirm("This replaces your saved ranking. Start again?")) return;
    state = { categories, ...Sorter.create(shuffle(idsFor(categories))) };
    undo = [];
    save();
    render();
};
$("resume").onclick = render;
$("left-card").onclick = () => choose(true);
$("right-card").onclick = () => choose(false);
$("undo").onclick = () => {
    state = JSON.parse(undo.pop());
    save();
    render();
};
for (const b of document.querySelectorAll(".home")) b.onclick = home;

state = load();
home();

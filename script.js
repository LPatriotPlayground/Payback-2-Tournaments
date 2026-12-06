/* ============================================================
   EDIT YOUR TOURNAMENTS HERE. Visitors can only view them.
   Fields: name, time, mode, prize, players, location, notes

   TIME FORMAT: "YYYY-MM-DDTHH:MM:00Z" is 24-hour time in UTC.
   To use another zone, replace the Z with an offset, e.g.
   "2026-12-12T20:00:00-05:00" = 8:00 PM New York (winter).
   Every visitor sees it converted to their own time zone.
   ============================================================ */
const TOURNAMENTS = [
  { name: "Cup o' Singles - Final", time: "2026-12-06, 13:15 EEST", mode: "Race", prize: "Special role", players: "2", location: "Various tracks", notes: "The final of Cup o' Singles, best of 5 series." },
  { name: "Endurance Derby - The 3rd Edition", time: "2026-12-12, 13:30 EEST", mode: "Race", prize: "Special role", players: "4", location: "Various tracks", notes: "12 rounds, 1 in each map." },
  { name: "2026 Payback Merrython", time: "2026-12-25 16:00 EEST", mode: "Race", prize: "None", players: "6", location: "Destra City, Red Light District", notes: "10 lap on-foot race to celebrate Christmas." },
  { name: "2026 Payback Merrython - Afterparty", time: "2026-12-25, 16:25 EEST", mode: "None", prize: "None", players: "4", location: "None", notes: "Afterparty of the merrython. Roblox, Among Us, and more." }
]

const FIELDS = [
  ["mode", "Mode"], ["prize", "Prize"], ["players", "Players"],
  ["location", "Location"], ["notes", "Rules and notes"]
];
function fmtTime(s) {
  const d = new Date(s);
  if (isNaN(d)) return s; // not a date: show the text as written
  return d.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
}
const $ = (id) => document.getElementById(id);

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

$("grid").innerHTML = TOURNAMENTS.map((t, i) => `
  <button class="card n${i % 5}" data-i="${i}">
    <h2>${esc(t.name)}</h2>
    <p class="time">${esc(fmtTime(t.time))}</p>
  </button>`).join("");

function openCard(i) {
  const t = TOURNAMENTS[i];
  $("modal").className = "modal n" + (i % 5);
  $("modal-body").innerHTML = `<h2 id="m-title">${esc(t.name)}</h2><p class="time">${esc(fmtTime(t.time))}</p>
    <dl>${FIELDS.map(([k, label]) => `<dt>${label}</dt><dd>${esc(t[k])}</dd>`).join("")}</dl>`;
  $("overlay").hidden = false;
  $("close").focus();
}
function closeModal() { $("overlay").hidden = true; }

$("grid").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openCard(Number(card.dataset.i));
});
$("close").addEventListener("click", closeModal);
$("overlay").addEventListener("click", (e) => { if (e.target === $("overlay")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("overlay").hidden) closeModal(); });

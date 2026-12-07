const D = window.DATA, P = D.people;
const WD = "日月火水木金土";
const dt = s => new Date(s + "T00:00:00");
const md = s => `${dt(s).getMonth() + 1}/${dt(s).getDate()}`;
const wd = s => WD[dt(s).getDay()];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const other = f => (f === "me" ? "them" : "me");
const $ = s => document.querySelector(s);
// 日付ごとに束ねる
const byDay = () => D.events.reduce((a, e) => ((a.at(-1)?.d === e.d ? a.at(-1).list : (a.push({ d: e.d, list: [] }), a.at(-1).list)).push(e), a), []);
const summaryHTML = () => D.summary.map(r => `<div class="kv${r.hi ? " hi" : ""}"><dt>${esc(r.k)}</dt><dd>${esc(r.v)}${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</dd></div>`).join("");
document.title = `${P.them.short}とのやりとり | ${D.subject}`;

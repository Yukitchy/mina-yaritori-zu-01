/* 5案共通の小道具。data.js の後に読む */
(function () {
  var D = window.YARITORI;
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var dt = function (d) { return new Date(d + "T00:00:00"); };
  window.K = {
    D: D,
    esc: esc,
    md: function (d) { var x = dt(d); return (x.getMonth() + 1) + "/" + x.getDate(); },
    wd: function (d) { return "日月火水木金土"[dt(d).getDay()]; },
    jp: function (d) { var x = dt(d); return (x.getMonth() + 1) + "月" + x.getDate() + "日"; },
    from: function (e) { return e.from === "me" ? D.me : D.them; },
    to:   function (e) { return e.from === "me" ? D.them : D.me; },
    byDate: function () {
      var out = [];
      D.events.forEach(function (e) {
        var last = out[out.length - 1];
        if (!last || last.date !== e.date) out.push(last = { date: e.date, items: [] });
        last.items.push(e);
      });
      return out;
    },
    $: function (id, html) { document.getElementById(id).innerHTML = html; }
  };
  document.title = D.title + "｜やりとり図";
})();

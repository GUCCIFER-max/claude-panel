// Spike: does our own "#d=..." survive when Telegram opens the Mini App? Shows facts only, never initData values.
(function () {
  var out = document.getElementById("out");
  var lines = [];
  var hash = location.hash || "";
  lines.push("hash length: " + hash.length);
  var m = /(?:^#|&)d=([A-Za-z0-9_-]+)/.exec(hash);
  if (m) {
    try {
      var json = decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))));
      lines.push("d OK: " + json);
    } catch (e) {
      lines.push("d found, decode failed: " + e.message);
    }
  } else {
    lines.push("d NOT found");
  }
  var keys = hash.replace(/^#/, "").split("&").map(function (p) { return p.split("=")[0]; });
  lines.push("hash keys: " + keys.join(", "));
  lines.push("search keys: " + (location.search || "(none)").replace(/=[^&]*/g, ""));
  var tg = window.Telegram && window.Telegram.WebApp;
  lines.push("WebApp: " + (tg ? "yes, v" + tg.version + ", " + tg.platform : "no"));
  out.textContent = lines.join("\n");
  document.getElementById("send").addEventListener("click", function () {
    if (tg) tg.sendData(JSON.stringify({ v: 0, spike: true, dOk: !!m }));
  });
  if (tg) tg.ready();
})();

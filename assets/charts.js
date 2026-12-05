/* Line graphs: each <section class="graph"> holds a .fig box and a data table.
   The graph is drawn from the table, so editing the table's numbers updates the graph.
   Table rows: first row = Adlai, second row = the peer group. data-format on the table: num, money, or pct. */
(function () {
  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
  var nice = function (v) { var e = Math.pow(10, Math.floor(Math.log10(v))), r = v / e; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * e; };
  var parse = function (t) { return parseFloat(String(t).replace(/[$,%\s]/g, "")); };
  function fmt(kind, v, axis) {
    if (kind === "money") return "$" + (axis ? Math.round(v) : v.toFixed(2));
    if (kind === "pct") return (axis ? Math.round(v) : v.toFixed(1)) + "%";
    if (axis && v >= 1000) return (v / 1000).toLocaleString("en-US") + "k";
    return Math.round(v).toLocaleString("en-US");
  }
  function draw(sec) {
    var fig = sec.querySelector(".fig"), table = sec.querySelector("table");
    if (!fig || !table) return;
    var kind = table.getAttribute("data-format") || "num";
    var years = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); }).slice(1);
    var rows = table.querySelectorAll("tbody tr");
    var A = Array.prototype.map.call(rows[0].querySelectorAll("td"), function (td) { return parse(td.textContent); });
    var Pr = Array.prototype.map.call(rows[1].querySelectorAll("td"), function (td) { return parse(td.textContent); });
    var peerName = rows[1].querySelector("th").textContent.trim();
    var W = fig.clientWidth, H = fig.clientHeight; if (!W) return;
    var ad = css("--adl"), pe = css("--peer"), gr = css("--line"), bg = css("--bg");
    var n = years.length, narrow = W < 520, ml = narrow ? 50 : 64, mr = narrow ? 14 : 64, mt = 12, mb = 30;
    var max = Math.max.apply(null, A.concat(Pr)), top = kind === "pct" ? 100 : nice(max / 4) * 4, step = top / 4;
    var X = function (i) { return ml + i * (W - ml - mr) / (n - 1); }, Y = function (v) { return mt + (1 - v / top) * (H - mt - mb); };
    var s = '<svg role="img" aria-label="Line graph of ' + sec.getAttribute("data-name") + ', Adlai and ' + peerName.toLowerCase() + ', ' + years[0] + ' to ' + years[n - 1] + '. The table below lists every value.">';
    for (var k = 0; k <= 4; k++) { var v = step * k; s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + gr + '"/><text x="' + (ml - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + fmt(kind, v, true) + '</text>'; }
    years.forEach(function (y, i) { if (!narrow || i % 2 === 0) s += '<text x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + y + '</text>'; });
    var path = function (a) { return a.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join(""); };
    s += '<path d="' + path(Pr) + '" fill="none" stroke="' + pe + '" stroke-width="2.5" stroke-dasharray="7 5"/>';
    s += '<path d="' + path(A) + '" fill="none" stroke="' + ad + '" stroke-width="3"/>';
    s += Pr.map(function (v, i) { return '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="4" fill="' + pe + '" stroke="' + bg + '" stroke-width="2"/>'; }).join("");
    s += A.map(function (v, i) { return '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="5" fill="' + ad + '" stroke="' + bg + '" stroke-width="2"/>'; }).join("");
    if (!narrow) {
      var ya = Y(A[n - 1]) + 4, yp = Y(Pr[n - 1]) + 4;
      if (Math.abs(ya - yp) < 16) { if (ya < yp) { ya -= 8; yp += 8; } else { ya += 8; yp -= 8; } }
      s += '<text x="' + (X(n - 1) + 12) + '" y="' + ya + '" style="fill:' + ad + ';font-weight:600">Adlai</text><text x="' + (X(n - 1) + 12) + '" y="' + yp + '" style="fill:' + pe + ';font-weight:600">Peers</text>';
    }
    s += '<line class="xh" y1="' + mt + '" y2="' + (H - mb) + '" stroke="currentColor" opacity="0"/><rect class="hit" x="' + (ml - 10) + '" y="0" width="' + (W - ml - mr + 20) + '" height="' + H + '" fill="transparent"/></svg>';
    var old = fig.querySelector("svg"); if (old) old.remove();
    fig.insertAdjacentHTML("beforeend", s);
    var tip = fig.querySelector(".tip"), xh = fig.querySelector(".xh"), hit = fig.querySelector(".hit");
    hit.addEventListener("pointermove", function (e) {
      var r = fig.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left - ml) / ((W - ml - mr) / (n - 1)))));
      xh.setAttribute("x1", X(i)); xh.setAttribute("x2", X(i)); xh.setAttribute("opacity", ".3");
      tip.innerHTML = "<b>" + years[i] + "</b><br>Adlai: " + fmt(kind, A[i]) + "<br>" + peerName + ": " + fmt(kind, Pr[i]);
      tip.style.opacity = 1; tip.style.left = Math.min(W - tip.offsetWidth, Math.max(0, X(i) + 12)) + "px";
    });
    hit.addEventListener("pointerleave", function () { tip.style.opacity = 0; xh.setAttribute("opacity", "0"); });
  }
  window.drawGraph = draw;
  var ro = new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target.closest(".graph")); }); });
  document.querySelectorAll(".graph .fig").forEach(function (f) { ro.observe(f); });
})();

/* "Add your current numbers": a student types the 2025 peer figure from their Module 1 table.
   It is added to the table (and so the graph) on their screen only; nothing is saved or sent. */
(function () {
  var parse = function (t) { return parseFloat(String(t).replace(/[$,%\s]/g, "")); };
  function fmt(kind, v) {
    if (kind === "money") return "$" + v.toFixed(2);
    if (kind === "pct") return v.toFixed(1) + "%";
    return Math.round(v).toLocaleString("en-US");
  }
  function redraw(sec) { if (window.drawGraph) window.drawGraph(sec); }
  function clear(table) { table.querySelectorAll(".added").forEach(function (c) { c.remove(); }); }
  document.querySelectorAll("form.addnow").forEach(function (form) {
    var sec = form.closest(".graph"), table = sec.querySelector("table"), kind = table.getAttribute("data-format") || "num";
    var year = form.getAttribute("data-year"), msg = form.querySelector(".msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var a = parse(form.elements.a.value), p = parse(form.elements.p.value);
      if (!(a >= 0) || !(p >= 0)) { msg.textContent = "Type a number in both boxes, such as 145674."; return; }
      clear(table);
      table.querySelector("thead tr").insertAdjacentHTML("beforeend", '<th scope="col" class="added">' + year + '</th>');
      var rows = table.querySelectorAll("tbody tr");
      rows[0].insertAdjacentHTML("beforeend", '<td class="added">' + fmt(kind, a) + '</td>');
      rows[1].insertAdjacentHTML("beforeend", '<td class="added">' + fmt(kind, p) + '</td>');
      msg.textContent = "Added to the graph and the table. This stays on your screen only.";
      redraw(sec);
    });
    form.querySelector(".clear").addEventListener("click", function () { clear(table); form.elements.p.value = ""; msg.textContent = ""; redraw(sec); });
  });
})();

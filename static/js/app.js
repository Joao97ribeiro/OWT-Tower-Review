/* OWT Tower Review page: interactive explorer of the 32 reviewed studies,
   offshore market outlook and tower upscaling shares. Data in data.js. */
(function () {
  var D = window.OWT_DATA;
  if (!D || !window.Plotly) { return; }
  var NAVY = "#294366", RED = "#b02c27", TEAL = "#7cc0cd", GREY = "#8f8f8f", INK = "#333333";
  var CFG = { displayModeBar: false, responsive: true };
  var FONT = { family: "BlinkMacSystemFont, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif", size: 13, color: INK };
  var GROUPS = [
    { key: "on", name: "Onshore towers", color: RED },
    { key: "off", name: "Offshore towers", color: NAVY },
    { key: "fnd", name: "Offshore foundations", color: TEAL }
  ];
  var ORDER = ["capacity", "method", "software", "loads", "constraints", "objective",
               "designVars", "towerType", "model", "dlc", "analysis"];
  var SHORT = { capacity: "Capacity", method: "Method", software: "Software", loads: "Loads",
                constraints: "Constraints", objective: "Objective", designVars: "Design variables",
                towerType: "Tower type", model: "Turbine model", dlc: "DLC", analysis: "Analyses" };

  function base(extra) {
    var l = { font: FONT, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
              hoverlabel: { font: { family: FONT.family, size: 12 } } };
    for (var k in extra) { l[k] = extra[k]; }
    return l;
  }

  function buttons(el, items, active, onClick) {
    el.innerHTML = "";
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.className = "button is-small is-rounded" + (it.key === active ? " is-active" : "");
      b.textContent = it.label;
      b.setAttribute("aria-pressed", it.key === active ? "true" : "false");
      b.addEventListener("click", function () { onClick(it.key); });
      el.appendChild(b);
    });
  }

  /* ---------- 32 studies explorer ---------- */
  var cat = "capacity", grp = "all";
  var catEl = document.getElementById("study-cats"), grpEl = document.getElementById("study-groups");
  var noteEl = document.getElementById("study-note"), plotEl = document.getElementById("study-plot");

  function rowLabel(r) { return r.sub ? r.label + " (" + r.sub + ")" : r.label; }

  function drawStudies() {
    buttons(catEl, ORDER.map(function (k) { return { key: k, label: SHORT[k] }; }), cat,
            function (k) { cat = k; drawStudies(); });
    var g = [{ key: "all", label: "All 32 studies" }].concat(
      GROUPS.map(function (x) { return { key: x.key, label: x.name }; }));
    buttons(grpEl, g, grp, function (k) { grp = k; drawStudies(); });

    var t = D.studies[cat], rows = t.rows.slice();
    var labels = rows.map(rowLabel);
    var traces = [], note = "";
    var shown = GROUPS.filter(function (x) { return grp === "all" || grp === x.key; });
    if (t.towersOnly) {
      shown = shown.filter(function (x) { return x.key !== "fnd"; });
      note = "This table in the paper covers the 25 tower studies only (no foundation column).";
      if (cat === "designVars") { note = "This table covers the 15 tubular steel tower studies only."; }
    }
    if (shown.length === 0) {
      note = "Offshore foundations are not part of this table in the paper; pick another group or category.";
    }
    shown.forEach(function (x) {
      traces.push({
        type: "bar", orientation: "h", name: x.name, y: labels,
        x: rows.map(function (r) { return r[x.key] || 0; }),
        marker: { color: x.color },
        customdata: rows.map(function (r) { return r.total; }),
        hovertemplate: "<b>%{y}</b><br>" + x.name + ": %{x}<br>All groups: %{customdata}<extra></extra>"
      });
    });
    if (grp === "all" && traces.length) {
      traces.push({ type: "scatter", mode: "text", y: labels, x: rows.map(function (r) { return r.total; }),
        text: rows.map(function (r) { return String(r.total); }), textposition: "middle right",
        textfont: { color: INK, size: 12 }, hoverinfo: "skip", showlegend: false });
    }
    noteEl.textContent = note;
    var h = Math.max(300, 34 * labels.length + 120);
    plotEl.style.height = h + "px";
    var maxv = Math.max.apply(null, rows.map(function (r) { return r.total; }));
    Plotly.react(plotEl, traces, base({
      barmode: "stack", height: h,
      margin: { l: 10, r: 30, t: 10, b: 50 },
      xaxis: { title: "Number of studies", rangemode: "tozero", range: [0, maxv * 1.12 + 0.5],
               gridcolor: "#e6e6e6", zeroline: false, dtick: maxv > 12 ? 4 : 1 },
      yaxis: { automargin: true, autorange: "reversed", type: "category" },
      legend: { orientation: "h", x: 0, y: -0.12 + 0 , yanchor: "top" },
      showlegend: traces.length > 1
    }), CFG);
  }

  /* ---------- market outlook ---------- */
  var mview = "offshore", logy = false;
  var mEl = document.getElementById("market-plot"), mBtn = document.getElementById("market-views");
  var logEl = document.getElementById("market-log");

  function pts(arr, name, color, symbol, dash) {
    return { type: "scatter", mode: dash ? "lines+markers" : "markers", name: name,
      x: arr.map(function (p) { return p.year; }), y: arr.map(function (p) { return p.gw; }),
      text: arr.map(function (p) { return p.source; }),
      marker: { color: color, size: 12, symbol: symbol || "circle" },
      line: { color: color, width: 2, dash: dash === true ? "solid" : dash },
      hovertemplate: "<b>%{x}</b>: %{y:,.1f} GW<br>%{text}<extra></extra>" };
  }

  function drawMarket() {
    buttons(mBtn, [{ key: "offshore", label: "Offshore wind" }, { key: "floating", label: "Floating offshore wind" }],
            mview, function (k) { mview = k; drawMarket(); });
    var M = D.market, tr;
    if (mview === "offshore") {
      tr = [pts(M.offshore, "DOE (2023): installed 2022, projected 2028", NAVY, "circle", true),
            pts([M.offshore2032[0]], "BloombergNEF forecast, 2032", RED, "diamond"),
            pts([M.offshore2032[1]], "4C Offshore forecast, 2032", TEAL, "square")];
    } else {
      tr = [pts(M.floatingDOE, "DOE (2023): announced projects", NAVY, "circle", true),
            pts(M.floatingLongTerm, "Long-term projections", RED, "diamond", "dot")];
    }
    Plotly.react(mEl, tr, base({
      height: 380, margin: { l: 60, r: 20, t: 10, b: 50 },
      xaxis: { title: "Year", gridcolor: "#eeeeee", dtick: mview === "offshore" ? 2 : 5 },
      yaxis: { title: "Cumulative capacity (GW)", type: logy ? "log" : "linear",
               gridcolor: "#e6e6e6", rangemode: "tozero" },
      legend: { orientation: "h", x: 0, y: -0.22, yanchor: "top" }
    }), CFG);
  }

  /* ---------- upscaling shares ---------- */
  function drawUpscale() {
    var U = D.upscaling, cats = ["Tower share of mass (%)", "Tower share of cost (%)"];
    var v5 = [U.towerMassShare[0], U.towerCostShare[0]], v20 = [U.towerMassShare[1], U.towerCostShare[1]];
    var tr = [
      { type: "bar", name: U.ratings[0], x: cats, y: v5, marker: { color: GREY },
        text: v5.map(function (v) { return v.toFixed(1) + "%"; }), textposition: "outside",
        hovertemplate: "%{x}<br>5 MW: %{y:.1f}%<extra></extra>" },
      { type: "bar", name: U.ratings[1], x: cats, y: v20, marker: { color: [NAVY, RED] },
        text: v20.map(function (v) { return v.toFixed(1) + "%"; }), textposition: "outside",
        hovertemplate: "%{x}<br>20 MW: %{y:.1f}%<extra></extra>" }
    ];
    Plotly.react(document.getElementById("upscale-plot"), tr, base({
      barmode: "group", height: 380, margin: { l: 55, r: 20, t: 30, b: 50 },
      yaxis: { title: "Share (%)", range: [0, 85], gridcolor: "#e6e6e6" },
      legend: { orientation: "h", x: 0, y: -0.15, yanchor: "top" },
      annotations: [
        // +27.4% and +123%: main.tex lines 1600 and 1620
        { x: cats[0], y: 80, text: "+27.4%", showarrow: false, font: { color: NAVY, size: 14 } },
        { x: cats[1], y: 25, text: "+123%", showarrow: false, font: { color: RED, size: 14 } }
      ]
    }), CFG);
  }

  function init() {
    /* Render each chart when it scrolls into view so it animates in. */
    var lazy = [["study-plot", drawStudies], ["market-plot", drawMarket], ["upscale-plot", drawUpscale]];
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) { return; }
          io.unobserve(e.target);
          e.target.classList.add("plot-in");
          lazy.forEach(function (l) { if (l[0] === e.target.id) { l[1](); } });
        });
      }, { rootMargin: "0px 0px -10% 0px" });
      lazy.forEach(function (l) { io.observe(document.getElementById(l[0])); });
    } else {
      lazy.forEach(function (l) { l[1](); });
    }
    logEl.addEventListener("change", function () { logy = logEl.checked; drawMarket(); });
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); }
  else { init(); }
})();

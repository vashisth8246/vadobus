(function () {
  const DATA = window.VADOBUS_DATA;

  const state = {
    lang: "en",
    tab: "home",          // home | routes | stops | tickets | help
    subscreen: null,      // null | tripResults | routeDetail | stopDetail | activeTicket
    fromStop: "sayajiganj",
    toStop: "ajwa_garden",
    routeFilter: "all",
    routeSearch: "",
    stopSearch: "",
    selectedRouteId: "1",
    routeDetailMode: "live", // live | timetable
    routeDirection: "out",   // out (Sayajiganj -> Terminus) | in (Terminus -> Sayajiganj)
    selectedShift: "morning", // morning | afternoon
    selectedTripIdx: 0,
    selectedStopId: "nizampura_depot",
    ticketRouteId: "5",
    ticketFromIdx: 0,
    ticketToIdx: 18,
    payMethod: "UPI",
    ncmcBalance: 240,
    ticketCount: 1,
    sosTriggered: false,
    grievanceSent: false
  };

  const viewport = document.getElementById("app-viewport");
  function t() {
    return DATA.languages[state.lang];
  }

  function stopLabel(stopObj) {
    if (!stopObj) return "";
    if (state.lang === "gu" && stopObj.nameGu) return stopObj.nameGu;
    return stopObj.name;
  }

  function routeLabel(r) {
    if (state.lang === "gu" && r.lineNameGu) return r.lineNameGu;
    return r.lineName || r.name;
  }

  function routeTextColor(r) {
    return r.id === "2" ? "#241900" : "#fff";
  }

  function routeTag(r) {
    return `<span class="route-badge" style="background:${r.color}; color:${routeTextColor(r)};">${routeLabel(r)}</span>`;
  }

  function calcFare(km) {
    const d = Math.abs(km);
    if (d <= 3) return 5;
    if (d <= 7) return 10;
    if (d <= 12) return 15;
    if (d <= 18) return 20;
    if (d <= 24) return 25;
    return 30;
  }

  function parseMinutes(str) {
    const m = String(str || "").match(/(\d{1,2}):(\d{2})\s*([AP]M)/i);
    if (!m) return null;
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const ap = m[3].toUpperCase();
    if (ap === "PM" && h !== 12) h += 12;
    if (ap === "AM" && h === 12) h = 0;
    return h * 60 + min;
  }

  function crowdBadge(level) {
    const label = t().crowds[level] || level;
    if (level === "low") return `<span class="tag tag-green">● ${label}</span>`;
    if (level === "med") return `<span class="tag tag-amber">● ${label}</span>`;
    return `<span class="tag tag-red">● ${label}</span>`;
  }

  function getStopById(id) {
    return DATA.stops.find((s) => s.id === id) || DATA.stops[0];
  }

  function getRouteById(id) {
    return DATA.routes.find((r) => r.id === id) || DATA.routes[0];
  }

  function getDirectionStops(r, dir) {
    return dir === "out" ? r.stopsOut : r.stopsIn;
  }

  function getShiftTrips(r, shift, dir) {
    return (r.timetables && r.timetables[shift] && r.timetables[shift][dir]) || [];
  }

  function updateChrome() {
    const copy = t();
    document.getElementById("ui-app-title").textContent = copy.appTitle;
    document.getElementById("ui-app-sub").textContent = copy.subtitle;
    document.getElementById("nav-lbl-home").textContent = copy.tabs.home;
    document.getElementById("nav-lbl-routes").textContent = copy.tabs.routes;
    document.getElementById("nav-lbl-stops").textContent = copy.tabs.stops;
    document.getElementById("nav-lbl-tickets").textContent = copy.tabs.tickets;
    document.getElementById("nav-lbl-help").textContent = copy.tabs.help;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderMapSvg() {
    // Schematic of all 6 official corridors radiating from Sayajiganj (170, 122)
    const keyPins = [
      "sayajiganj", "sindhrot_bridge", "gmers_gotri", "nandesari",
      "gsfc_univ", "manjusar_gidc", "sama_talav", "ajwa_garden",
      "airport_circle", "padra", "atladra_mandir", "por_gidc", "makarpura_depot"
    ];

    const pinsMarkup = keyPins
      .map((sid) => {
        const s = getStopById(sid);
        const isHub = sid === "sayajiganj";
        return `
          <g class="map-pin" data-stop="${s.id}" style="cursor:pointer;">
            <circle cx="${s.x}" cy="${s.y}" r="${isHub ? 7 : 4.5}" fill="${isHub ? "#171717" : "#A84408"}" stroke="#fff" stroke-width="1.8" />
            <text x="${s.x}" y="${s.y - 7}" font-size="7" font-weight="800" text-anchor="middle" fill="#171717">${s.name.split("(")[0].split(" ")[0]}</text>
          </g>
        `;
      })
      .join("");

    const lines = DATA.routes
      .map((r) => {
        const pts = r.stopsOut
          .map((st) => {
            const sp = getStopById(st.stopId);
            return `${sp.x},${sp.y}`;
          })
          .join(" ");
        return `<polyline points="${pts}" fill="none" stroke="${r.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.82" />`;
      })
      .join("");

    const busBadges = DATA.routes
      .map((r) => {
        const b = r.activeBuses[0];
        if (!b) return "";
        const st = r.stopsOut[Math.min(b.atStopIndex, r.stopsOut.length - 1)];
        const sp = getStopById(st.stopId);
        return `
          <g transform="translate(${sp.x},${sp.y + 10})" data-open-route="${r.id}" style="cursor:pointer;">
            <rect x="-8" y="-6" width="16" height="11" rx="3" fill="${r.color}" stroke="#fff" stroke-width="1.2" />
            <text x="0" y="2" font-size="7" font-weight="800" fill="${routeTextColor(r)}" text-anchor="middle">${r.id}</text>
          </g>
        `;
      })
      .join("");

    return `
      <svg class="map-svg" viewBox="0 0 360 226" aria-label="Vadodara 6-Corridor PM-eBus Map">
        <rect width="360" height="226" fill="#FFF1E5" />
        <path d="M 176 0 C 168 65, 194 118, 165 170 C 154 195, 158 212, 162 226" fill="none" stroke="#7BAACF" stroke-width="8" opacity="0.65" />
        ${lines}
        ${pinsMarkup}
        ${busBadges}
      </svg>
    `;
  }

  function renderHome() {
    const copy = t();
    const stopOptions = DATA.stops
      .map((s) => `<option value="${s.id}">${stopLabel(s)}</option>`)
      .join("");

    const nearbyStops = ["sayajiganj", "kalaghoda", "bull_circle"].map(getStopById);

    return `
      <div class="card">
        <div class="card-title-row">
          <span class="section-label">🧭 Trip Planner (91 Stops)</span>
          <span class="tag tag-eco">6 Routes</span>
        </div>
        <div class="planner-box">
          <div class="input-row">
            <span class="dot-from"></span>
            <select id="select-from" aria-label="${copy.fromLabel}">${stopOptions}</select>
          </div>
          <div class="input-row">
            <span class="dot-to"></span>
            <select id="select-to" aria-label="${copy.toLabel}">${stopOptions}</select>
          </div>
          <div class="planner-actions">
            <button class="btn-ghost" id="btn-swap-stops" title="Swap stops">⇅</button>
            <button class="btn-primary" id="btn-find-buses">${copy.findBusBtn} →</button>
          </div>
        </div>
      </div>

      <div class="card map-card">
        <div class="map-overlay-top">
          <span class="map-chip">📍 Hub: Sayajiganj (Jan Mahel)</span>
          <span class="map-chip" style="color:#873500;">⚡ 6 Lines</span>
        </div>
        ${renderMapSvg()}
      </div>

      <div class="quick-grid">
        <button class="quick-btn" data-quick="routes">
          <span class="quick-ico" style="background:#FFE5D0;">🚌</span>
          <span>6 Routes</span>
        </button>
        <button class="quick-btn" data-quick="stops">
          <span class="quick-ico" style="background:#FFEADD;">🚏</span>
          <span>91 Stops</span>
        </button>
        <button class="quick-btn" data-quick="tickets">
          <span class="quick-ico" style="background:#FFF0C2;">🎫</span>
          <span>QR Ticket</span>
        </button>
        <button class="quick-btn" data-quick="ncmc">
          <span class="quick-ico" style="background:#FFEADD;">💳</span>
          <span>NCMC ₹${state.ncmcBalance}</span>
        </button>
      </div>

      <div class="card">
        <div class="card-title-row">
          <span class="section-label">📍 ${copy.nearbyTitle}</span>
          <button class="btn-ghost" style="padding:3px 8px; font-size:10.5px;" id="btn-see-all-stops">All 91 Stops</button>
        </div>
        ${nearbyStops
        .map((s) => {
          const firstRoute = getRouteById(s.routes[0]);
          const bus = firstRoute.activeBuses[0];
          return `
              <div class="stop-row" data-open-stop="${s.id}">
                <div>
                  <div style="font-size:12.5px; font-weight:800;">${stopLabel(s)}</div>
                  <div style="font-size:10.5px; color:var(--muted); margin:2px 0 4px;">🚶 ${s.walkMin} min (${s.distanceM} m)</div>
                  <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                    <span style="font-size:10px; font-weight:700;">Next:</span> ${routeTag(firstRoute)}
                    ${s.routes.slice(1).map((rid) => routeTag(getRouteById(rid))).join("")}
                    ${bus ? crowdBadge(bus.crowd) : ""}
                  </div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div style="font-size:14px; font-weight:800; color:var(--green);">${bus ? bus.etaMin + " min" : "6 min"}</div>
                  <div style="font-size:10px; color:var(--muted);">Board ›</div>
                </div>
              </div>
            `;
        })
        .join("")}
      </div>
    `;
  }

  function renderTripResults() {
    const from = getStopById(state.fromStop);
    const to = getStopById(state.toStop);

    const directMatches = [];
    DATA.routes.forEach((r) => {
      ["out", "in"].forEach((dir) => {
        const list = getDirectionStops(r, dir);
        const fIdx = list.findIndex((x) => x.stopId === state.fromStop);
        const tIdx = list.findIndex((x) => x.stopId === state.toStop);
        if (fIdx !== -1 && tIdx !== -1 && fIdx < tIdx) {
          const km = Math.max(0.5, +(list[tIdx].km - list[fIdx].km).toFixed(2));
          const morningTrips = getShiftTrips(r, "morning", dir);
          const afternoonTrips = getShiftTrips(r, "afternoon", dir);
          const sampleRow = morningTrips[0] || [];
          const m1 = parseMinutes(sampleRow[fIdx]);
          const m2 = parseMinutes(sampleRow[tIdx]);
          const dur = m1 !== null && m2 !== null && m2 > m1 ? m2 - m1 : Math.max(4, Math.round(km * 2.7));
          const nextTimes = [
            ...(morningTrips.slice(0, 2).map((row) => row[fIdx])),
            ...(afternoonTrips.slice(0, 2).map((row) => row[fIdx]))
          ].filter(Boolean);
          directMatches.push({ r, dir, fIdx, tIdx, km, dur, fare: calcFare(km), nextTimes });
        }
      });
    });

    // Hub transfer fallback if no direct route connects the two corridors
    let transferHtml = "";
    if (directMatches.length === 0 && state.fromStop !== state.toStop) {
      const leg1Route = DATA.routes.find((r) => r.stopsIn.some((s) => s.stopId === state.fromStop));
      const leg2Route = DATA.routes.find((r) => r.stopsOut.some((s) => s.stopId === state.toStop));
      if (leg1Route && leg2Route) {
        const s1 = leg1Route.stopsIn.find((s) => s.stopId === state.fromStop);
        const km1 = +(leg1Route.totalKm - s1.km).toFixed(2);
        const s2 = leg2Route.stopsOut.find((s) => s.stopId === state.toStop);
        const km2 = +(s2.km).toFixed(2);
        const totalKm = +(km1 + km2).toFixed(2);
        transferHtml = `
          <div class="card" style="border:1.5px solid #A84408; background:#FFEADD;">
            <div class="card-title-row">
              <span class="section-label">🔄 1-Transfer via Sayajiganj Hub</span>
              <span class="tag tag-eco">${totalKm} km · ₹${calcFare(km1) + calcFare(km2)}</span>
            </div>
            <div style="font-size:11.5px; line-height:1.55; color:var(--ink);">
              <strong>First bus:</strong> Board ${routeTag(leg1Route)} at ${stopLabel(from)} → Get off at <strong>Sayajiganj (Jan Mahel)</strong><br/>
              <strong>Next bus:</strong> Change buses to ${routeTag(leg2Route)} → Get off at ${stopLabel(to)}
            </div>
            <div style="display:flex; gap:8px; margin-top:9px;">
              <button class="btn-ghost" style="flex:1; font-size:11px;" data-open-route="${leg1Route.id}">View ${routeLabel(leg1Route)}</button>
              <button class="btn-primary" style="flex:1; font-size:11px;" data-open-route="${leg2Route.id}">View ${routeLabel(leg2Route)}</button>
            </div>
          </div>
        `;
      }
    }

    return `
      <div class="subpage-bar">
        <button class="back-btn" id="btn-back-home">←</button>
        <div>
          <div style="font-size:12.5px; font-weight:800;">${stopLabel(from)} → ${stopLabel(to)}</div>
          <div style="font-size:10.5px; color:var(--muted);">${directMatches.length} direct bus route(s) found</div>
        </div>
      </div>

      ${directMatches
        .map((m) => {
          const bus = m.r.activeBuses[0];
          return `
            <div class="card" style="cursor:pointer;" data-open-route="${m.r.id}" data-open-dir="${m.dir}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  ${routeTag(m.r)}
                  <div>
                    <div style="font-size:12px; font-weight:800;">${m.dir === "out" ? m.r.outLabel : m.r.inLabel}</div>
                    <div style="font-size:10px; color:var(--muted);">${m.r.busSize} · ${m.km} km · ~${m.dur} min ride</div>
                  </div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:14px; font-weight:800; color:var(--green);">${bus ? bus.etaMin + " min" : "8 min"}</div>
                  <div style="font-size:11px; font-weight:800;">₹${m.fare}</div>
                </div>
              </div>
              <div style="font-size:10.5px; color:var(--ink); background:#FFFFFF; padding:6px 8px; border-radius:8px; margin-bottom:7px;">
                <strong>From this stop:</strong> ${m.nextTimes.join(" · ")}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:10.5px; color:var(--muted);">🚶 ${from.walkMin}m walk to stop</span>
                ${bus ? crowdBadge(bus.crowd) : `<span class="tag tag-green">● Seats Available</span>`}
              </div>
            </div>
          `;
        })
        .join("")}
      ${transferHtml}
    `;
  }

  function renderRoutesTab() {
    const filtered = DATA.routes.filter((r) => {
      const matchClass = state.routeFilter === "all" || r.busClass === state.routeFilter;
      const q = state.routeSearch.trim().toLowerCase();
      const matchText =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.lineName.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        (r.nameGu && r.nameGu.includes(q)) ||
        r.stopsOut.some((s) => s.name.toLowerCase().includes(q) || (s.nameGu && s.nameGu.includes(q)));
      return matchClass && matchText;
    });

    return `
      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">🚌 Vadodara 6 e-Bus Lines</div>
        <div class="input-row">
          <span>🔍</span>
          <input id="input-route-search" type="text" value="${state.routeSearch}" placeholder="${t().searchPlaceholder}" />
        </div>
      </div>

      <div class="chips-row">
        <button class="chip-btn ${state.routeFilter === "all" ? "active" : ""}" data-rfilter="all">All (6)</button>
        <button class="chip-btn ${state.routeFilter === "12m" ? "active" : ""}" data-rfilter="12m">12m Standard</button>
        <button class="chip-btn ${state.routeFilter === "9m" ? "active" : ""}" data-rfilter="9m">9m Midi</button>
      </div>

      ${filtered
        .map((r) => {
          const bus = r.activeBuses[0];
          const mCnt = r.timetables.morning.out.length;
          const aCnt = r.timetables.afternoon.out.length;
          return `
            <div class="route-row" data-open-route="${r.id}">
              <div style="display:flex; gap:10px; align-items:center;">
                ${routeTag(r)}
                <div>
                  <div style="font-size:12px; font-weight:800;">${routeLabel(r)}</div>
                  <div style="font-size:10px; color:var(--muted); margin:2px 0;">📏 ${r.totalKm} km · ${r.stopsOut.length} stops · ${mCnt + aCnt} trips/dir</div>
                  <div style="display:flex; gap:5px; flex-wrap:wrap;">
                    <span class="tag tag-slate">${r.firstBus}–${r.lastBus}</span>
                    <span class="tag tag-eco">${r.fareRange}</span>
                  </div>
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div style="font-size:12.5px; font-weight:800; color:var(--green);">${bus ? bus.etaMin + "m" : "10m"}</div>
                <div style="font-size:10px; color:var(--muted);">Timings ›</div>
              </div>
            </div>
          `;
        })
        .join("")}
    `;
  }

  function renderRouteDetail() {
    const r = getRouteById(state.selectedRouteId);
    const dir = state.routeDirection;
    const stopsList = getDirectionStops(r, dir);
    const trips = getShiftTrips(r, state.selectedShift, dir);
    const safeTripIdx = Math.min(state.selectedTripIdx, Math.max(0, trips.length - 1));
    const activeTripRow = trips[safeTripIdx] || [];

    let bodyHtml = "";
    if (state.routeDetailMode === "live") {
      bodyHtml = `
        <div class="card">
          <div class="card-title-row">
            <span class="section-label">📍 Stop-by-Stop Timings</span>
            <select id="sel-trip-shift" class="shift-select" aria-label="Shift">
              <option value="morning" ${state.selectedShift === "morning" ? "selected" : ""}>Morning (${getShiftTrips(r, "morning", dir).length})</option>
              <option value="afternoon" ${state.selectedShift === "afternoon" ? "selected" : ""}>Afternoon (${getShiftTrips(r, "afternoon", dir).length})</option>
            </select>
          </div>
          <div style="display:flex; gap:6px; align-items:center; margin-bottom:8px;">
            <span style="font-size:11px; font-weight:700; color:var(--muted);">Select Trip:</span>
            <select id="sel-trip-idx" class="shift-select" style="flex:1;">
              ${trips
          .map((row, idx) => `<option value="${idx}" ${idx === safeTripIdx ? "selected" : ""}>Trip ${idx + 1}: ${row[0]} → ${row[row.length - 1]}</option>`)
          .join("")}
            </select>
          </div>

          <div class="timeline">
            ${stopsList
          .map((st, idx) => {
            const busHere = r.activeBuses.find((b) => Math.min(b.atStopIndex, stopsList.length - 1) === idx);
            const exactTime = activeTripRow[idx] || "—";
            return `
                  <div class="tl-item" data-open-stop="${st.stopId}" style="cursor:pointer;">
                    <span class="tl-dot"></span>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <div>
                        <div style="font-size:11.5px; font-weight:800;">${idx + 1}. ${stopLabel(st)}</div>
                        <div style="font-size:10px; color:var(--muted);">${st.km} km · Stage Fare: ₹${st.fare}</div>
                      </div>
                      <span class="tag tag-eco" style="flex-shrink:0;">${exactTime}</span>
                    </div>
                  </div>
                  ${busHere
                ? `<div class="tl-bus-marker">
                          <span>🚌 <strong>${busHere.busId}</strong> (${busHere.soc})</span>
                          ${crowdBadge(busHere.crowd)}
                        </div>`
                : ""
              }
                `;
          })
          .join("")}
          </div>
        </div>
      `;
    } else {
      const mTrips = getShiftTrips(r, "morning", dir);
      const aTrips = getShiftTrips(r, "afternoon", dir);
      const activeList = state.selectedShift === "morning" ? mTrips : aTrips;

      bodyHtml = `
        <div class="card">
          <div style="display:flex; gap:6px; margin-bottom:10px;">
            <button class="chip-btn ${state.selectedShift === "morning" ? "active" : ""}" data-shift="morning" style="flex:1;">☀️ Morning (${mTrips.length} Trips)</button>
            <button class="chip-btn ${state.selectedShift === "afternoon" ? "active" : ""}" data-shift="afternoon" style="flex:1;">🌆 Afternoon (${aTrips.length} Trips)</button>
          </div>
          <div style="font-size:10.5px; color:var(--muted); margin-bottom:8px;">
            Tap any trip below to view exact arrival times at all ${stopsList.length} stops:
          </div>
          ${activeList
          .map((row, idx) => {
            const isSel = idx === safeTripIdx;
            return `
                <button class="trip-row-btn ${isSel ? "active" : ""}" data-pick-trip="${idx}">
                  <span><strong>Trip ${idx + 1}</strong> · Dep ${row[0]}</span>
                  <span style="color:var(--eco-dark); font-weight:800;">Arr ${row[row.length - 1]} ›</span>
                </button>
              `;
          })
          .join("")}
        </div>
      `;
    }

    return `
      <div class="subpage-bar">
        <button class="back-btn" id="btn-back-sub">←</button>
        ${routeTag(r)}
        <div>
          <div style="font-size:12.5px; font-weight:800;">${routeLabel(r)}</div>
          <div style="font-size:10px; color:var(--muted);">${r.totalKm} km · ${r.busSize} · ${r.fareRange}</div>
        </div>
      </div>

      <div class="card" style="background:#FFF0E2; border:1px solid #E5B894;">
        <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700;">
          <span>First: ${r.firstBus}</span>
          <span>Every ${r.frequencyMin}m</span>
          <span>Last: ${r.lastBus}</span>
        </div>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button class="chip-btn ${dir === "out" ? "active" : ""}" data-dir="out" style="flex:1;">${r.outLabel}</button>
          <button class="chip-btn ${dir === "in" ? "active" : ""}" data-dir="in" style="flex:1;">${r.inLabel}</button>
        </div>
      </div>

      <div class="chips-row">
        <button class="chip-btn ${state.routeDetailMode === "live" ? "active" : ""}" data-rmode="live">📍 Stops &amp; Trip Times</button>
        <button class="chip-btn ${state.routeDetailMode === "timetable" ? "active" : ""}" data-rmode="timetable">🕒 Full Shift Schedule</button>
        <button class="chip-btn" id="btn-buy-this-route">🎫 Buy Ticket</button>
      </div>

      ${bodyHtml}
    `;
  }

  function renderStopsTab() {
    const q = state.stopSearch.trim().toLowerCase();
    const list = DATA.stops.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.nameGu && s.nameGu.includes(q)) ||
        s.landmark.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q)
    );

    return `
      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">📍 Vadodara Stops Directory (${DATA.stops.length})</div>
        <div class="input-row">
          <span>🔍</span>
          <input id="input-stop-search" type="text" value="${state.stopSearch}" placeholder="Search stop in English or ગુજરાતી (Padra, Ajwa)" />
        </div>
      </div>

      ${list
        .slice(0, 45)
        .map(
          (s) => `
          <div class="stop-row" data-open-stop="${s.id}">
            <div>
              <div style="font-size:12px; font-weight:800;">${stopLabel(s)}</div>
              <div style="font-size:10px; color:var(--muted); margin:2px 0 4px;">${s.landmark} · ${s.zone}</div>
              <div style="display:flex; gap:4px; flex-wrap:wrap;">
                ${s.routes.map((rid) => routeTag(getRouteById(rid))).join("")}
              </div>
            </div>
            <div style="text-align:right; flex-shrink:0;">
              <div style="font-size:11.5px; font-weight:800; color:var(--blue);">${s.walkMin}m</div>
              <div style="font-size:9.5px; color:var(--muted);">Board ›</div>
            </div>
          </div>
        `
        )
        .join("")}
      ${list.length > 45 ? `<div style="text-align:center; font-size:11px; color:var(--muted); padding:6px;">Showing first 45 of ${list.length} stops — type to filter</div>` : ""}
    `;
  }

  function renderStopDetail() {
    const s = getStopById(state.selectedStopId);
    const servingRoutes = s.routes.map((rid) => getRouteById(rid));

    return `
      <div class="subpage-bar">
        <button class="back-btn" id="btn-back-sub">←</button>
        <div>
          <div style="font-size:13px; font-weight:800;">${stopLabel(s)}</div>
          <div style="font-size:10px; color:var(--muted);">${s.landmark}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <span class="section-label">🚏 Stop Amenities</span>
          <span class="tag tag-eco">${s.zone}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:10px;">
          ${s.facilities.map((f) => `<span class="tag tag-slate">✓ ${f}</span>`).join("")}
        </div>
        <button class="btn-primary" style="width:100%;" id="btn-walk-toast">🧭 Walking Guide to Stop</button>
      </div>

      <div class="card">
        <div class="card-title-row">
          <span class="section-label">📺 Scheduled Departures at This Stop</span>
          <span class="tag tag-green">Morning &amp; Afternoon</span>
        </div>
        ${servingRoutes
        .map((r) => {
          const idxOut = r.stopsOut.findIndex((st) => st.stopId === s.id);
          const idxIn = r.stopsIn.findIndex((st) => st.stopId === s.id);
          const mOut = idxOut !== -1 ? getShiftTrips(r, "morning", "out").slice(0, 3).map((row) => row[idxOut]).join(" · ") : "—";
          const aOut = idxOut !== -1 ? getShiftTrips(r, "afternoon", "out").slice(0, 3).map((row) => row[idxOut]).join(" · ") : "—";
          const mIn = idxIn !== -1 ? getShiftTrips(r, "morning", "in").slice(0, 3).map((row) => row[idxIn]).join(" · ") : "";
          return `
              <div class="route-row" style="flex-direction:column; align-items:stretch;" data-open-route="${r.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    ${routeTag(r)}
                    <div>
                      <div style="font-size:11.5px; font-weight:800;">${routeLabel(r)}</div>
                      <div style="font-size:10px; color:var(--muted);">${r.busSize} · ${r.totalKm} km</div>
                    </div>
                  </div>
                  <strong style="font-size:11px; color:var(--eco-dark);">Full Table ›</strong>
                </div>
                <div style="font-size:10px; background:#fff; border:1px solid #D8C7B8; border-radius:8px; padding:6px 8px; line-height:1.5;">
                  <div><strong>${r.outLabel}:</strong> ☀️ ${mOut} | 🌆 ${aOut}</div>
                  ${mIn ? `<div style="color:var(--muted);"><strong>${r.inLabel}:</strong> ☀️ ${mIn}</div>` : ""}
                </div>
              </div>
            `;
        })
        .join("")}
      </div>
    `;
  }

  function renderTicketsTab() {
    const r = getRouteById(state.ticketRouteId);
    const stops = r.stopsOut;
    const fIdx = Math.min(state.ticketFromIdx, stops.length - 1);
    const tIdx = Math.min(state.ticketToIdx, stops.length - 1);
    const fromStop = stops[fIdx] || stops[0];
    const toStop = stops[tIdx] || stops[stops.length - 1];
    const tripKm = Math.max(0.5, +Math.abs(toStop.km - fromStop.km).toFixed(2));
    const singleFare = calcFare(tripKm);
    const totalFare = singleFare * state.ticketCount;

    return `
      <div class="card" style="background:#FFF0E2; color:#202632; border:1px solid #E5B894;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:10px; opacity:0.8;">NATIONAL COMMON MOBILITY CARD</div>
            <div style="font-size:15.5px; font-weight:800; margin-top:2px;">Vadodara NCMC Pass</div>
          </div>
          <span class="tag tag-eco">Tap & Pay</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:end; margin-top:12px;">
          <div>
            <div style="font-size:10px; opacity:0.75;">Available Balance</div>
            <div style="font-size:21px; font-weight:800;">₹${state.ncmcBalance}.00</div>
          </div>
          <button class="btn-ghost" id="btn-topup-ncmc" style="background:#A84408; color:#fff; border:none;">+ Add ₹100</button>
        </div>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">🎫 Mobile QR Ticket (${tripKm} km · ₹${singleFare}/pax)</div>
        <div class="planner-box">
          <div class="input-row">
            <span style="font-size:12px;">🚌</span>
            <select id="ticket-route">
              ${DATA.routes.map((rt) => `<option value="${rt.id}" ${rt.id === state.ticketRouteId ? "selected" : ""}>${routeLabel(rt)}: ${rt.outLabel}</option>`).join("")}
            </select>
          </div>
          <div class="input-row">
            <span class="dot-from"></span>
            <select id="ticket-from">
              ${stops.map((st, i) => `<option value="${i}" ${i === fIdx ? "selected" : ""}>From: ${stopLabel(st)} (${st.km} km)</option>`).join("")}
            </select>
          </div>
          <div class="input-row">
            <span class="dot-to"></span>
            <select id="ticket-to">
              ${stops.map((st, i) => `<option value="${i}" ${i === tIdx ? "selected" : ""}>To: ${stopLabel(st)} (${st.km} km)</option>`).join("")}
            </select>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 2px;">
            <span style="font-size:12px; font-weight:700;">Passengers: ${state.ticketCount}</span>
            <div style="display:flex; gap:6px;">
              <button class="btn-ghost" id="btn-pax-minus" style="padding:3px 10px;">-</button>
              <button class="btn-ghost" id="btn-pax-plus" style="padding:3px 10px;">+</button>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="chip-btn ${state.payMethod === "UPI" ? "active" : ""}" data-pay="UPI" style="flex:1;">Pay via UPI</button>
            <button class="chip-btn ${state.payMethod === "NCMC" ? "active" : ""}" data-pay="NCMC" style="flex:1;">NCMC Wallet</button>
          </div>
          <button class="btn-primary" id="btn-issue-ticket">Pay ₹${totalFare} &amp; Generate QR Ticket →</button>
        </div>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:6px;">🎓 Student &amp; Industrial Worker Passes</div>
        <div style="font-size:11px; color:var(--muted); line-height:1.5;">
          Subsidized monthly passes for MSU, GSFC University, M.K. Amin College (Padra), and GIDC commuters (Nandesari, Manjusar, Por).
        </div>
      </div>
    `;
  }

  function renderActiveTicket() {
    const r = getRouteById(state.ticketRouteId);
    const stops = r.stopsOut;
    const fIdx = Math.min(state.ticketFromIdx, stops.length - 1);
    const tIdx = Math.min(state.ticketToIdx, stops.length - 1);
    const fromStop = stops[fIdx] || stops[0];
    const toStop = stops[tIdx] || stops[stops.length - 1];
    const tripKm = Math.max(0.5, +Math.abs(toStop.km - fromStop.km).toFixed(2));
    const totalFare = calcFare(tripKm) * state.ticketCount;

    return `
      <div class="subpage-bar">
        <button class="back-btn" id="btn-back-sub">←</button>
        <div style="font-size:13px; font-weight:800;">Active Mobile Bus Ticket</div>
      </div>

      <div class="qr-ticket-card">
        <span class="tag tag-green" style="background:#fff; color:#A84408;">✓ VALID · SHOW TO CONDUCTOR</span>
        <h3 style="margin:10px 0 4px; font-size:15.5px;">${routeLabel(r)} · ${r.busSize}</h3>
        <div style="font-size:11.5px; opacity:0.95;">${stopLabel(fromStop)} → ${stopLabel(toStop)} (${tripKm} km)</div>

        <div class="qr-box">
          <svg width="132" height="132" viewBox="0 0 100 100" aria-label="QR Code Ticket">
            <rect width="100" height="100" fill="#fff"/>
            <rect x="6" y="6" width="26" height="26" fill="#171717"/><rect x="11" y="11" width="16" height="16" fill="#fff"/><rect x="15" y="15" width="8" height="8" fill="#171717"/>
            <rect x="68" y="6" width="26" height="26" fill="#171717"/><rect x="73" y="11" width="16" height="16" fill="#fff"/><rect x="77" y="15" width="8" height="8" fill="#171717"/>
            <rect x="6" y="68" width="26" height="26" fill="#171717"/><rect x="11" y="73" width="16" height="16" fill="#fff"/><rect x="15" y="77" width="8" height="8" fill="#171717"/>
            <rect x="40" y="10" width="8" height="8" fill="#171717"/><rect x="52" y="16" width="8" height="12" fill="#171717"/>
            <rect x="40" y="34" width="20" height="8" fill="#171717"/><rect x="14" y="44" width="14" height="8" fill="#171717"/>
            <rect x="38" y="48" width="10" height="14" fill="#171717"/><rect x="58" y="44" width="14" height="14" fill="#171717"/>
            <rect x="78" y="42" width="12" height="16" fill="#171717"/><rect x="42" y="70" width="14" height="10" fill="#171717"/>
            <rect x="64" y="66" width="12" height="12" fill="#171717"/><rect x="78" y="76" width="14" height="16" fill="#171717"/>
          </svg>
        </div>

        <div style="display:flex; justify-content:space-around; font-size:12px; border-top:1px solid rgba(255,255,255,0.25); padding-top:10px;">
          <div><div style="opacity:0.75; font-size:10px;">FARE PAID</div><strong>₹${totalFare} (${state.payMethod})</strong></div>
          <div><div style="opacity:0.75; font-size:10px;">PASSENGERS</div><strong>${state.ticketCount} Adult</strong></div>
          <div><div style="opacity:0.75; font-size:10px;">VALID FOR</div><strong>44:12 min</strong></div>
        </div>
      </div>
    `;
  }

  function renderHelpTab() {
    return `
      <div class="card" style="border:1.5px solid #C88D00; background:#FFF0C2;">
        <div class="card-title-row">
          <span class="section-label" style="color:#553A06;">🚨 Women's Safety &amp; Emergency SOS</span>
          <span class="tag tag-red">112 · VMC Control</span>
        </div>
        <p style="font-size:11.5px; color:#40321D; margin:0 0 10px;">
          Sends your live GPS coordinates, current e-Bus ID, and route to VMC Command Center &amp; emergency contacts.
        </p>
        <button class="btn-primary" id="btn-trigger-sos" style="width:100%; background:#A84408; color:#fff;">
          ${state.sosTriggered ? "✓ SOS Alert Sent to VMC Control Room (112)" : "Hold / Tap for Immediate SOS Alert"}
        </button>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">📝 Commuter Grievance &amp; Lost-Found</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:9px;">
          <span class="tag tag-slate">Bus Skipped Stop</span>
          <span class="tag tag-slate">AC / Display Issue</span>
          <span class="tag tag-slate">Lost Item</span>
          <span class="tag tag-slate">Staff Feedback</span>
        </div>
        <button class="btn-ghost" id="btn-send-grievance" style="width:100%;">
          ${state.grievanceSent ? "✓ Ticket #VMC-4092 Logged (Response < 2 hrs)" : "Report Issue / Helpline (1800-233-0265)"}
        </button>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:6px;">⚡ Vadodara PM-eBus 6-Corridor Summary</div>
        <ul style="margin:0; padding-left:16px; font-size:11px; color:var(--muted); line-height:1.6;">
          ${DATA.routes.map((r) => `<li><strong style="color:${r.color};">${routeLabel(r)}:</strong> ${r.name.replace("Sayajiganj (Jan Mahel) ↔ ", "Sayajiganj ↔ ")} (${r.totalKm} km)</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function render() {
    updateChrome();

    let html = "";
    if (state.subscreen === "tripResults") html = renderTripResults();
    else if (state.subscreen === "routeDetail") html = renderRouteDetail();
    else if (state.subscreen === "stopDetail") html = renderStopDetail();
    else if (state.subscreen === "activeTicket") html = renderActiveTicket();
    else if (state.tab === "home") html = renderHome();
    else if (state.tab === "routes") html = renderRoutesTab();
    else if (state.tab === "stops") html = renderStopsTab();
    else if (state.tab === "tickets") html = renderTicketsTab();
    else if (state.tab === "help") html = renderHelpTab();

    viewport.innerHTML = html;
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    const selFrom = document.getElementById("select-from");
    const selTo = document.getElementById("select-to");
    if (selFrom && selTo) {
      selFrom.value = state.fromStop;
      selTo.value = state.toStop;
      selFrom.onchange = (e) => (state.fromStop = e.target.value);
      selTo.onchange = (e) => (state.toStop = e.target.value);
    }

    const swapBtn = document.getElementById("btn-swap-stops");
    if (swapBtn) {
      swapBtn.onclick = () => {
        [state.fromStop, state.toStop] = [state.toStop, state.fromStop];
        render();
      };
    }

    const findBtn = document.getElementById("btn-find-buses");
    if (findBtn) {
      findBtn.onclick = () => {
        state.subscreen = "tripResults";
        render();
      };
    }

    const seeAllStops = document.getElementById("btn-see-all-stops");
    if (seeAllStops) {
      seeAllStops.onclick = () => {
        state.tab = "stops";
        state.subscreen = null;
        render();
      };
    }

    document.querySelectorAll("[data-quick]").forEach((btn) => {
      btn.onclick = () => {
        const q = btn.dataset.quick;
        state.subscreen = null;
        state.tab = q === "ncmc" ? "tickets" : q;
        render();
      };
    });

    document.querySelectorAll("[data-open-stop], .map-pin").forEach((el) => {
      el.onclick = () => {
        state.selectedStopId = el.dataset.openStop || el.dataset.stop;
        state.subscreen = "stopDetail";
        render();
      };
    });

    document.querySelectorAll("[data-open-route]").forEach((el) => {
      el.onclick = (ev) => {
        ev.stopPropagation();
        state.selectedRouteId = el.dataset.openRoute;
        if (el.dataset.openDir) state.routeDirection = el.dataset.openDir;
        state.selectedTripIdx = 0;
        state.subscreen = "routeDetail";
        render();
      };
    });

    const backHome = document.getElementById("btn-back-home");
    if (backHome) backHome.onclick = () => { state.subscreen = null; render(); };

    const backSub = document.getElementById("btn-back-sub");
    if (backSub) backSub.onclick = () => { state.subscreen = null; render(); };

    const routeSearch = document.getElementById("input-route-search");
    if (routeSearch) {
      routeSearch.oninput = (e) => {
        state.routeSearch = e.target.value;
        render();
        const inp = document.getElementById("input-route-search");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      };
    }

    const stopSearch = document.getElementById("input-stop-search");
    if (stopSearch) {
      stopSearch.oninput = (e) => {
        state.stopSearch = e.target.value;
        render();
        const inp = document.getElementById("input-stop-search");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      };
    }

    document.querySelectorAll("[data-rfilter]").forEach((b) => {
      b.onclick = () => { state.routeFilter = b.dataset.rfilter; render(); };
    });

    document.querySelectorAll("[data-dir]").forEach((b) => {
      b.onclick = () => { state.routeDirection = b.dataset.dir; state.selectedTripIdx = 0; render(); };
    });

    document.querySelectorAll("[data-rmode]").forEach((b) => {
      b.onclick = () => { state.routeDetailMode = b.dataset.rmode; render(); };
    });

    const selShift = document.getElementById("sel-trip-shift");
    if (selShift) {
      selShift.onchange = (e) => {
        state.selectedShift = e.target.value;
        state.selectedTripIdx = 0;
        render();
      };
    }

    const selTripIdx = document.getElementById("sel-trip-idx");
    if (selTripIdx) {
      selTripIdx.onchange = (e) => {
        state.selectedTripIdx = Number(e.target.value);
        render();
      };
    }

    document.querySelectorAll("[data-shift]").forEach((b) => {
      b.onclick = () => { state.selectedShift = b.dataset.shift; state.selectedTripIdx = 0; render(); };
    });

    document.querySelectorAll("[data-pick-trip]").forEach((b) => {
      b.onclick = () => {
        state.selectedTripIdx = Number(b.dataset.pickTrip);
        state.routeDetailMode = "live";
        render();
      };
    });

    const buyRouteBtn = document.getElementById("btn-buy-this-route");
    if (buyRouteBtn) {
      buyRouteBtn.onclick = () => {
        const r = getRouteById(state.selectedRouteId);
        state.ticketRouteId = r.id;
        state.ticketFromIdx = 0;
        state.ticketToIdx = Math.min(8, r.stopsOut.length - 1);
        state.tab = "tickets";
        state.subscreen = null;
        render();
      };
    }

    const ticketRoute = document.getElementById("ticket-route");
    if (ticketRoute) {
      ticketRoute.onchange = (e) => {
        const r = getRouteById(e.target.value);
        state.ticketRouteId = r.id;
        state.ticketFromIdx = 0;
        state.ticketToIdx = Math.min(8, r.stopsOut.length - 1);
        render();
      };
    }

    const ticketFrom = document.getElementById("ticket-from");
    if (ticketFrom) ticketFrom.onchange = (e) => { state.ticketFromIdx = Number(e.target.value); render(); };

    const ticketTo = document.getElementById("ticket-to");
    if (ticketTo) ticketTo.onchange = (e) => { state.ticketToIdx = Number(e.target.value); render(); };

    const paxMinus = document.getElementById("btn-pax-minus");
    if (paxMinus) paxMinus.onclick = () => { state.ticketCount = Math.max(1, state.ticketCount - 1); render(); };

    const paxPlus = document.getElementById("btn-pax-plus");
    if (paxPlus) paxPlus.onclick = () => { state.ticketCount = Math.min(6, state.ticketCount + 1); render(); };

    document.querySelectorAll("[data-pay]").forEach((b) => {
      b.onclick = () => { state.payMethod = b.dataset.pay; render(); };
    });

    const topupBtn = document.getElementById("btn-topup-ncmc");
    if (topupBtn) topupBtn.onclick = () => { state.ncmcBalance += 100; render(); };

    const issueTicketBtn = document.getElementById("btn-issue-ticket");
    if (issueTicketBtn) issueTicketBtn.onclick = () => { state.subscreen = "activeTicket"; render(); };

    const sosBtn = document.getElementById("btn-trigger-sos");
    if (sosBtn) sosBtn.onclick = () => { state.sosTriggered = true; render(); };

    const grvBtn = document.getElementById("btn-send-grievance");
    if (grvBtn) grvBtn.onclick = () => { state.grievanceSent = true; render(); };

    const walkBtn = document.getElementById("btn-walk-toast");
    if (walkBtn) walkBtn.onclick = () => { walkBtn.textContent = "✓ Walking Guide Active"; };
  }

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.onclick = () => { state.tab = btn.dataset.tab; state.subscreen = null; render(); };
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => { state.lang = btn.dataset.lang; render(); };
  });

  document.getElementById("btn-quick-sos").onclick = () => {
    state.tab = "help";
    state.subscreen = null;
    render();
  };

  render();
})();

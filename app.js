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
    ticketCount: 1
  };

  const UI_TEXT = {
    en: {
      tripPlanner:"Trip Planner", routes:"Routes", stops:"Stops", qrTicket:"QR Ticket", lines:"6 Lines", hub:"Hub", allStops:"All 91 Stops", next:"Next:", board:"Board", changeAtHub:"Change bus once at Sayajiganj", changeBusHere:"Change bus here", directRoutesFound:"direct bus route(s) found", fromThisStop:"From this stop:", minRide:"min ride", walkToStop:"walk to stop", seatsAvailable:"Seats Available", timings:"Timings", selectTrip:"Select Trip:", trip:"Trip", morning:"Morning", afternoon:"Afternoon", trips:"Trips", departure:"Dep", arrival:"Arr", stopsAndTimes:"Stops & Trip Times", fullSchedule:"Full Shift Schedule", buyTicket:"Buy Ticket", first:"First", every:"Every", last:"Last", stopDirectory:"Vadodara Stops Directory", searchStops:"Search stop in English or ગુજરાતી (Padra, Ajwa)", showingFirst:"Showing first", of:"of", stopsSuffix:"stops", typeToFilter:"type to filter", stopAmenities:"Stop Amenities", walkingGuide:"Walking Guide to Stop", scheduledDepartures:"Scheduled Departures at This Stop", morningAfternoon:"Morning & Afternoon", fullTable:"Full Table", ncmcTitle:"NATIONAL COMMON MOBILITY CARD", ncmcPass:"Vadodara NCMC Pass", tapPay:"Tap & Pay", availableBalance:"Available Balance", addMoney:"+ Add ₹100", mobileQrTicket:"Mobile QR Ticket", perPassenger:"pax", from:"From", to:"To", passengers:"Passengers", payUpi:"Pay via UPI", ncmcWallet:"NCMC Wallet", payGenerate:"Pay", generateTicket:"Generate QR Ticket", activeTicket:"Active Mobile Bus Ticket", farePaid:"FARE PAID", validFor:"VALID FOR", adult:"Adult", emergency:"Emergency SOS", policeRoom:"Police Control Room", emergencyInstruction:"In an emergency, press the SOS button to call the Police Control Room directly.", callPolice:"Call Police Control Room", corridorSummary:"Vadodara PM-eBus 6-Corridor Summary", noMatchingStops:"No matching stops found", typeStopName:"Type a stop name", showAllStops:"Show all bus stops", towardHub:"toward Sayajiganj", fromHub:"from Sayajiganj", tripsPerDay:"trips/day", morningSchedule:"Morning timetable", afternoonSchedule:"Afternoon timetable"
    },
    hi: {
      tripPlanner:"यात्रा की योजना", routes:"मार्ग", stops:"स्टॉप", qrTicket:"QR टिकट", lines:"6 लाइनें", hub:"केंद्र", allStops:"सभी 91 स्टॉप", next:"अगली बस:", board:"चढ़ें", changeAtHub:"सयाजीगंज में एक बार बस बदलें", changeBusHere:"यहाँ बस बदलें", directRoutesFound:"सीधे बस मार्ग मिले", fromThisStop:"इस स्टॉप से:", minRide:"मिनट की यात्रा", walkToStop:"स्टॉप तक पैदल", seatsAvailable:"सीट उपलब्ध", timings:"समय", selectTrip:"ट्रिप चुनें:", trip:"ट्रिप", morning:"सुबह", afternoon:"दोपहर", trips:"ट्रिप", departure:"प्रस्थान", arrival:"पहुँचने का समय", stopsAndTimes:"स्टॉप और यात्रा समय", fullSchedule:"पूरी समय-सारणी", buyTicket:"टिकट खरीदें", first:"पहली बस", every:"हर", last:"आखिरी बस", stopDirectory:"वडोदरा बस स्टॉप सूची", searchStops:"स्टॉप खोजें (पादरा, आजवा)", showingFirst:"पहले", of:"में से", stopsSuffix:"स्टॉप दिखाए जा रहे हैं", typeToFilter:"खोजने के लिए लिखें", stopAmenities:"स्टॉप की सुविधाएँ", walkingGuide:"स्टॉप तक पैदल मार्ग", scheduledDepartures:"इस स्टॉप से निर्धारित प्रस्थान", morningAfternoon:"सुबह और दोपहर", fullTable:"पूरी समय-सारणी", ncmcTitle:"राष्ट्रीय कॉमन मोबिलिटी कार्ड", ncmcPass:"वडोदरा NCMC पास", tapPay:"टैप करें और भुगतान करें", availableBalance:"उपलब्ध राशि", addMoney:"+ ₹100 जोड़ें", mobileQrTicket:"मोबाइल QR टिकट", perPassenger:"प्रति यात्री", from:"से", to:"तक", passengers:"यात्री", payUpi:"UPI से भुगतान", ncmcWallet:"NCMC वॉलेट", payGenerate:"भुगतान करें", generateTicket:"QR टिकट बनाएँ", activeTicket:"सक्रिय मोबाइल बस टिकट", farePaid:"भुगतान किया गया किराया", validFor:"मान्य अवधि", adult:"वयस्क", emergency:"आपातकालीन SOS", policeRoom:"पुलिस कंट्रोल रूम", emergencyInstruction:"आपात स्थिति में पुलिस कंट्रोल रूम को कॉल करने के लिए SOS बटन दबाएँ।", callPolice:"पुलिस कंट्रोल रूम को कॉल करें", corridorSummary:"वडोदरा PM-eBus के 6 मार्ग", noMatchingStops:"कोई मिलता-जुलता स्टॉप नहीं मिला", typeStopName:"स्टॉप का नाम लिखें", showAllStops:"सभी बस स्टॉप दिखाएँ", towardHub:"सयाजीगंज की ओर", fromHub:"सयाजीगंज से", tripsPerDay:"ट्रिप/दिन", morningSchedule:"सुबह की समय-सारणी", afternoonSchedule:"दोपहर की समय-सारणी"
    },
    gu: {
      tripPlanner:"મુસાફરીનું આયોજન", routes:"રૂટ્સ", stops:"સ્ટોપ્સ", qrTicket:"QR ટિકિટ", lines:"૬ લાઇનો", hub:"કેન્દ્ર", allStops:"બધા ૯૧ સ્ટોપ્સ", next:"આગળની બસ:", board:"બેસો", changeAtHub:"સયાજીગંજ પર એક વાર બસ બદલો", changeBusHere:"અહીં બસ બદલો", directRoutesFound:"સીધા બસ રૂટ મળ્યા", fromThisStop:"આ સ્ટોપથી:", minRide:"મિનિટની મુસાફરી", walkToStop:"સ્ટોપ સુધી ચાલો", seatsAvailable:"સીટ ઉપલબ્ધ", timings:"સમય", selectTrip:"ટ્રિપ પસંદ કરો:", trip:"ટ્રિપ", morning:"સવાર", afternoon:"બપોર", trips:"ટ્રિપ્સ", departure:"ઉપડે", arrival:"પહોંચે", stopsAndTimes:"સ્ટોપ્સ અને ટ્રિપ સમય", fullSchedule:"સંપૂર્ણ સમયપત્રક", buyTicket:"ટિકિટ ખરીદો", first:"પહેલી બસ", every:"દરેક", last:"છેલ્લી બસ", stopDirectory:"વડોદરા બસ સ્ટોપ યાદી", searchStops:"સ્ટોપ શોધો (પાદરા, આજવા)", showingFirst:"પ્રથમ", of:"માંથી", stopsSuffix:"સ્ટોપ્સ દેખાય છે", typeToFilter:"શોધવા લખો", stopAmenities:"સ્ટોપની સુવિધાઓ", walkingGuide:"સ્ટોપ સુધી ચાલવાનો માર્ગ", scheduledDepartures:"આ સ્ટોપથી નિર્ધારિત પ્રસ્થાન", morningAfternoon:"સવાર અને બપોર", fullTable:"સંપૂર્ણ સમયપત્રક", ncmcTitle:"નેશનલ કોમન મોબિલિટી કાર્ડ", ncmcPass:"વડોદરા NCMC પાસ", tapPay:"ટૅપ કરો અને ચૂકવો", availableBalance:"ઉપલબ્ધ બેલેન્સ", addMoney:"+ ₹100 ઉમેરો", mobileQrTicket:"મોબાઇલ QR ટિકિટ", perPassenger:"પ્રતિ મુસાફર", from:"થી", to:"સુધી", passengers:"મુસાફરો", payUpi:"UPI દ્વારા ચૂકવો", ncmcWallet:"NCMC વૉલેટ", payGenerate:"ચૂકવો", generateTicket:"QR ટિકિટ બનાવો", activeTicket:"સક્રિય મોબાઇલ બસ ટિકિટ", farePaid:"ચૂકવેલ ભાડું", validFor:"માન્ય સમય", adult:"પુખ્ત", emergency:"કટોકટી SOS", policeRoom:"પોલીસ કંટ્રોલ રૂમ", emergencyInstruction:"કટોકટીમાં પોલીસ કંટ્રોલ રૂમને કૉલ કરવા SOS બટન દબાવો.", callPolice:"પોલીસ કંટ્રોલ રૂમને કૉલ કરો", corridorSummary:"વડોદરા PM-eBusના ૬ રૂટ", noMatchingStops:"મેળ ખાતા સ્ટોપ મળ્યા નથી", typeStopName:"સ્ટોપનું નામ લખો", showAllStops:"બધા બસ સ્ટોપ બતાવો", towardHub:"સયાજીગંજ તરફ", fromHub:"સયાજીગંજથી", tripsPerDay:"ટ્રિપ/દિવસ", morningSchedule:"સવારનું સમયપત્રક", afternoonSchedule:"બપોરનું સમયપત્રક"
    }
  };

  Object.assign(UI_TEXT.en, {
    allFilter:"All (6)", standardBus:"12m Standard", midiBus:"9m Midi", tripsPerDirection:"trips/dir", routeDirectory:"Vadodara 6 e-Bus Lines", selectShift:"Shift", tripTimes:"Stop-by-Stop Timings", tripNumber:"Trip", morningTrips:"Morning", afternoonTrips:"Afternoon", tapTripHelp:"Tap any trip below to view exact arrival times at all", stopsAt:"stops:", stopDetailTitle:"Stop Amenities", scheduledDeparturesAt:"Scheduled Departures at This Stop", fullTable:"Full Table", ncmcWalletTitle:"Vadodara NCMC Pass", ticketTitle:"Mobile QR Ticket", farePerPassenger:"/pax", passengerCount:"Passengers", farePayment:"Pay", issueTicket:"Generate QR Ticket", ticketValid:"VALID FOR", showToConductor:"SHOW TO CONDUCTOR", fareStage:"Stage Fare", shiftTripCount:"Trips", mapLines:"6 Lines", emergencyTitle:"Emergency SOS", policeRoomTitle:"Police Control Room", callPoliceButton:"Call Police Control Room", corridorTitle:"Vadodara PM-eBus 6-Corridor Summary", showMore:"Showing first", fromPrefix:"From:", toPrefix:"To:", tripDuration:"min ride", stopsLabel:"stops", swapStops:"Swap stops", walkMinutes:"min", fareStatus:"Seats Available"
  });
  Object.assign(UI_TEXT.hi, {
    allFilter:"सभी (6)", standardBus:"12 मीटर सामान्य", midiBus:"9 मीटर मिडी", tripsPerDirection:"ट्रिप/दिशा", routeDirectory:"वडोदरा की 6 ई-बस लाइनें", selectShift:"शिफ्ट", tripTimes:"हर स्टॉप का समय", tripNumber:"ट्रिप", morningTrips:"सुबह", afternoonTrips:"दोपहर", tapTripHelp:"सभी स्टॉप पर पहुँचने का सही समय देखने के लिए नीचे ट्रिप चुनें", stopsAt:"स्टॉप:", stopDetailTitle:"स्टॉप की सुविधाएँ", scheduledDeparturesAt:"इस स्टॉप से निर्धारित प्रस्थान", fullTable:"पूरी समय-सारणी", ncmcWalletTitle:"वडोदरा NCMC पास", ticketTitle:"मोबाइल QR टिकट", farePerPassenger:"/यात्री", passengerCount:"यात्री", farePayment:"भुगतान करें", issueTicket:"QR टिकट बनाएँ", ticketValid:"मान्य अवधि", showToConductor:"कंडक्टर को दिखाएँ", fareStage:"स्टेज किराया", shiftTripCount:"ट्रिप", mapLines:"6 लाइनें", emergencyTitle:"आपातकालीन SOS", policeRoomTitle:"पुलिस कंट्रोल रूम", callPoliceButton:"पुलिस कंट्रोल रूम को कॉल करें", corridorTitle:"वडोदरा PM-eBus के 6 मार्ग", showMore:"पहले", fromPrefix:"से:", toPrefix:"तक:", tripDuration:"मिनट की यात्रा", stopsLabel:"स्टॉप", swapStops:"स्टॉप बदलें", walkMinutes:"मिनट", fareStatus:"सीट उपलब्ध"
  });
  Object.assign(UI_TEXT.gu, {
    allFilter:"બધા (૬)", standardBus:"12 મીટર સ્ટાન્ડર્ડ", midiBus:"9 મીટર મિડી", tripsPerDirection:"ટ્રિપ/દિશા", routeDirectory:"વડોદરાની ૬ ઈ-બસ લાઇનો", selectShift:"શિફ્ટ", tripTimes:"દરેક સ્ટોપનો સમય", tripNumber:"ટ્રિપ", morningTrips:"સવાર", afternoonTrips:"બપોર", tapTripHelp:"બધા સ્ટોપ પર પહોંચવાનો ચોક્કસ સમય જોવા નીચેની ટ્રિપ પસંદ કરો", stopsAt:"સ્ટોપ્સ:", stopDetailTitle:"સ્ટોપની સુવિધાઓ", scheduledDeparturesAt:"આ સ્ટોપથી નિર્ધારિત પ્રસ્થાન", fullTable:"સંપૂર્ણ સમયપત્રક", ncmcWalletTitle:"વડોદરા NCMC પાસ", ticketTitle:"મોબાઇલ QR ટિકિટ", farePerPassenger:"/મુસાફર", passengerCount:"મુસાફરો", farePayment:"ચૂકવો", issueTicket:"QR ટિકિટ બનાવો", ticketValid:"માન્ય સમય", showToConductor:"કંડક્ટરને બતાવો", fareStage:"સ્ટેજ ભાડું", shiftTripCount:"ટ્રિપ્સ", mapLines:"૬ લાઇનો", emergencyTitle:"કટોકટી SOS", policeRoomTitle:"પોલીસ કંટ્રોલ રૂમ", callPoliceButton:"પોલીસ કંટ્રોલ રૂમને કૉલ કરો", corridorTitle:"વડોદરા PM-eBusના ૬ રૂટ", showMore:"પ્રથમ", fromPrefix:"થી:", toPrefix:"સુધી:", tripDuration:"મિનિટની મુસાફરી", stopsLabel:"સ્ટોપ્સ", swapStops:"સ્ટોપ બદલો", walkMinutes:"મિનિટ", fareStatus:"સીટ ઉપલબ્ધ"
  });
  Object.assign(UI_TEXT.en, { minuteUnit:"min", walkingGuideActive:"Walking Guide Active", qrCodeLabel:"QR Code Ticket" });
  Object.assign(UI_TEXT.hi, { minuteUnit:"मिनट", walkingGuideActive:"पैदल मार्ग सक्रिय", qrCodeLabel:"QR टिकट" });
  Object.assign(UI_TEXT.gu, { minuteUnit:"મિનિટ", walkingGuideActive:"ચાલવાનો માર્ગ સક્રિય", qrCodeLabel:"QR ટિકિટ" });

  function ui(key) {
    return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.en[key] || key;
  }

  const viewport = document.getElementById("app-viewport");
  function t() {
    return DATA.languages[state.lang];
  }

  function stopLabel(stopObj) {
    if (!stopObj) return "";
    if (state.lang === "gu" && stopObj.nameGu) return stopObj.nameGu;
    if (state.lang === "hi" && stopObj.nameHi) return stopObj.nameHi;
    return stopObj.name;
  }

  function routeLabel(r) {
    if (state.lang === "gu" && r.lineNameGu) return r.lineNameGu;
    if (state.lang === "hi") return ({"1":"नीली लाइन", "2":"भूरी लाइन", "3":"लाल लाइन", "4":"हरी लाइन", "5":"बैंगनी लाइन", "6":"टील लाइन"}[r.id] || r.lineName || r.name);
    return r.lineName || r.name;
  }

  function routeDirectionLabel(r, dir = "out") {
    const routeStops = getDirectionStops(r, dir);
    if (!routeStops.length) return dir === "out" ? r.outLabel : r.inLabel;
    return `${stopLabel(routeStops[0])} → ${stopLabel(routeStops[routeStops.length - 1])}`;
  }

  function routeTextColor(r) {
    return "#fff";
  }

  function routeTag(r) {
    return `<span class="route-badge" style="background:${r.color}; color:${routeTextColor(r)};">${routeLabel(r)}</span>`;
  }

  function renderStopPicker(id, stopId, label, markerClass) {
    const selected = getStopById(stopId);
    return `
      <div class="input-row stop-picker-row">
        <span class="${markerClass}"></span>
        <div class="stop-picker-control">
          <input id="${id}" type="search" role="combobox" aria-label="${label}" aria-autocomplete="list" aria-controls="${id}-options" aria-expanded="false" autocomplete="off" placeholder="${ui("typeStopName")}" value="${stopLabel(selected)}" />
          <button class="stop-picker-toggle" id="${id}-toggle" type="button" aria-label="${ui("showAllStops")}" aria-controls="${id}-options" aria-expanded="false">▾</button>
          <div class="stop-picker-options" id="${id}-options" role="listbox" hidden></div>
        </div>
      </div>
    `;
  }

  function renderStopPickerOptions(query) {
    const q = query.trim().toLocaleLowerCase();
    const matches = DATA.stops
      .filter((s) => !q || s.name.toLocaleLowerCase().includes(q) || stopLabel(s).toLocaleLowerCase().includes(q) || (s.nameGu && s.nameGu.toLocaleLowerCase().includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    if (!matches.length) return `<div class="stop-picker-empty">${ui("noMatchingStops")}</div>`;
    return matches.map((s) => `
      <button class="stop-picker-option" type="button" role="option" data-select-stop="${s.id}">
        <span>${stopLabel(s)}</span><small>${state.lang === "en" ? (s.nameGu || "") : s.name}</small>
      </button>
    `).join("");
  }

  function renderTransferSchedule(r, dir, tripStops) {
    const routeStops = getDirectionStops(r, dir);
    const startIndex = routeStops.findIndex((s) => s.stopId === tripStops[0]?.stopId);
    const endIndex = routeStops.findIndex((s) => s.stopId === tripStops[tripStops.length - 1]?.stopId);
    const morningTrips = getShiftTrips(r, "morning", dir);
    const afternoonTrips = getShiftTrips(r, "afternoon", dir);
    const totalTrips = morningTrips.length + afternoonTrips.length;
    const directionText = dir === "in" ? ui("towardHub") : ui("fromHub");
    const renderShift = (name, trips) => `
      <details class="transfer-schedule-shift">
        <summary>${name} · ${trips.length} ${ui("trips")}</summary>
        ${trips.map((row, tripIndex) => `
          <details class="transfer-schedule-trip">
        <summary><span>${ui("trip")} ${tripIndex + 1}</span><time>${row[startIndex] || "—"} → ${row[endIndex] || "—"}</time></summary>
            <ol class="transfer-stop-times">
              ${tripStops.map((st) => {
                const stopIndex = routeStops.findIndex((s) => s.stopId === st.stopId);
                return `<li><span>${stopLabel(st)}</span><time>${row[stopIndex] || "—"}</time></li>`;
              }).join("")}
            </ol>
          </details>
        `).join("")}
      </details>
    `;
    return `
      <div class="transfer-daily-schedule" style="--route-color:${r.color};">
        <div class="transfer-daily-count"><strong>${totalTrips} ${ui("tripsPerDay")}</strong><span>${directionText} · ${ui("morning")} ${morningTrips.length} · ${ui("afternoon")} ${afternoonTrips.length}</span></div>
        ${renderShift(ui("morningSchedule"), morningTrips)}
        ${renderShift(ui("afternoonSchedule"), afternoonTrips)}
      </div>
    `;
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
            <text x="${s.x}" y="${s.y - 7}" font-size="7" font-weight="800" text-anchor="middle" fill="#171717">${stopLabel(s).split("(")[0].split(" ")[0]}</text>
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
    const nearbyStops = ["sayajiganj", "kalaghoda", "bull_circle"].map(getStopById);

    return `
      <div class="card">
        <div class="card-title-row">
          <span class="section-label">🧭 ${ui("tripPlanner")} (91 ${ui("stops")})</span>
          <span class="tag tag-eco">6 ${ui("routes")}</span>
        </div>
        <div class="planner-box">
          ${renderStopPicker("select-from", state.fromStop, copy.fromLabel, "dot-from")}
          ${renderStopPicker("select-to", state.toStop, copy.toLabel, "dot-to")}
          <div class="planner-actions">
            <button class="btn-ghost" id="btn-swap-stops" title="${ui("swapStops")}">⇅</button>
            <button class="btn-primary" id="btn-find-buses">${copy.findBusBtn} →</button>
          </div>
        </div>
      </div>

      <div class="card map-card">
        ${renderMapSvg()}
        <div class="map-overlay-bottom">
          <span class="map-chip">📍 ${ui("hub")}: ${stopLabel(getStopById("sayajiganj"))}</span>
        </div>
      </div>

      <div class="quick-grid">
        <button class="quick-btn" data-quick="routes">
          <span class="quick-ico" style="background:#FFE5D0;">🚌</span>
          <span>6 ${ui("routes")}</span>
        </button>
        <button class="quick-btn" data-quick="stops">
          <span class="quick-ico" style="background:#FFEADD;">🚏</span>
          <span>91 ${ui("stops")}</span>
        </button>
        <button class="quick-btn" data-quick="tickets">
          <span class="quick-ico" style="background:#FFF0C2;">🎫</span>
          <span>${ui("qrTicket")}</span>
        </button>
        <button class="quick-btn" data-quick="ncmc">
          <span class="quick-ico" style="background:#FFEADD;">💳</span>
          <span>NCMC ₹${state.ncmcBalance}</span>
        </button>
      </div>

      <div class="card">
        <div class="card-title-row">
          <span class="section-label">📍 ${copy.nearbyTitle}</span>
          <button class="btn-ghost" style="padding:3px 8px; font-size:10.5px;" id="btn-see-all-stops">${ui("allStops")}</button>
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
                    <span style="font-size:10px; font-weight:700;">${ui("next")}</span> ${routeTag(firstRoute)}
                    ${s.routes.slice(1).map((rid) => routeTag(getRouteById(rid))).join("")}
                    ${bus ? crowdBadge(bus.crowd) : ""}
                  </div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div style="font-size:14px; font-weight:800; color:var(--green);">${bus ? bus.etaMin : 6} ${ui("minuteUnit")}</div>
                  <div style="font-size:10px; color:var(--muted);">${ui("board")} ›</div>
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
      const hubId = "sayajiganj";
      const firstLegs = DATA.routes.flatMap((r) => {
        const start = r.stopsIn.find((s) => s.stopId === state.fromStop);
        const hub = r.stopsIn.find((s) => s.stopId === hubId);
        return start && hub ? [{ r, km: +(r.totalKm - start.km).toFixed(2) }] : [];
      });
      const nextLegs = DATA.routes.flatMap((r) => {
        const destination = r.stopsOut.find((s) => s.stopId === state.toStop);
        const hub = r.stopsOut.find((s) => s.stopId === hubId);
        return destination && hub ? [{ r, km: +destination.km.toFixed(2) }] : [];
      });
      const connection = firstLegs.flatMap((first) => nextLegs.map((next) => ({
        first,
        next,
        totalKm: +(first.km + next.km).toFixed(2)
      }))).sort((a, b) => a.totalKm - b.totalKm)[0];
      if (connection) {
        const { first, next, totalKm } = connection;
        const leg1Route = first.r;
        const leg2Route = next.r;
        const firstPath = leg1Route.stopsIn;
        const firstStartIndex = firstPath.findIndex((s) => s.stopId === state.fromStop);
        const firstHubIndex = firstPath.findIndex((s) => s.stopId === hubId);
        const secondPath = leg2Route.stopsOut;
        const secondHubIndex = secondPath.findIndex((s) => s.stopId === hubId);
        const secondEndIndex = secondPath.findIndex((s) => s.stopId === state.toStop);
        const firstJourneyStops = firstPath.slice(firstStartIndex, firstHubIndex);
        const secondJourneyStops = secondPath.slice(secondHubIndex + 1, secondEndIndex + 1);
        const firstScheduleStops = firstPath.slice(firstStartIndex, firstHubIndex + 1);
        const secondScheduleStops = secondPath.slice(secondHubIndex, secondEndIndex + 1);
        transferHtml = `
          <div class="card" style="border:1.5px solid #A84408; background:#FFEADD;">
            <div class="card-title-row">
          <span class="section-label">🔄 ${ui("changeAtHub")}</span>
              <span class="tag tag-eco">${totalKm} km · ₹${calcFare(first.km) + calcFare(next.km)}</span>
            </div>
            <div class="transfer-itinerary">
              <section class="transfer-leg-stops" style="--route-color:${leg1Route.color};">
                <div class="transfer-leg-heading">${routeTag(leg1Route)}<span>${stopLabel(from)} → ${stopLabel(getStopById(hubId))}</span></div>
                <div class="transfer-stop-list">
                  ${firstJourneyStops.map((st) => `<div class="transfer-stop-row"><span class="transfer-stop-bullet"></span><span>${stopLabel(st)}</span></div>`).join("")}
                </div>
                ${renderTransferSchedule(leg1Route, "in", firstScheduleStops)}
              </section>
              <div class="transfer-change-point"><span class="transfer-change-bullet">↔</span><div><strong>${stopLabel(getStopById(hubId))}</strong><small>${ui("changeBusHere")}</small></div></div>
              <section class="transfer-leg-stops" style="--route-color:${leg2Route.color};">
                <div class="transfer-leg-heading">${routeTag(leg2Route)}<span>${stopLabel(getStopById(hubId))} → ${stopLabel(to)}</span></div>
                <div class="transfer-stop-list">
                  ${secondJourneyStops.map((st) => `<div class="transfer-stop-row"><span class="transfer-stop-bullet"></span><span>${stopLabel(st)}</span></div>`).join("")}
                </div>
                ${renderTransferSchedule(leg2Route, "out", secondScheduleStops)}
              </section>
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
          <div style="font-size:10.5px; color:var(--muted);">${directMatches.length} ${ui("directRoutesFound")}</div>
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
                    <div style="font-size:12px; font-weight:800;">${routeDirectionLabel(m.r, m.dir)}</div>
                    <div style="font-size:10px; color:var(--muted);">${m.r.busSize} · ${m.km} km · ~${m.dur} ${ui("minRide")}</div>
                  </div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:14px; font-weight:800; color:var(--green);">${bus ? bus.etaMin : 8} ${ui("minuteUnit")}</div>
                  <div style="font-size:11px; font-weight:800;">₹${m.fare}</div>
                </div>
              </div>
              <div style="font-size:10.5px; color:var(--ink); background:#FFFFFF; padding:6px 8px; border-radius:8px; margin-bottom:7px;">
                <strong>${ui("fromThisStop")}</strong> ${m.nextTimes.join(" · ")}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:10.5px; color:var(--muted);">🚶 ${from.walkMin}m ${ui("walkToStop")}</span>
                ${bus ? crowdBadge(bus.crowd) : `<span class="tag tag-green">● ${ui("seatsAvailable")}</span>`}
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
        routeLabel(r).toLocaleLowerCase().includes(q) ||
        r.lineName.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        (r.nameGu && r.nameGu.includes(q)) ||
        r.stopsOut.some((s) => s.name.toLowerCase().includes(q) || (s.nameGu && s.nameGu.includes(q)));
      return matchClass && matchText;
    });

    return `
      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">🚌 ${ui("routeDirectory")}</div>
        <div class="input-row">
          <span>🔍</span>
          <input id="input-route-search" type="text" value="${state.routeSearch}" placeholder="${t().searchPlaceholder}" />
        </div>
      </div>

      <div class="chips-row">
        <button class="chip-btn ${state.routeFilter === "all" ? "active" : ""}" data-rfilter="all">${ui("allFilter")}</button>
        <button class="chip-btn ${state.routeFilter === "12m" ? "active" : ""}" data-rfilter="12m">${ui("standardBus")}</button>
        <button class="chip-btn ${state.routeFilter === "9m" ? "active" : ""}" data-rfilter="9m">${ui("midiBus")}</button>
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
                  <div style="font-size:12px; font-weight:800;">${routeDirectionLabel(r)}</div>
                  <div style="font-size:10px; color:var(--muted); margin:2px 0;">📏 ${r.totalKm} km · ${r.stopsOut.length} ${ui("stopsLabel")} · ${mCnt + aCnt} ${ui("tripsPerDirection")}</div>
                  <div style="display:flex; gap:5px; flex-wrap:wrap;">
                    <span class="tag tag-slate">${r.firstBus}–${r.lastBus}</span>
                    <span class="tag tag-eco">${r.fareRange}</span>
                  </div>
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div style="font-size:12.5px; font-weight:800; color:var(--green);">${bus ? bus.etaMin + "m" : "10m"}</div>
                <div style="font-size:10px; color:var(--muted);">${ui("timings")} ›</div>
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
            <span class="section-label">📍 ${ui("tripTimes")}</span>
            <select id="sel-trip-shift" class="shift-select" aria-label="${ui("selectShift")}">
              <option value="morning" ${state.selectedShift === "morning" ? "selected" : ""}>${ui("morning")} (${getShiftTrips(r, "morning", dir).length})</option>
              <option value="afternoon" ${state.selectedShift === "afternoon" ? "selected" : ""}>${ui("afternoon")} (${getShiftTrips(r, "afternoon", dir).length})</option>
            </select>
          </div>
          <div style="display:flex; gap:6px; align-items:center; margin-bottom:8px;">
            <span style="font-size:11px; font-weight:700; color:var(--muted);">${ui("selectTrip")}</span>
            <select id="sel-trip-idx" class="shift-select" style="flex:1;">
              ${trips
          .map((row, idx) => `<option value="${idx}" ${idx === safeTripIdx ? "selected" : ""}>${ui("trip")} ${idx + 1}: ${row[0]} → ${row[row.length - 1]}</option>`)
          .join("")}
            </select>
          </div>

          <div class="timeline" style="--route-color:${r.color};">
            ${stopsList
          .map((st, idx) => {
            const exactTime = activeTripRow[idx] || "—";
            return `
                  <div class="tl-item" data-open-stop="${st.stopId}" style="cursor:pointer;">
                    <span class="tl-dot"></span>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <div>
                        <div style="font-size:11.5px; font-weight:800;">${idx + 1}. ${stopLabel(st)}</div>
                        <div style="font-size:10px; color:rgba(255,255,255,.88);">${st.km} km · ${ui("fareStage")}: ₹${st.fare}</div>
                      </div>
                      <span class="tag" style="flex-shrink:0; background:rgba(255,255,255,.16); color:#fff; border:1px solid rgba(255,255,255,.45);">${exactTime}</span>
                    </div>
                  </div>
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
          <button class="chip-btn ${state.selectedShift === "morning" ? "active" : ""}" data-shift="morning" style="flex:1;">☀️ ${ui("morning")} (${mTrips.length} ${ui("trips")})</button>
          <button class="chip-btn ${state.selectedShift === "afternoon" ? "active" : ""}" data-shift="afternoon" style="flex:1;">🌆 ${ui("afternoon")} (${aTrips.length} ${ui("trips")})</button>
          </div>
          <div style="font-size:10.5px; color:var(--muted); margin-bottom:8px;">
          ${ui("tapTripHelp")} ${stopsList.length} ${ui("stopsAt")}
          </div>
          ${activeList
          .map((row, idx) => {
            const isSel = idx === safeTripIdx;
            return `
                <button class="trip-row-btn ${isSel ? "active" : ""}" data-pick-trip="${idx}">
                  <span><strong>${ui("trip")} ${idx + 1}</strong> · ${ui("departure")} ${row[0]}</span>
                  <span style="color:var(--eco-dark); font-weight:800;">${ui("arrival")} ${row[row.length - 1]} ›</span>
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
          <span>${ui("first")}: ${r.firstBus}</span>
          <span>${ui("every")} ${r.frequencyMin}m</span>
          <span>${ui("last")}: ${r.lastBus}</span>
        </div>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button class="chip-btn ${dir === "out" ? "active" : ""}" data-dir="out" style="flex:1;">${routeDirectionLabel(r, "out")}</button>
          <button class="chip-btn ${dir === "in" ? "active" : ""}" data-dir="in" style="flex:1;">${routeDirectionLabel(r, "in")}</button>
        </div>
      </div>

      <div class="chips-row">
          <button class="chip-btn ${state.routeDetailMode === "live" ? "active" : ""}" data-rmode="live">📍 ${ui("stopsAndTimes")}</button>
          <button class="chip-btn ${state.routeDetailMode === "timetable" ? "active" : ""}" data-rmode="timetable">🕒 ${ui("fullSchedule")}</button>
          <button class="chip-btn" id="btn-buy-this-route">🎫 ${ui("buyTicket")}</button>
      </div>

      ${bodyHtml}
    `;
  }

  function renderStopsTab() {
    const q = state.stopSearch.trim().toLowerCase();
    const list = DATA.stops.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) || stopLabel(s).toLowerCase().includes(q) ||
        (s.nameGu && s.nameGu.includes(q)) ||
        s.landmark.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q)
    );

    return `
      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">📍 ${ui("stopDirectory")} (${DATA.stops.length})</div>
        <div class="input-row">
          <span>🔍</span>
          <input id="input-stop-search" type="text" value="${state.stopSearch}" placeholder="${ui("searchStops")}" />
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
              <div style="font-size:9.5px; color:var(--muted);">${ui("board")} ›</div>
            </div>
          </div>
        `
        )
        .join("")}
      ${list.length > 45 ? `<div style="text-align:center; font-size:11px; color:var(--muted); padding:6px;">${ui("showMore")} 45 ${ui("of")} ${list.length} ${ui("stopsSuffix")} — ${ui("typeToFilter")}</div>` : ""}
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
          <span class="section-label">🚏 ${ui("stopDetailTitle")}</span>
          <span class="tag tag-eco">${s.zone}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:10px;">
          ${s.facilities.map((f) => `<span class="tag tag-slate">✓ ${f}</span>`).join("")}
        </div>
        <button class="btn-primary" style="width:100%;" id="btn-walk-toast">🧭 ${ui("walkingGuide")}</button>
      </div>

      <div class="card">
        <div class="card-title-row">
          <span class="section-label">📺 ${ui("scheduledDeparturesAt")}</span>
          <span class="tag tag-green">${ui("morningAfternoon")}</span>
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
                  <strong style="font-size:11px; color:var(--eco-dark);">${ui("fullTable")} ›</strong>
                </div>
                <div style="font-size:10px; background:#fff; border:1px solid #D8C7B8; border-radius:8px; padding:6px 8px; line-height:1.5;">
                  <div><strong>${routeDirectionLabel(r, "out")}:</strong> ☀️ ${ui("morning")} ${mOut} | 🌆 ${ui("afternoon")} ${aOut}</div>
                  ${mIn ? `<div style="color:var(--muted);"><strong>${routeDirectionLabel(r, "in")}:</strong> ☀️ ${ui("morning")} ${mIn}</div>` : ""}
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
            <div style="font-size:10px; opacity:0.8;">${ui("ncmcTitle")}</div>
            <div style="font-size:15.5px; font-weight:800; margin-top:2px;">${ui("ncmcWalletTitle")}</div>
          </div>
          <span class="tag tag-eco">${ui("tapPay")}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:end; margin-top:12px;">
          <div>
            <div style="font-size:10px; opacity:0.75;">${ui("availableBalance")}</div>
            <div style="font-size:21px; font-weight:800;">₹${state.ncmcBalance}.00</div>
          </div>
          <button class="btn-ghost" id="btn-topup-ncmc" style="background:#A84408; color:#fff; border:none;">${ui("addMoney")}</button>
        </div>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:8px;">🎫 ${ui("ticketTitle")} (${tripKm} km · ₹${singleFare}${ui("farePerPassenger")})</div>
        <div class="planner-box">
          <div class="input-row">
            <span style="font-size:12px;">🚌</span>
            <select id="ticket-route">
              ${DATA.routes.map((rt) => `<option value="${rt.id}" ${rt.id === state.ticketRouteId ? "selected" : ""}>${routeLabel(rt)}: ${routeDirectionLabel(rt)}</option>`).join("")}
            </select>
          </div>
          <div class="input-row">
            <span class="dot-from"></span>
            <select id="ticket-from">
              ${stops.map((st, i) => `<option value="${i}" ${i === fIdx ? "selected" : ""}>${ui("fromPrefix")} ${stopLabel(st)} (${st.km} km)</option>`).join("")}
            </select>
          </div>
          <div class="input-row">
            <span class="dot-to"></span>
            <select id="ticket-to">
              ${stops.map((st, i) => `<option value="${i}" ${i === tIdx ? "selected" : ""}>${ui("toPrefix")} ${stopLabel(st)} (${st.km} km)</option>`).join("")}
            </select>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 2px;">
            <span style="font-size:12px; font-weight:700;">${ui("passengerCount")}: ${state.ticketCount}</span>
            <div style="display:flex; gap:6px;">
              <button class="btn-ghost" id="btn-pax-minus" style="padding:3px 10px;">-</button>
              <button class="btn-ghost" id="btn-pax-plus" style="padding:3px 10px;">+</button>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="chip-btn ${state.payMethod === "UPI" ? "active" : ""}" data-pay="UPI" style="flex:1;">${ui("payUpi")}</button>
            <button class="chip-btn ${state.payMethod === "NCMC" ? "active" : ""}" data-pay="NCMC" style="flex:1;">${ui("ncmcWallet")}</button>
          </div>
          <button class="btn-primary" id="btn-issue-ticket">${ui("payGenerate")} ₹${totalFare} &amp; ${ui("generateTicket")} →</button>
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
        <div style="font-size:13px; font-weight:800;">${ui("activeTicket")}</div>
      </div>

      <div class="qr-ticket-card">
        <span class="tag tag-green" style="background:#fff; color:#A84408;">✓ ${ui("ticketValid").toLocaleUpperCase()} · ${ui("showToConductor").toLocaleUpperCase()}</span>
        <h3 style="margin:10px 0 4px; font-size:15.5px;">${routeLabel(r)} · ${r.busSize}</h3>
        <div style="font-size:11.5px; opacity:0.95;">${stopLabel(fromStop)} → ${stopLabel(toStop)} (${tripKm} km)</div>

        <div class="qr-box">
          <svg width="132" height="132" viewBox="0 0 100 100" aria-label="${ui("qrCodeLabel")}">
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
          <div><div style="opacity:0.75; font-size:10px;">${ui("farePaid")}</div><strong>₹${totalFare} (${state.payMethod})</strong></div>
          <div><div style="opacity:0.75; font-size:10px;">${ui("passengers")}</div><strong>${state.ticketCount} ${ui("adult")}</strong></div>
          <div><div style="opacity:0.75; font-size:10px;">${ui("validFor")}</div><strong>44:12 min</strong></div>
        </div>
      </div>
    `;
  }

  function renderHelpTab() {
    return `
      <div class="card" style="border:1.5px solid #C88D00; background:#FFF0C2;">
        <div class="card-title-row">
          <span class="section-label" style="color:#553A06;">🚨 ${ui("emergencyTitle")}</span>
          <span class="tag tag-red">${ui("policeRoomTitle")}</span>
        </div>
        <p style="font-size:11.5px; color:#40321D; margin:0 0 10px;">
          ${ui("emergencyInstruction")}
        </p>
        <a class="btn-primary" href="tel:112" style="width:100%; display:flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; background:#A84408; color:#fff;">☎ ${ui("callPoliceButton")} · 112</a>
      </div>

      <div class="card">
        <div class="section-label" style="margin-bottom:6px;">⚡ ${ui("corridorTitle")}</div>
        <ul style="margin:0; padding-left:16px; font-size:11px; color:var(--muted); line-height:1.6;">
          ${DATA.routes.map((r) => `<li><strong style="color:${r.color};">${routeLabel(r)}:</strong> ${routeDirectionLabel(r)} (${r.totalKm} km)</li>`).join("")}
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
    const bindStopPicker = (input, stateKey) => {
      if (!input) return;
      const options = document.getElementById(`${input.id}-options`);
      const toggle = document.getElementById(`${input.id}-toggle`);
      const closeOptions = () => {
        options.hidden = true;
        input.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-expanded", "false");
      };
      const openOptions = (query = input.value) => {
        options.innerHTML = renderStopPickerOptions(query);
        options.hidden = false;
        input.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-expanded", "true");
      };
      input.dataset.selectionPending = "false";
      input.onfocus = () => { input.select(); openOptions(""); };
      input.oninput = () => {
        input.dataset.selectionPending = "true";
        input.setAttribute("aria-invalid", "false");
        openOptions();
      };
      toggle.onpointerdown = (event) => event.preventDefault();
      toggle.onclick = () => {
        if (options.hidden) {
          input.focus();
          openOptions("");
        } else {
          closeOptions();
        }
      };
      input.onkeydown = (event) => {
        if (event.key === "Escape") closeOptions();
        if (event.key === "Enter" && !options.hidden) {
          const first = options.querySelector("[data-select-stop]");
          if (first) { event.preventDefault(); first.click(); }
        }
      };
      input.onblur = () => setTimeout(closeOptions, 120);
      options.onpointerdown = (event) => {
        if (event.target.closest("[data-select-stop]")) event.preventDefault();
      };
      options.onclick = (event) => {
        const option = event.target.closest("[data-select-stop]");
        if (!option) return;
        const stop = getStopById(option.dataset.selectStop);
        state[stateKey] = stop.id;
        input.value = stopLabel(stop);
        input.dataset.selectionPending = "false";
        input.setAttribute("aria-invalid", "false");
        closeOptions();
      };
    };
    bindStopPicker(selFrom, "fromStop");
    bindStopPicker(selTo, "toStop");

    const commitTypedStop = (input, stateKey) => {
      if (!input || input.dataset.selectionPending !== "true") return true;
      const query = input.value.trim().toLocaleLowerCase();
      const exactMatches = DATA.stops.filter((s) => s.name.toLocaleLowerCase() === query || (s.nameGu && s.nameGu.toLocaleLowerCase() === query));
      if (exactMatches.length === 1) {
        state[stateKey] = exactMatches[0].id;
        input.dataset.selectionPending = "false";
        return true;
      }
      input.setAttribute("aria-invalid", "true");
      input.focus();
      input.setCustomValidity("Choose a bus stop from the suggestions.");
      input.reportValidity();
      input.addEventListener("input", () => input.setCustomValidity(""), { once: true });
      return false;
    };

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
        if (!commitTypedStop(selFrom, "fromStop") || !commitTypedStop(selTo, "toStop")) return;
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

    const walkBtn = document.getElementById("btn-walk-toast");
    if (walkBtn) walkBtn.onclick = () => { walkBtn.textContent = `✓ ${ui("walkingGuideActive")}`; };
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

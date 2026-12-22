// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-22: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-22',
  issuedAt: '2026-12-22T05:56:58Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. Black Sea: no further ship strikes found after 18 Dec. Reuters (21 Dec): NATO allies are sending anti-drone jamming and interception equipment to Romania (operational by January), and four or five allies fly maritime patrols there. President Dan (20 Dec) linked the drones to a sabotage plot against Mihail Kogalniceanu air base. Romania and Bulgaria have not invoked Article 4 (CNN, 21 Dec). Gulf: projectiles hit a tanker and a bulk carrier in Hormuz on 20 Dec (UKMTO), a drone hit two tankers at Basra, and a tanker was reportedly hit off Sohar. CENTCOM: 174 vessels diverted, 7 disabled. US forces struck Iran-backed militia in Iraq (21 Dec). No direct US-Iran warship clash. Ukraine: no massive strike found 20-22 Dec; the latest large one was overnight 19 Dec (3 missiles, 155 drones). Crimean Bridge strike reports give 18 and 20 Dec (dates differ). No new North Korean launch since 16 Dec.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-21/nato-allies-deploy-anti-drone-assets-to-romania-as-black-sea-attacks-mount',
        'https://krdo.com/news/national-world/cnn-world/2026/12/21/romania-faces-full-spectrum-of-russian-hybrid-warfare-as-drone-attacks-intensify/',
        'https://gcaptain.com/two-vessels-struck-by-projectiles-in-strait-of-hormuz/',
        'https://www.usnews.com/news/world/articles/2026-12-20/two-oil-tankers-struck-by-drone-at-iraqs-basra-ports-say-sources',
        'https://www.washingtonpost.com/world/2026/12/21/us-forces-launch-strike-iraq-against-iran-backed-militia-official-says/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 20-22 Dec; no US/UK/French posture change or DEFCON reports. North Korea's plenary closed on 21 Dec after adopting 'new measures to strengthen' its nuclear arsenal; Kim called nuclear response readiness 'very satisfactory' (counted under strategic: a programme decision, not a deployment or alert).",
      sources: [
        'https://aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 20-22 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, watch Romania. No summoning or expulsion of Russian diplomats over the Black Sea strikes found yet, and no NATO council statement or Russian reaction (Romania expelled a Russian diplomat over drone incursions in July). Ukraine talks: no date or venue for the next round; Witkoff wants an immediate round, the Kremlin wants Europe's position clarified. Not broken off. First holiday truce confirmed as 48 hours from 00:01 Moscow time on 24 Dec; US envoys discussed how to record violations. Prisoner exchange: ~700 per side still to come, no date. EU 22nd package adopted 17 Dec (sanctions extended to Dec 2029, 74 more shadow-fleet vessels); no Russian countermeasures found. No new expulsions, drawdowns or closures 20-22 Dec. US-Iran: Qatar mediating, stalled over Hormuz.",
      sources: [
        'https://www.1news.co.nz/2026/12/20/russian-aggression-romania-blames-moscow-for-drone-attacks-on-ships/',
        'https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine',
        'https://thedefensepost.com/2026/12/17/kushner-witkoff-talks-ukraine-russia/',
        'https://armyinform.com.ua/en/2026/12/18/eu-council-adopts-22nd-large-scale-sanctions-package-against-russia/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No Russian nuclear statement found for 20-22 Dec, and no Russian reaction to Romania. Gerasimov (18 Dec) called post-New START arms talks unlikely; an unverified report (18 Dec) says the Kremlin will poll Russians on nuclear use. No ultimatum, readiness announcement or sudden silence. Lower to green if quiet holds to about 26 Dec.",
      sources: [
        'https://www.newsmax.com/world/globaltalk/russia-general-nuclear-arms-control-negotiation/2026/12/18/id/1280027/',
        'https://tass.com/politics/2238235',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Orlen (17-18 Dec): the Plock refinery kept running in 'island mode' and fuel depots are restored; Tauron was also hit; Poland's energy minister says it 'most likely' points to Russia, no formal attribution. Switzerland's cyber office logged 101 attack reports on critical infrastructure in the first half of December; Bedag (Canton Bern) has no update. Coevorden-Bad Bentheim and Prva Iskra: no updates. No new cable, grid, GPS-jamming or airport-drone event found 20-22 Dec. Shipping attacks are counted under conventional.",
      sources: [
        'https://hydrocarbonprocessing.com/news/2026/12/polands-orlen-restores-operation-at-fuel-depots-after-cyberattack/',
        'https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/',
        'https://www.netzwoche.ch/news/2026-12-11/cyberkriminelle-greifen-it-infrastruktur-der-bedag-an',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 21 Dec: gold settled about 3,636 (-1.1%), near a three-week low, as Treasury yields rose (10-year above 5%) on Fed-hike bets (about 85% odds for January) driven by energy inflation. US futures firm. Brent about 86-90 (sources differ). EUR/CHF about 0.928, VIX about 17. No safe-haven flows: geopolitical stress shows up only in oil.",
      sources: [
        'https://www.cnbc.com/2026/12/21/gold-price-today-metals-federal-reserve.html',
        'https://www.fxstreet.com/news/dow-jones-futures-edge-higher-despite-ai-caution-hawkish-fed-bets-202612210910',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. North Korea's plenary closed 21 Dec with new measures to strengthen its nuclear arsenal; military and foreign-policy line unchanged. Iran war: month of record shipping attacks, talks stalled. Black Sea: NATO reinforcing Romania's anti-drone defences. Arms control: Gerasimov sees slim prospects after New START. No China-Taiwan drills found yet; watch 29-31 Dec (anniversary of last year's drills).",
      sources: [
        'https://aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal',
        'https://www.forbes.com/sites/guneyyildiz/2026/12/21/2026-was-the-year-the-iran-war-changed-the-middle-east-without-settling-it/',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Ireland: mild Christmas, showers and rain later in the week, no Met Eireann warning in force. Dublin Airport peak 20-23 Dec; closed 25 Dec, reopens 26 Dec. Air France/Transavia crew notices withdrawn about 12-13 Dec; Paris ADP notice ended 20 Dec. French tug strike: no restart found. No ferry cancellations, MeteoSwiss or Meteo-France warnings, or Zurich/Geneva/Basel/Dublin cancellations found. Grand Est fuel last reported 7% of stations with difficulties (16 Dec).",
    sources: [
      'https://www.irishtimes.com/ireland/2026/12/21/waiting-for-white-christmas-alas-its-a-no-show-for-snow-this-year/',
      'https://airmappr.com/cabin-crew/news/2026-12/air-france-cabin-crew-pilots-christmas-strike-called-off-2026',
    ],
  },
};

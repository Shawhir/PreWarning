// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-23: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-23',
  issuedAt: '2026-12-23T05:57:03Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. US-Iran: a drone strike on the Baghdad-Basra road on 21 Dec killed 4 (reported as 3 Iranians and an Iraqi, or Kataib Hezbollah fighters); a US official says the US carried it out. On 22 Dec the IRGC said it fired missiles at a Patriot battery at Kuwait's Ali Al Salem base, calling it a reply to a 'failed US attack on Jask' (unverified); Kuwaiti air defences engaged missiles and drones; Rezaei promises 'painful revenge'. This is the closest to direct US-Iran fire this month, but Iran is not a nuclear power, so it cannot make the category red. Gulf shipping hits continue (Basra, 22 Dec). Black Sea: no new ship strikes since 18 Dec; no Article 4. Ukraine: 154 Russian drones overnight 22 Dec; drones hit Kyiv on the evening of 22 Dec (fires, blackouts, reported 1 dead), ahead of the 48h truce from 00:01 Moscow 24 Dec. No NATO airspace incursions or North Korean launches found since 16 Dec.",
      sources: [
        'https://www.euronews.com/2026/12/22/drone-strike-in-iraq-kills-at-least-four-as-iran-hits-kuwait-base',
        'https://www.pbs.org/newshour/world/iran-blames-u-s-for-a-rare-drone-strike-in-iraq-that-killed-3-iranians-and-an-iraqi',
        'https://english.alarabiya.net/News/middle-east/2026/12/21/kataib-hezbollah-commander-suspected-irgc-advisers-targeted-in-iraq-attack',
        'https://kyivindependent.com/fires-blackouts-reported-across-kyiv-as-russia-strikes-ahead-of-christmas-truce/',
        'https://en.lb.ua/news/2026/12/22/55682_russia_launches_154_drones.html',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 21-23 Dec (background: ISW noted a Yars loaded into a silo on 16 Dec, routine). No US/UK/French posture change or DEFCON reports. North Korea's KCNA readout (22 Dec): 'additional decisive measures' on nuclear posture, unspecified; counted under strategic.",
      sources: [
        'https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-18-2026',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 21-23 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Peskov (22 Dec): the holiday truce stands with 'no changes' despite the Crimean Bridge strikes; Moscow hopes for the next trilateral round after New Year (no date or venue), with the European-participation question still open. The Kremlin says the truce could extend to the Black Sea if Ukraine does not strike. Prisoner exchange: ~700 per side still to come, no date. No Russian countermeasures to the EU 22nd package found. No Romanian summoning or expulsion over the ship strikes found. No new expulsions, drawdowns or closures (a reported Russian expulsion of a UK diplomat appears to date from March). US-Iran: Qatar mediating, deadlocked.",
      sources: [
        'https://sputnikglobe.com/20261222/russia-hopes-next-round-of-trilateral-talks-will-take-place-after-new-year---kremlin-1125291745.html',
        'https://clashreport.com/world/articles/kremlin-confirms-holiday-ceasefire-despite-crimean-bridge-strikes-y25vl0ka91',
        'https://aljazeera.com/news/2026/12/18/qatar-continuing-mediation-efforts-between-us-and-iran-prime-minister-says',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No Russian nuclear statement, ultimatum or readiness announcement found for 20-23 Dec (four quiet days since the low-key 18-19 Dec remarks). North Korea: Kim calls its nuclear status irreversible and non-negotiable (22 Dec readout); counted under strategic. Rezaei's 'painful revenge' is conventional. Lower to green if Russian quiet holds to about 26 Dec.",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261222/nk-leader-highlights-unspecified-decisive-measures-to-expand-nuclear-capability-at-key-party-meeting',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Orlen confirmed ransomware (17-18 Dec); Poland's energy minister says it 'most likely points to Russia', formal attribution not confirmed. Coevorden-Bad Bentheim: German police found deliberate, expert tampering at three huts; no suspect. Bedag (Canton Bern): systems restored except one; data theft still unknown. Prva Iskra: 14 dead, sabotage or negligence still open. Unconfirmed drone report on Heathrow's 27L approach (21 Dec), runway stayed open. No new cable, grid, pipeline or GPS-jamming event found 21-23 Dec. Hormuz war-risk premium about 7% of hull value (19 Dec).",
      sources: [
        'https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions',
        'https://dronexl.co/2026/12/22/heathrow-27l-drone-report-ba923-unconfirmed/',
        'https://n1info.rs/english/news/caretaker-defense-minister-questioned-over-baric-factory-blast-on-prosecutors-orders/',
        'https://ttnews.com/articles/hormuz-war-insurance-costs',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 22 Dec: spot gold about 3,599 (-0.5%), below 3,600 and down about 16% on the year; US 10-year yield above 5%. Brent about 88-91 (sources differ), oil up again early 23 Dec. VIX about 17. EUR/CHF not available (signals feed timed out; last about 0.928). TTF about 69 EUR/MWh; EU gas storage about 56%, low for the season. No safe-haven flows despite the Kuwait strike.",
      sources: [
        'https://tradingeconomics.com/commodity/gold',
        'https://www.mitrade.com/au/insights/daily-market-outlook/news-today/market-news-today-australia-december-23-2026',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. North Korea's plenary readout (22 Dec): 'additional decisive measures' on nuclear posture (unspecified), nuclear status 'irreversible', more expansion in 2027, armed forces reorganised with new units; Supreme People's Assembly due in late December. Iran-US: tit-for-tat in Iraq and Kuwait, Qatar talks deadlocked. No arms-control talks (New START expired Feb 2026). No China-Taiwan drills found yet; watch 29-31 Dec.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal',
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261130/n-korea-to-convene-parliamentary-session-in-late-december-to-discuss-budget-laws',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. No Met Eireann warning found for 21-25 Dec (mild, showery). Dublin Airport closed 25 Dec, reopens 26 Dec. No French national rail strike for Christmas; Air France crew notices withdrawn; French tug strike: no restart found. No ferry cancellations, MeteoSwiss or Meteo-France warnings, or Zurich/Geneva/Basel/Dublin cancellations found (search coverage thin for 22-23 Dec).",
    sources: [
      'https://stephanelarue.com/france-train-strike-at-christmas-no-sncf-call-yet-december-12-is-the-key-deadline/',
      'https://www.irishtimes.com/ireland/2026/12/21/waiting-for-white-christmas-alas-its-a-no-show-for-snow-this-year/',
    ],
  },
};

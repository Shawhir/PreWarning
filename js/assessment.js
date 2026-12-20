// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-20: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-20',
  issuedAt: '2026-12-20T05:57:07Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. New on the NATO edge: drones struck 3 commercial ships off Romania's Black Sea coast on 18 Dec (Romania blames Russia) and a further ship was hit near Sulina; European Council President Costa condemned Russian attacks in Romanian waters (20 Dec). A reported Romanian F-16 drone shoot-down on 19 Dec is unconfirmed. No Article 4/5, no NATO-Russia exchange of fire. Gulf: the IRGC threatens 'decisive measures' against ship-to-ship transfers and claims two more tankers mined east of Hormuz (19 Dec, US denies); Washington Post says Iran is widening attacks as talks stall and Trump calls the ceasefire 'on massive life support'. Hormuz traffic about 80% below pre-war. No US-Iran warship clash. Ukraine: routine-scale Russian strike overnight 19 Dec (3 ballistic missiles, 155 drones); ISW sees no significant Russian advances. Yemen: Taiz fighting continues. No North Korean launch since 16 Dec.",
      sources: [
        'https://kyivindependent.com/drones-strike-3-ships-off-romanias-black-sea-coast/',
        'https://www.business-standard.com/amp/world-news/how-nato-states-on-black-sea-are-being-drawn-into-ukraine-war-escalation-126122000164_1.html',
        'https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-ship-ship-transfers-face-decisive-measures-two-tankers-hit',
        'https://washingtonpost.com/world/2026/12/19/with-little-progress-made-against-us-blockade-iran-escalates-attacks',
        'https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-19-2026',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Burevestnik/Poseidon news found for 18-20 Dec; no US/UK/French posture change or DEFCON reports. A Duma deputy's 'France-sized' Sarmat remark is words, not action. North Korea's plenary entered day 2 on 19 Dec with Kim's speech on 2027 priorities; no nuclear or military decisions published yet (see strategic).",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261220/n-koreas-key-party-meeting-enters-2nd-day-no-mention-yet-of-military-foreign-policy',
        'https://www.timesofdefence.com.tr/russian-lawmaker-invokes-rs-28-sarmat-icbm-to-warn-of-france-sized-strike-after-putin-claims-entry-into-service/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 18-20 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, with strain. Rubio called the holiday ceasefires and prisoner exchange 'a very positive development' with 'still work to be done' (about 19-20 Dec); this softens yesterday's report (Politico, 18 Dec) that he had stopped taking Zelensky's calls. No talks broken off, no new round scheduled; Kremlin denies trilateral-talk reports. Holiday truces (24-26 Dec, 31 Dec-2 Jan, 6-8 Jan) still stand. Prisoner exchange: 1,002 per side done, ~700 per side remaining, no date. EU Council adopted the 22nd package on 17 Dec (economic sanctions extended for three years); no Russian countermeasures found. EU signed a defence-industry pact with Ukraine (about 20 Dec). No expulsions, drawdowns or consulate closures 18-20 Dec. US-Iran talks deadlocked.",
      sources: [
        'https://www.tribuneindia.com/news/usa-news/rubio-says-theres-still-work-to-be-done-for-permanent-peace-in-ukraine-war-welcomes-holiday-ceasefire',
        'https://www.eurointegration.com.ua/eng/news/2026/12/17/7252352/',
        'https://kyivindependent.com/ukraine-brings-home-502-pows-on-2nd-day-of-largest-prisoner-exchange-of-russias-war/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. No new Russian nuclear statement found for 19-20 Dec beyond the low-key 18-19 Dec items (Zakharova on doctrine and 'catastrophic consequences' of a Russia-NATO clash; Galuzin's claim that neighbours are ready to host nuclear weapons; Medvedev on AI in deterrence). No ultimatum, readiness announcement or sudden silence. Lower to green only after a further quiet week (from 19 Dec).",
      sources: [
        'https://tass.com/politics/2237819',
        'https://tass.com/politics/2238235',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Coevorden-Bad Bentheim: equipment stolen from three technical huts on the German side; operator says sabotage 'highly likely' (Railway Gazette, 17 Dec); no arrests. Bedag cyberattack on Canton Bern: no update since 12 Dec (no ransom demand, data theft not ruled out). Serbia's Prva Iskra blast: cause still undetermined. No new cable, grid, pipeline, airport-drone or GPS-jamming event found 18-20 Dec. Black Sea and Gulf shipping attacks are counted under conventional.",
      sources: [
        'https://www.railwaygazette.com/germany/2026/12/17/sabotage-suspected-as-disruption-mars-revival-of-german-dutch-cross-border-passenger-service/',
        'https://www.netzwoche.ch/news/2026-12-11/cyberkriminelle-greifen-it-infrastruktur-der-bedag-an',
        'https://www.eurointegration.com.ua/eng/news/2026/12/14/7252091/index.amp',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Week to 18 Dec: US equities risk-on (S&P 500 up about 3% on the week), VIX about 17-18. Brent about 88-90, up about 5-6% on the week on the Gulf tanker attacks, the only geopolitical premium. Gold about 3,655-3,680, second weekly loss (rate expectations dominate); EUR/CHF about 0.93, no franc bid. No weekend safe-haven moves found.",
      sources: [
        'https://admiralmarkets.com/analytics/traders-blog/oil-price-brent-90-tanker-attacks',
        'https://blog.pmi.ky/2026/12/18/the-precious-metals-week-in-review-december-18th-2026/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. North Korea's plenary (opened 18 Dec) has 'additional measures to strengthen nuclear forces' on the agenda; decisions expected in the next few days. Iran widening its shipping campaign, US-Iran ceasefire 'on massive life support' (Trump). Black Sea spillover pulling Romania closer to the war. No arms-control talks (New START expired Feb 2026). No China-Taiwan drills found yet; late-December drills occurred last year, so watch.",
      sources: [
        'https://www.thestar.com.my/news/world/2026/12/19/north-korea-says-it-convened-key-party-plenary-meeting',
        'https://www.nbcnews.com/world/iran-war',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Donegal/western yellow wind warning (19-20 Dec) expired overnight; no ferry cancellations reported. Dublin Airport expects 20 Dec to be its busiest pre-Christmas day (~106k passengers) and closes on 25 Dec; Ryanair added 275k Christmas seats to and from Ireland. Paris: ADP strike reported cancelled by a 16 Dec deal, though some outlets still list Air France/Transavia notices to 26 Dec (not on the Zurich-Dublin route). French tug strike: notice open, no restart found. Grand Est fuel last reported 7% of stations with difficulties (16 Dec). No MeteoSwiss or Meteo-France warnings found.",
    sources: [
      'https://extra.ie/2026/12/19/news/eight-counties-weather-warning-wind',
      'https://www.rustourismnews.com/2026/12/14/dublin-airport-expects-1-1-million-christmas-travelers-before-closing-on-december-25/',
      'https://air-journal.fr/2026-12-17-greve-evitee-a-roissy-et-orly-adp-et-les-syndicats-signent-un-accord-a-la-veille-des-vacances-de-noel-5282027.html',
    ],
  },
};

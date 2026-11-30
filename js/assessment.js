// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-11-30: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-11-30',
  issuedAt: '2026-11-30T06:00:25Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band; not red. The warned Russian mass missile strike has still not come; monitoring channels on 29 Nov reported preparations for ~41 ballistic and 11 cruise missiles, possible within 2–3 days (single source). Overnight 28–29 Nov: 140 Russian drones at Ukraine (3–4 killed); Russia claims 1,017 Ukrainian drones downed and Moscow's mayor reported 542 aimed at the capital region. Nothing crossed into Poland, Romania or Moldova on 28–30 Nov; latest Baltic incursion was Latvia on 27 Nov. NATO has not approved Poland's request to shoot down missiles over Ukraine (Polish deputy minister says it was rejected). No Article 4. Russia has not formally answered Kyiv's Black Sea ceasefire offer and repeats it wants a comprehensive deal. No Oreshnik use; no new ship strikes off Romania or Bulgaria since mid-November.",
      sources: [
        'https://www.local10.com/news/world/2026/11/29/russian-attacks-kill-at-least-3-in-ukraine-as-moscow-says-it-downed-over-1000-drones-again/',
        'https://unn.ua/en/news/russia-may-launch-a-massive-missile-strike-on-ukraine-within-the-next-2-3-days-monitoring-channels',
        'https://english.nv.ua/nation/nato-rejects-poland-s-ukraine-air-defense-plan-50662640.html',
        'https://charter97.org/en/news/2026/11/29/707202',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber. No US statement, launch preparations or NOTAMs for the reported nuclear-armed satellite; the official basis remains the DIA's 26 Oct assessment that Russia is developing one; Zakharova calls the reports 'absurd'. No Grom exercise, strategic launch, bomber or submarine surge, or deployment change. UK–France nuclear steering group met 10 Nov (routine).",
      sources: [
        'https://www.latintimes.com/russia-nuclear-antisatellite-weapon-december-2026-601723',
        'https://www.gov.uk/government/news/uk-france-nuclear-steering-group-advances-progress-under-northwood-declaration',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green, no change. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states. Switzerland: airspace within 46 km of Lugano is restricted 30 Nov–4 Dec with up to 2,000 soldiers supporting police for the OSCE ministerial (event security, not a crisis measure).",
      sources: [
        'https://www.bluewin.ch/en/news/airspace-over-lugano-to-be-restricted-starting-monday-ahead-of-osce-meeting-li.3683695',
        'https://www.babs.admin.ch/en/shelters-for-the-population',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline. No confirmed Russian counter-expulsion of Danish diplomats yet. Prisoner swap: first stage expected late November or early December in batches; not yet carried out. No new Putin–Trump call; Putin's G20 attendance undecided. OSCE Ministerial Council in Lugano meets 3–4 Dec (correction: not from 30 Nov); Lavrov's attendance unconfirmed and reportedly unlikely; Russia's envoy expects few consensus outcomes. No closures, ordered departures or 'leave now' advice; Irish DFA Gulf advice unchanged.",
      sources: [
        'https://tass.com/politics/2222681',
        'https://en.interfax.com.ua/news/general/1242418.html',
        'https://www.swissinfo.ch/eng/foreign-affairs/1000-people-expected-to-attend-the-osce-ministerial-council-in-lugano/92314130',
        'https://www.rts.ch/info/regions/autres-cantons/2026/article/osce-a-lugano-la-presence-de-marco-rubio-et-serguei-lavrov-pas-confirmee-29402932.html',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, holding. Nothing new and sharper on 28–30 Nov. Recent high points: Medvedev's 'preventive nuclear strike' article (23 Nov) and his 25 Nov Telegram post that London might 'no longer exist' in a NATO–Russia war (missed in earlier readings); Putin called the new Perm submarine a 'weapon of global scale' (27 Nov); Kim's tactical-nuclear expansion call (25–26 Nov). China repeats no-first-use. No ultimatums.",
      sources: [
        'https://www.newsweek.com/putin-ally-warns-nato-crossed-russias-nuclear-strike-red-line-12755634',
        'https://mezha.net/eng/news/mezha-177d78ef37cc7561d8b2d39a_medvedev_says_johnson',
        'https://tass.com/defense/2226109',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, steady. Spain's 29 Nov election ran normally under a record 100,000-officer deployment and special cyber plan; the electoral board website reportedly went down briefly and pro-Russian hackers (likely NoName057(16)) claim DDoS on official sites (single source, self-claim); no compromise of the vote. About 200 European flights hit by GPS jamming in the past month. A Russia-linked shadow-fleet ship anchored near a cable in Irish waters earlier this year (reported 28 Nov). No new drone closures, cable damage or grid incidents on 28–30 Nov.",
      sources: [
        'https://www.democrata.es/en/general-elections-spain/the-government-confirms-the-constitution-of-100-of-the-polling-stations-and-a-start-on-29n-without-relevant-incidents/',
        'https://www.elconfidencialdigital.com/seguridad/dispositivo-extraordinario-ciberseguridad-mas-100000-agentes-blindar-29-n/202611291114141506787.html',
        'https://wisevoter.com/world/2026/11/28/gps-jamming-disrupts-nearly-200-european-flights',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (feed: VIX 23.8, gold ~$3,710, EUR/CHF 0.916 all green). OPEC+ on 29 Nov set no 2027 quotas (Iraq disputed its capacity); current targets roll on; decision deferred to June 2027. Asia up on Monday (Nikkei +1.6%, KOSPI +2.7%), US futures +0.6%. Brent settled $95.44 on 27 Nov; the feed's ~$90.7 is likely the month-end contract roll, not a real fall. Gold rising alongside equities and the franc near its November high (EUR/CHF ~0.91) hint at hedging; watch. Spain's election (PP–Vox majority) barely moved the euro.",
      sources: [
        'https://thedeepdive.ca/opec-postpones-2027-production-decision-to-june-as-iraq-disputes-its-capacity-estimate/',
        'https://www.washingtonpost.com/world/2026/11/29/opec-set-oil-production-targets-2027-amid-internal-divisions/',
        'https://kfgo.com/2026/11/29/asia-shares-extend-rally-nvidia-remains-a-risk/',
        'https://www.actionforex.com/action-insight/market-overview/662227-eur-chf-breakdown-as-safe-haven-demand-outweighs-ecb-snb-rate-repricing/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background), leaning toward escalation. CENTCOM destroyed an IRGC sea drone trying to lay mines in Hormuz on 29 Nov; UKMTO-reported projectile hits on two tankers near Khasab on 28 Nov (one secondary source); IRGC claims more mine hits (unverified). Iran says a US drone hit a fishing boat off Sirik on 29 Nov (Iranian sources only). Iranian commanders say plans to break the blockade are 'under consideration'; Kharg convoy not sailed. Correction: Iran's claim of hitting USS Abraham Lincoln referred to the first day of the war. Mediation: Araghchi says no progress. Houthis vs Saudi Arabia escalating: coalition struck 24 targets including Ras Isa; Houthis threaten all Saudi Red Sea ports; Pakistan sending troops to Saudi Arabia. Spain: PP–Vox majority. NPT bill: no vote.",
      sources: [
        'https://www.stripes.com/theaters/middle_east/2026-11-29/us-destroys-iranian-drone-laying-mines-hormuz-23617665.html',
        'https://middleeastmonitor.com/20261129-iranian-commander-says-military-plans-under-consideration-to-break-us-naval-blockade',
        'https://www.france24.com/en/middle-east/20261129-live-pakistan-sends-troops-to-saudi-arabia-as-yemen-s-houthis-threaten-red-sea-ports',
        'https://kuwaittimes.com/article/54632/world/coalition-strikes-24-houthi-targets-including-ras-isa-port/',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, steady. Ferries: Irish Ferries' operator page shows 'No Sailing' for Cherbourg–Dublin on Mon 30 Nov (Monday may not be a scheduled day) and the 30 Nov Dublin departure brought forward to 17:00 for weather; next likely Cherbourg–Dublin is Tue 1 Dec 19:30, weather permitting; check live. Brittany Ferries Cherbourg–Rosslare running (Barfleur). Hibernia Line closed. Fuel: no official update since 27 Nov (3% national, Grand Est 6%); fill up in Switzerland. Rhine at Kaub ~1.5–2.0 m, falling but navigable. Yellow extreme-cold warning for Doubs and Haut-Rhin ended Sunday; no A16/A36 closures; farmer actions target supermarkets only. Dublin airport normal. No Donegal warning found.",
    sources: [
      'https://www.irishferries.com/uk-en/sailing-updates/ireland-france/',
      'https://www.directferries.com/cherbourg_dublin_ferry.htm',
      'https://pegelonline.wsv.de/gast/stammdaten?pegelnr=25700100',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
    ],
  },
};

// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-10: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-10',
  issuedAt: '2026-12-10T05:59:27Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Unchanged amber (mid-band). Overnight 8-9 Dec a medium combined strike on Ukraine (Iskander-M, S-400, Zircon plus 76 Shaheds, about 7-10 injured). Moldova reported a drone incursion on 9 Dec (single source). No moves around Kaliningrad; Poland intercepted an Il-20. North Korea fired SRBMs on 9 Dec. Middle East: Houthis hit Riyadh's Kingdom Tower (13 injured); Israel's Knesset confidence vote today. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://www.pravda.com.ua/eng/news/2026/12/09/8066812/',
        'https://www.kyivpost.com/post/92441',
        'https://www.japantimes.co.jp/news/2026/12/09/asia-pacific/north-korea-missile-japan-december',
        'https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. Sarmat test NOTAM covers 8-10 Dec; no launch confirmed. No Sputnik-S indicators, no unusual strategic bomber or SSBN reports, no readiness announcements. Lithuania's Kaliningrad transit order is still an unsigned draft with no Russian military reaction.",
      sources: [
        'https://militarnyi.com/en/news/russia-tests-sarmat-missile/',
        'https://www.themoscowtimes.com/2026/12/08/in-kaliningrad-moscow-s-claims-of-a-european-blockade-stir-unease-but-little-a812477',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or government continuity moves reported in Russia, NATO states, Switzerland or Ireland. Putin's Direct Line runs today 09:00 UTC as scheduled (a normal public appearance).",
      sources: [
        'https://www.france24.com/en/live-news/20261210-putin-stages-marathon-year-end-news-conference-as-war-drags-on',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, leaning amber. Channels stay open: Peskov confirmed the Ushakov-Witkoff/Kushner call (8 Dec), and a 1,200-1,300 each-way prisoner swap is planned before Christmas. No embassy drawdowns or expulsions. US funding deadline midnight 11 Dec (House passed a CR 344-74, Senate failed 45-50); Hegseth has a draft memo on halting Ukraine support and redeploying EUCOM troops in a shutdown. EU 22nd package not yet adopted (14 Dec).",
      sources: [
        'https://sputnikglobe.com/20261209/kremlin-confirms-phone-talks-between-us-envoys-witkoff-kushner-with-kremlin-aide-ushakov-1125209237.html',
        'https://meduza.io/en/news/2026/12/08/trump-envoy-jared-kushner-says-big-russia-ukraine-prisoner-swap-is-planned-before-christmas',
        'https://www.washingtonpost.com/business/2026/12/09/house-votes-avert-shutdown-senate-still-pursuing-separate-plan/',
        'https://www.cbsnews.com/news/hegseth-ukraine-aid-troops-europe-if-government-shutdown/',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no sudden silence. Duma's unanimous 8 Dec appeal to European parliaments over the fake Macron-Burnham transcript warns of the 'full arsenal of forces and means' (two sources plus TASS). Burnham condemned the 'propaganda machine' on 9 Dec. Peskov on 9 Dec was dismissive and mild. Shoigu in Beijing raised Japan's nuclear moves. IRGC says it will control Hormuz 'forever'. Watch Putin's Direct Line today.",
      sources: [
        'https://tass.com/politics/2231251',
        'https://en.apa.az/cis-countries/russian-state-duma-adopts-appeal-to-european-parliaments-over-transcript-of-macron-burnham-conversation-540911',
        'https://wisevoter.com/world/uk/2026/12/09/burnham-condemns-putin-fake-macron-transcript',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. No new sabotage, cable cut or major airport closure in Western Europe on 8-9 Dec. Estonia-Russia crossings closed; first deportation via Narva on 8 Dec (single source); Latvia tightening checks. Zagreb airport closed 7 Dec on a hoax bomb threat; Larnaca briefly halted 8 Dec over a drone. Baltic GPS jamming persists. Continental grid frequency sagged for 27 min on 7 Dec (no outage) amid cold, windless weather and German gas storage below 50%. IRGC claims mines hit tankers in Hormuz (Iranian source only); transits about 33/day vs about 138.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/08/estonia-deports-first-russian-since-closing-border-earlier-this-month-a812472',
        'https://www.euronews.com/2026/12/07/bomb-threat-against-turkish-airlines-flight-forces-temporary-closure-of-airport-in-croatia',
        'https://www.intellinews.com/no-blackout-alert-in-germany-but-europes-grid-sagged-for-27-minutes/',
        'https://gcaptain.com/irans-revolutionary-guards-say-three-oil-tankers-hit-naval-mines-in-strait-of-hormuz/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Fed hiked 25bp to 4.00-4.25% on 9 Dec (12-0); US indices flat, Europe up (FTSE record), Asia relief rally. VIX about 20.7 (down from 21.8). Gold about 3,770-3,860 (feed 3,808), no safe-haven spike. Brent settled 90.10 (feed 87.49). EUR/CHF about 0.928-0.930, no franc bid. TTF about 76/MWh, down 4%. Bitcoin about 50k. Today: SNB (hold at 0% expected) and US CPI.",
      sources: [
        'https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html',
        'https://www.marketalleys.com/post/marketalleys-closing-tape-2026-12-09',
        'https://primexbt.com/news/brent-settles-0-7-lower-at-90-10-as-u-s-crude-build-outweighs-hormuz-tanker-atta/',
        'https://www.snb.ch/en/the-snb/mandates-goals/statistics/statistics-pub/current_interest_exchange_rates',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). Russia-NATO confrontation over the fake transcript, US shutdown risk with a possible EUCOM drawdown, Hormuz disruption, North Korean missile tests and the Japan nuclear debate all persist. G20 on 14-15 Dec without Putin.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/9/israels-knesset-to-hold-confidence-vote-on-new-eisenkot-government',
        'https://www.cbsnews.com/news/hegseth-ukraine-aid-troops-europe-if-government-shutdown/',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing further. Tug strike suspended; Brussels meeting 14 Dec, unlimited notice from 15 Dec. Grand Est fuel: 8% of stations with problems (9 Dec 09h), improving. 9 Dec snow (Haute-Saone/Vosges orange) giving way to a thaw today. Swiss A16 roadworks south of Valbirse; northern route via Moutier-Delemont-Boncourt unaffected. Ferries and Swiss/Dublin airports normal. Local SUD-Rail TGV Sud-Est notice 10 Dec 19:00 to 14 Dec 09:00; ADP (Roissy/Orly) strike 17-20 Dec. Donegal mild; unsettled and windy from 12-13 Dec.",
    sources: [
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://lesinguliersete.fr/les-remorqueurs-suspendent-la-greve-et-gardent-un-preavis-illimite-pour-decembre/',
      'https://www.rts.ch/info/regions/berne/2026/article/a16-transjurane-les-travaux-provoquent-d-importants-bouchons-29414044.html',
      'https://www.volclaim.com/actualite-aerienne/greve-aeroports-de-paris-adp-17-20-decembre-2026-roissy-orly.html',
      'https://extra.ie/2026/12/08/news/irish-news/weekend-weather-forecast-dull',
    ],
  },
};

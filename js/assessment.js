// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-17: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-17',
  issuedAt: '2026-12-17T05:57:22Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper-mid band), unchanged. US-Iran: Rezaei's order to strike US warships near Iranian vessels was given on 14 Dec; no clash found since, and CENTCOM keeps the blockade without retaliating. The IRGC says four tankers caught fire on 16 Dec and declared a 'new phase' in which no ship passes without Iranian permission (unverified by Reuters). Russia-Ukraine: overnight 15-16 Dec ballistic and drone attack killed at least 7 in Kyiv and 11 nationwide; Kharkiv hit by day on 16 Dec. Lithuania rejects the 40,000-troop Kaliningrad figure while noting 'a certain increase'. No incursions into NATO states 15-17 Dec. North Korea fired a close-range ballistic missile on 16 Dec. No NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://thedefensepost.com/2026/12/15/iran-strike-us-warships/',
        'https://www.koreatimes.co.kr/world/20261217/iran-says-oil-tankers-on-fire-in-hormuz-announces-new-phase-of-management',
        'https://cbnc.com/iran-rezaei-orders-break-us-blockade-centcom-hormuz/',
        'https://www.pravda.com.ua/eng/news/2026/12/16/8067978/',
        'https://militarnyi.com/en/news/lithuania-denies-more-troops-in-kaliningrad/',
        'https://www.wsls.com/news/world/2026/12/16/north-korea-again-launches-ballistic-missile-toward-the-sea/',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. Sarmat combat duty is a declaration (Putin, 13 Dec); IISS sees possible entry into service but not full operation, and Podvig says the planned test slipped to 2027. No Russian nuclear exercise, SSBN surge, unusual NOTAMs, bomber patrols or Sputnik-S news for 15-17 Dec.",
      sources: [
        'https://www.armyrecognition.com/news/army-news/2026/russia-puts-nuclear-capable-rs-28-sarmat-missile-on-combat-duty-after-15-years-of-development',
        'https://militarnyi.com/en/news/russia-tests-sarmat-missile/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No alerts, shelter activations, leadership relocations or Doomsday-aircraft activity in Russia, NATO states, Switzerland or Ireland. Background only: Poland opened the first shelter of its new civil-protection programme in Malbork on 16 Dec (long-term preparation).",
      sources: [
        'https://notesfrompoland.com/2026/12/16/poland-opens-first-shelter-built-under-new-government-civilian-protection-programme/',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Prisoner exchange completed two stages on 15-16 Dec (about 500 and 502 per side; roughly 1,002 each so far), with about 700 per side still to come before year end. Holiday truces still on (Russia warns of an 'adequate response' to violations). EU 22nd package politically approved 14 Dec, awaiting publication. Trump told Zelensky to 'do it' after Zelensky offered to step aside if Russia ends the war; EU leaders rejected Trump's framing at the 16 Dec summit. Peskov: no Witkoff/Kushner trip to Russia planned. No expulsions or drawdowns. Iran says there are no negotiations with the US and has dropped the Islamabad memorandum.",
      sources: [
        'https://www.washingtontimes.com/news/2026/dec/16/ukraine-russia-swap-502-prisoners-side-deal-overseen-us-envoys/',
        'https://www.africanews.com/2026/12/15/russia-and-ukraine-confirm-ceasefire-over-end-of-year-holidays/',
        'https://www.france24.com/en/europe/20261215-zelensky-says-he-is-ready-to-step-down-if-russia-ends-the-war',
        'https://www.aa.com.tr/en/russia-ukraine-war/kremlin-says-it-has-yet-to-review-zelenskyys-conditional-resignation-remarks/4161383',
        'https://dunyanews.tv/en/World/987131-islamabad-memorandum-no-longer-on-agenda-send-new-proposal-abbas-ara',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, easing: no Russian nuclear statement found for 15-17 Dec, no ultimatum, no readiness announcement, no silence. Latest items remain Putin's 10 Dec boasts and 13 Dec 'ready to repel' remark, Medvedev's 11 Dec doctrine restatement and Putin's 14 Dec 'no winners in a nuclear war'. Peskov on 16 Dec spoke only about Zelensky, envoys and the G20. If quiet continues a few more days, lower to green.",
      sources: [
        'https://www.yahoo.com/news/politics/articles/putin-reiterates-nuclear-war-warning-190902292.html',
        'https://www.washingtonpost.com/world/2026/12/10/russian-president-putin-boasts-about-war-gains-nuclear-weapons-news-conference/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Open cases: Coevorden-Bad Bentheim rail tampering (no arrests, no claim), Bedag cyberattack on Canton Bern systems (stabilised since 11 Dec, analysis ongoing), Serbia's Prva Iskra blasts (cause undetermined; plant director's lightning theory contradicted by weather). UK attributed a June energy-sector cyberattack to the FSB. No new Western European grid, cable, GPS-jamming or airport-drone event 15-17 Dec. Hormuz: Iran's army says a tanker hit a mine east of the strait (16 Dec); UKMTO reports another hit by a projectile.",
      sources: [
        'https://nltimes.nl/2026/12/13/seven-13-trains-cancelled-suspected-sabotage-disrupts-new-netherlands-germany-line',
        'https://www.swissinfo.ch/eng/various/bern-based-bedag-informatik-falls-victim-to-a-cyber-attack/92529097',
        'https://meduza.io/en/news/2026/12/15/director-of-serbian-explosives-plant-says-lightning-or-sabotage-may-have-caused-a-series-of-deadly-blasts-but-there-were-no-thunderstorms-that-day',
        'https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-16-2026',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 16 Dec: S&P +1.2%, Nasdaq +1.5% on a chip rebound; VIX 23.77 (-6%). Europe weaker (STOXX 600 -0.9%, SMI about -0.6%) on a soft PMI and rate-hike fears. Brent about 85-86 (sources differ). Gold fell (about 3,640-3,690). TTF 68.2 EUR/MWh (-4.9%). EUR/CHF about 0.933. No safe-haven flows despite Iran's blockade threats. ECB and BoE expected to hike today, BoJ tomorrow.",
      sources: [
        'https://portfolio-terminal.com/markets/stock-market-close/december-16-2026',
        'https://www.newsquawk.com/headlines/newsquawk-european-market-wrap---16th-december-2026',
        'https://tradingeconomics.com/commodity/eu-natural-gas',
        'https://www.cnbc.com/2026/12/16/bank-of-england-ecb-interest-rate-decisions-december-2026.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. Iran: orders to break the US blockade, 'new phase' Hormuz control claim, no negotiations. North Korea: Kim visited a nuclear weapons base (14 Dec); a party statement (15 Dec) says it will 'reset' its nuclear posture, speed the buildup and named Japan a target; year-end plenary to take 'decisive' steps. US-Europe strain over the G20 text omitting Ukraine and Trump's Zelensky remarks; Europe now Ukraine's main funder. No arms-control talks.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-14/north-korea-to-revise-nuclear-buildup-plans-names-japan-as-target',
        'https://www.upi.com/Top_News/World-News/2026/12/15/North-Korea-nuclear-buildup-US-Japan-NCS-IAEA/7131797319487/',
        'https://www.kyivpost.com/post/93104',
        'https://france24.com/en/france/20261216-macron-pledges-interceptors-for-ukraine-as-zelensky-says-russia-stepping-up-attacks-on-civilians',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. ADP staff strike at Roissy/Orly 17-20 Dec has started (queues likely, no cancellations announced; not on the route). French tug strike still suspended, open-ended notice remains. Grand Est fuel improved to 7% of stations with difficulties (16 Dec). No road weather warnings found. Ferries running; marine gale warnings on Irish waters 15-18 Dec may affect crossings. SWISS Zurich-Dublin listed around CHF 290 for late December.",
    sources: [
      'https://www.sortiraparis.com/en/news/in-paris/articles/359674-strike-at-roissy-and-orly-from-december-17-to-20-2026-the-details',
      'https://lemarin.ouest-france.fr/shipping/la-greve-dans-le-remorquage-portuaire-reste-suspendue-pour-linstant-444abd2c-f7e2-11f1-a42a-9e0dd52ecb90',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.rte.ie/weather/',
    ],
  },
};

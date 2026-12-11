// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-11: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-11',
  issuedAt: '2026-12-11T05:57:46Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), unchanged. Russian missile and drone strikes on Ukraine continue nightly (overnight 10-11 Dec: Kyiv, Dnipro, Kharkiv, Kryvyi Rih; Tu-160s airborne). Moldova closed northern airspace briefly on 9 Dec after two Russian drones entered. Putin on 10 Dec ordered military reinforcement of Kaliningrad, citing the fake Macron-Burnham transcript. Lithuania's transit order still an unsigned draft. Israel: Eisenkot government won the confidence vote 58-50; Netanyahu out. North Korea fired SRBMs on 9 and 10 Dec. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://www.abc.net.au/news/2026-12-11/vladimir-putin-holds-end-of-year-press-conference/107486996',
        'https://tass.com/politics/2232543',
        'https://en.interfax.com.ua/news/general/1249382.html',
        'https://www.aljazeera.com/news/2026/12/10/israels-gadi-eisenkot-wins-confidence-vote-ousting-netanyahu-as-pm',
        'https://www.aljazeera.com/news/2026/12/10/north-korea-spends-second-day-launching-ballistic-missiles',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No confirmed Sarmat launch in the 8-10 Dec NOTAM window (watch for a slip to 11 Dec). Putin's nuclear boasts on 10 Dec (tactical arsenal 'many times' NATO's; Oreshnik being adapted for conventional use) announced no doctrine, test or readiness change. Bomber flights match the routine Ukraine strike pattern. US Navy stood up a 9th Fleet for SSBNs (organisational, not an alert). No Sputnik-S or ASAT indicators.",
      sources: [
        'https://militarnyi.com/en/news/russia-tests-sarmat-missile/',
        'https://www.cbsnews.com/news/putin-touts-nuclear-arsenal-success-in-ukraine-year-end-press-conference/',
        'https://defensenews.com/naval/2026/12/10/navy-stands-up-us-9th-fleet-to-oversee-ballistic-missile-submarines-nuclear-facilities',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or Doomsday aircraft activity in Russia, NATO states, Switzerland or Ireland. Putin held his normal year-end press conference in Moscow on 10 Dec. Background only: Helsinki civil-defence summit raised over EUR 100m for Ukrainian shelters; Greece planning a large emergency shelter.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/10/putin-holds-year-end-press-conference-and-call-in-show-follow-live-a812494',
        'https://valtioneuvosto.fi/en/-/civil-defence-summit-raises-over-eur-100-million-to-protect-civilians-in-ukraine',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, leaning amber. No expulsions, embassy drawdowns or broken-off talks. The Ushakov-Witkoff/Kushner channel works (9 Dec call on the prisoner swap and European participation); Putin repeated his invitation to Zelensky. Key risk today: Senate cloture vote on the House stopgap (needs 60) before midnight; if a shutdown starts, Hegseth's unsigned memo would halt all US support to Ukraine and begin redeploying EUCOM forces. That would be a major alliance shock but is not itself a framework diplomacy trigger. EU 22nd sanctions package: ambassadors aim to agree today, ministers 14 Dec.",
      sources: [
        'https://warhistory.org/maps/ukraine/2026-12-09/kremlin-says-putin-aide-ushakov-and-trump-envoys-witkoff-and-kushner-discussed-a-possible-russia-ukraine-prisoner-swap-and-european-participation-in-peace-talks-in-a-tuesday-call',
        'https://thehill.com/homenews/senate/6271842-senate-set-vote-shutdown/',
        'https://www.military.com/hegseth-memo-would-halt-ukraine-support-pull-troops-from-europe-in-a-shutdown',
        'https://agenceurope.eu/en/bulletin/article/14000/30/eu-countries-could-agree-on-22nd-sanctions-package-on-friday-11-december',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no silence. Putin on 10 Dec boasted of nuclear superiority, said France cannot replace the US umbrella, promised 'appropriate action' over European statements and demanded Macron and Burnham deny the fake transcript 'personally' (no deadline). He also said Russia has 'no intention of attacking Europe'. Peskov says the Kremlin has 'no doubts' the transcript is real; Lavrov called it 'a confession of guilt'.",
      sources: [
        'https://www.pbs.org/newshour/world/putin-boasts-about-russias-position-in-ukraine-and-nuclear-arsenal-in-his-year-end-news-conference',
        'https://english.news.cn/europe/20261210/1bbab01bf9a94796a997a982901cfd1c/c.html',
        'https://meduza.io/en/news/2026/12/10/putin-demands-macron-and-british-prime-minister-andy-burnham-personally-deny-fake-transcript-of-them-plotting-to-blockade-kaliningrad',
        'https://theins.press/en/news/300517',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, unchanged. GPS jamming affected about 50-80 aircraft near Amsterdam for about 20 min on 10 Dec; LVNL calls deliberate jamming plausible and RDI is investigating (single source). Baltic GNSS jamming persists. Estonia's border with Russia closed since 1 Dec after alleged GRU sabotage at a drone plant. Hormuz tanker attacks continue (Qatari LNG carrier set on fire 8 Dec; IRGC claims two tankers exploded 9 Dec); JMIC threat level SEVERE. No sabotage, cable cut, grid event or major cyberattack in CH, FR, DE, UK or IE on 9-11 Dec.",
      sources: [
        'https://orbital-wire.com/satellite-infrastructure/amsterdam-gps-jamming-space-force-leo-backup/',
        'https://v4rde.io/insights/gnss-jamming-baltic-fixed-core',
        'https://gcaptain.com/qatari-lng-tanker-attack-threatens-recovery-in-exports/',
        'https://tvpworld.com/96811903/estonia-closes-russia-border-europes-dilemma-over-sabotage',
      ],
    },
    markets: {
      status: 'green',
      note: "Green by judgement, although the feed shows amber on VIX. VIX closed 26.23 (+26.5%) on 10 Dec, but the cause was macro: the Fed hike on 9 Dec, sticky US CPI (3.7% y/y) and AI-funding fears. Dow -3.1%, S&P -2.9%, SMI -1.4%; Nikkei -3%, Kospi -4.4% this morning. There was no safe-haven pattern: gold fell, the franc weakened after the SNB held at 0% (EUR/CHF about 0.932), Brent was flat at about 89-90 and Bitcoin fell. Recheck if gold, CHF and Brent rise together.",
      sources: [
        'https://www.ad-hoc-news.de/boerse/news/marktberichte/vix-closes-at-26-23-up-26-53-prozent-as-ai-fears-hit-stocks/70663989',
        'https://portfolio-terminal.com/markets/stock-market-close/december-10-2026',
        'https://investinglive.com/central-banks/snb-leaves-policy-rate-unchanged-at-0-in-december-meeting-as-widely-expected/',
        'https://bloomberg.com/news/articles/2026-12-10/gold-holds-decline-as-stubborn-us-inflation-fuels-rate-hike-bets',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). The Kaliningrad confrontation over the fake transcript, US shutdown risk with a possible EUCOM drawdown, the near-closed Strait of Hormuz under a US blockade, North Korea's two days of missile launches after a Kim-Xi summit, and no New START since February. US House passed an Iran war-powers resolution 213-208. G20 at Doral 14-15 Dec with Lavrov in place of Putin.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/10/north-korea-spends-second-day-launching-ballistic-missiles',
        'https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/',
        'https://abc.net.au/news/2026-12-11/us-house-of-reps-approves-effort-to-stop-iran-war/107488150',
        'https://tafs.uz/en/2026/12/10/g20-summit-to-be-held-december-14-15-in-doral-florida-who-is-invited-and-who-is-not',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing. No live blocker on the road route. Tug strike suspended, unlimited notice from 15 Dec if the 14 Dec Brussels meeting fails (could affect Cherbourg). Grand Est fuel: 8% of stations short on 9 Dec (no later figure). The 9 Dec snow and ice has passed. No December closures found on the Moutier-Delemont-Boncourt route. Ferries: Stena ended Cherbourg-Rosslare in Sept 2026; Brittany Ferries (Rosslare, 5 a week) and Irish Ferries (Dublin) are running without cancellations. Airports normal. ADP strike at Roissy/Orly 17-20 Dec. Donegal unsettled from 12-13 Dec, no warnings yet. Irish DFA China advice page changed on 10 Dec; the level appears unchanged at 'High degree of caution' (check by hand).",
    sources: [
      'https://lesinguliersete.fr/les-remorqueurs-suspendent-la-greve-et-gardent-un-preavis-illimite-pour-decembre/',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.connexionfrance.com/news/stena-line-to-end-popular-france-ireland-ferry-crossing/732938',
      'https://airkarma.fr/actualites/greve-aeroports-paris-roissy-orly-17-20-decembre-2026',
      'https://www.ireland.ie/en/dfa/overseas-travel/advice/china/',
    ],
  },
};

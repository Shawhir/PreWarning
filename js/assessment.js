// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-12: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-12',
  issuedAt: '2026-12-12T05:57:34Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), unchanged. Heavy Russian strike overnight into 11 Dec (about 28-34 missiles incl. 29 Kh-101 and 130-150 drones on 12 regions; Kyiv's Pivdennyi Bridge and power plants hit; at least 6-13 killed). No confirmed deployment yet under Putin's 10 Dec Kaliningrad reinforcement order; Zelensky's 40,000-troop claim is unverified and Lithuania sees no movements. Lithuania's transit order still a draft. Moldova reports 8 Russian airspace violations in a week; no NATO airspace violation 10-12 Dec. US blockade of Iran continues (170 ships redirected). Eisenkot government sworn in. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://www.usnews.com/news/world/articles/2026-12-11/russian-strikes-kill-six-in-ukraine-hit-a-kyiv-bridge',
        'https://www.washingtontimes.com/news/2026/dec/11/russian-strikes-ukraine-kill-least-13-people-overnight-major/',
        'https://thedefensepost.com/2026/12/10/russia-strengthen-kaliningrad/',
        'https://united24media.com/world/putin-vows-to-militarize-kaliningrad-further-and-expand-russias-land-corridor-to-occupied-crimea-25112',
        'https://gulfnews.com/world/mena/strait-of-hormuz-crisis-us-redirects-170-ships-as-blockade-of-iran-continues-1.500780736',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. The Sarmat NOTAM window (8-10 Dec) passed with no confirmed launch; watch for a new NOTAM. No Russian or NATO nuclear exercise or readiness change. US Navy stood up the 9th Fleet on 10 Dec to command SSBNs and E-6B aircraft (organisational, not an alert). Space Command nominee told Congress Russia is developing the Sputnik-S nuclear ASAT; Russia has stopped registering military satellites with the UN. No launch.",
      sources: [
        'https://interestingengineering.com/military/russia-satan-2-icbm-test-launch',
        'https://www.navalnews.com/naval-news/2026/12/us-navy-establishes-9th-fleet-strategic-deterrence/',
        'https://www.axios.com/2026/12/10/russia-un-regulations-satellite-registration',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or continuity moves in Russia, NATO states, Switzerland or Ireland. No unusual E-4B activity. Background only: Poland's 2027-31 civil-defence budget; Ireland pledged EUR 3m for shelters in Ukraine (8 Dec).",
      sources: [
        'https://www.kyivpost.com/post/92087',
        'https://wisevoter.com/world/2026/12/08/ireland-pledge-ukraine-civil-protection-shelters',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green (eased). US shutdown averted: the Senate passed the stopgap 82-14 late on 11 Dec, funding to 19 Mar 2027; Hegseth's contingency memo was never signed. Rubio has not ruled out withdrawing thousands of US troops from Europe anyway (watch). EU ambassadors agreed the 22nd sanctions package on 11 Dec; ministers adopt it 14 Dec. Talks channel open: Peskov briefed on prospects for three-way talks (11 Dec); prisoner swap still planned before Christmas, no date. No expulsions or embassy drawdowns.",
      sources: [
        'https://www.kpbs.org/news/politics/2026/12/11/senate-passes-stopgap-bill-to-extend-government-funding-averting-a-shutdown',
        'https://www.foxnews.com/politics/us-troops-could-leave-europe-even-shutdown-crisis-averted-rubio-says',
        'https://kyivindependent.com/eu-ambassadors-agree-on-22nd-package-of-russia-sanctions/',
        'https://tass.com/politics/2233639',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no silence. Medvedev (reported 11-12 Dec, low-tier sources only) said Russia could answer a massive non-nuclear attack with a nuclear strike and told UK/French leaders to study the doctrine; this restates doctrine. No new Lavrov, Shoigu or Duma statements. No new Macron/Burnham response to Putin's 10 Dec demand (their denial dates from 4 Dec).",
      sources: [
        'https://tafs.uz/en/2026/12/12/medvedev-says-russia-could-respond-with-nuclear-strike-to-a-massive-non-nuclear-attack',
        'https://www.npr.org/2026/12/10/g-s1-158613/russia-putin-end-of-year-news-conference',
        'https://english.nv.ua/nation/putin-comments-for-the-first-time-on-fake-macron-burnham-call-50666876.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, holding. Correction: the Amsterdam GPS jamming noted yesterday happened on 9 Nov, not 10 Dec (the 10 Dec item was commentary). No new sabotage, cable cut, airport drone closure, grid outage or major cyberattack in CH, FR, DE, UK or IE on 10-12 Dec. UKMTO reported a vessel hit by an unknown projectile off Khasab, Oman on 11 Dec. Estonia's Russian border stays closed; Baltic GNSS jamming persists.",
      sources: [
        'https://www.theflightbrief.com/articles/schiphol-gps-interference-rdi-investigation',
        'https://www.world-today-news.com/uk-reports-tanker-struck-by-unknown-projectile-near-strait-of-hormuz-off-oman/',
        'https://v4rde.io/insights/gnss-jamming-baltic-fixed-core',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. VIX closed 23.25 on 11 Dec (-11% from 26.23). S&P +0.3%, Dow -0.3% (week about -3.2% to -3.5%, driven by the Fed hike and AI-funding worries); STOXX 600 -0.6%, SMI -0.3%. Brent fell up to 6% intraday to 84.77, lowest since August, on Iran de-escalation hopes (House war-powers vote, Eisenkot replacing Netanyahu). Gold about 3,670-3,740, no safe-haven bid; EUR/CHF about 0.930-0.932 (franc weaker after the SNB hold). Bitcoin about 47k.",
      sources: [
        'https://ceoeconomy.com/article/nyse-market-close-2026-12-11',
        'https://oilprice.com/Energy/Energy-General/Oil-Prices-Slide-7-as-Peace-Hopes-Outrun-Gulf-Risks.html',
        'https://www.cnbc.com/2026/12/11/oil-price-today-wti-brent.html',
        'https://finscans.com/news/2026/12/10/swiss-franc-slips-as-markets-price-66-chance-of-march-2027',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), slight easing. Iran de-escalation hopes after the House war-powers vote (213-208, non-binding) and Netanyahu's exit, but no Hormuz deal and Gulf exports about 28% of pre-war. North Korea's 9-10 Dec launches. US-Europe strain over possible troop withdrawals. G20 at Doral 14-15 Dec: Xi confirmed with a Trump meeting expected; Lavrov for Russia.",
      sources: [
        'https://thehill.com/homenews/house/6273476-house-passes-fourth-iran-war-powers-resolution/',
        'https://political.org/2026/12/11/china-confirms-xi-jinping-will-attend-g20-summit-at-trumps-doral-resort-in-miami/',
        'https://thediplomat.com/2026/12/north-korea-fires-ballistic-missiles-a-week-after-kims-china-trip/',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing; could drop to green after 14-15 Dec if the tug strike does not resume. Tug strike suspended, unlimited notice from 15 Dec; France-EU technical meeting 14 Dec (Cherbourg not named in reports). Grand Est fuel: 7-8% of stations with difficulties (11 Dec 09:00). Snow warnings lifted on the French route; no warnings found for the weekend. Ferries running; no December cancellations. ADP strike at Roissy/Orly 17-20 Dec; possible easyJet Portugal crew strike 19-23 Dec (single source). Donegal: rain and fog, no land warnings. US shutdown averted.",
    sources: [
      'https://sevenradio.fr/2026/12/09/le-havre-soulagement-sur-les-quais-la-greve-des-remorqueurs-est-mise-en-pause',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.irishtimes.com/environment/2026/12/11/spells-of-rain-and-fog-expected-over-the-weekend-met-eireann-says/',
      'https://www.cestlagreve.fr/greve/aeroports-paris-decembre-2026/',
    ],
  },
};

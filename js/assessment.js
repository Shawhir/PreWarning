// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-14: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-14',
  issuedAt: '2026-12-14T05:58:07Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), unchanged. Russia sent 105 drones at Ukraine on 13 Dec after the heavy 10-11 Dec missile strike. Kaliningrad airlift: at least 14 Il-76s on 9-11 Dec and about 16 Il-76/An-124 arrivals over 9-12 Dec, the busiest week since tracking began (one OSINT source; cargo unknown; NATO reportedly intercepted two). No named unit deployment confirmed; the 40,000-troop plan comes only from Ukrainian intelligence. Lithuania's transit order still a draft. Iran bars ships calling at Israeli ports from Hormuz from 1 Jan 2027; US blockade continues. Holiday ceasefires 31 Dec-2 Jan and 6-8 Jan agreed. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://112.ua/en/rosia-atakuvala-ukrainu-105-bezpilotnikami-poraneni-pozezi-ta-poskodzenna-infrastrukturi-204494',
        'https://defence-blog.com/record-russian-airlift-hits-kaliningrad-days-after-putins-vow/',
        'https://militarnyi.com/en/news/russia-increase-military-transport-flights-kaliningrad-region/',
        'https://www.pravda.com.ua/eng/news/2026/12/10/8067138/',
        'https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. Putin claimed on 13 Dec (Vesti interview) that Sarmat went on combat duty 'a couple of months ago'; no date, disputed by experts, and a similar claim was made in 2023. It is a statement, counted under rhetoric, not an observed readiness change. No confirmation that a Sarmat test flew in the 8-10 Dec window. No Sputnik-S launch, no strategic exercise, no unusual bomber or SSBN activity.",
      sources: [
        'https://tass.com/politics/2234221',
        'https://united24media.com/war-in-ukraine/putin-announces-deployment-of-russias-nuclear-capable-sarmat-missile-25181',
        'https://www.themoscowtimes.com/2026/11/23/kremlin-dismisses-reports-about-alleged-nuclear-armed-satellite-launch-a94349',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or continuity moves in Russia, NATO states, Switzerland or Ireland. Only E-4B item is a routine simulator upgrade (11 Dec).",
      sources: [
        'https://www.defconlevel.com/alert/2026-12-11-8th-air-force-j-gsoc-e-4b-simulator-undergoes-upgrades-to-expand-aerial-refueling-training',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Prisoner swap of 3,404 still set for 15-16 Dec in Belarus; both sides have submitted lists. Holiday ceasefires 31 Dec-2 Jan and 6-8 Jan confirmed by Moscow and supported by Zelensky; 24-26 Dec not agreed. Peskov: no new trilateral round before year end, but dialogue not halted. EU foreign ministers due to adopt the 22nd sanctions package today. No expulsions or drawdowns. Watch: possible US troop cuts in Europe (Rubio, unconfirmed by wires).",
      sources: [
        'https://hromadske.ua/en/war/275405-ukraine-confirms-readiness-for-major-prisoner-exchange-rejects-russian-claims-of-delays',
        'https://thedefensepost.com/2026/12/12/russia-ukraine-back-holiday-ceasefires-over-new-year-orthodox-christmas/',
        'https://ukrmedia.news/en/world/peskov-no-new-round-of-trilateral-talks-before-end-of-2026/',
        'https://www.eurointegration.com.ua/eng/news/2026/12/11/7251954',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no silence. Putin on 13 Dec (Vesti) said Russia is 'of course' ready to repel any European attack, citing hypersonic and intermediate-range nuclear systems, and claimed Sarmat is on combat duty, while repeating Russia has no intention of fighting Europe. A Rossiyskaya Gazeta pundit claimed nuclear warheads are in Kaliningrad (no official statement). Medvedev's 11 Dec doctrine restatement stands. No Kremlin retaliation statement over the reported Ukrainian strike on a Veliky Novgorod missile-electronics plant.",
      sources: [
        'https://tass.com/politics/2234223',
        'https://www.kyivpost.com/post/92847',
        'https://euromaidanpress.com/2026/12/13/russian-state-papers-pundit-claims-nuclear-warheads-in-kaliningrad-the-exclave-a-fake-franco-british-call-said-russia-should-lose/',
        'https://militarnyi.com/en/news/veliky-novgorod-drone-attack-okb-planeta-plant/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Serbia's Prva Iskra blast: toll now 14 dead, 1,727 injured, about 6,000 evacuated; cause undetermined, no evidence of foul play so far, Russia denies involvement. Hormuz: IRGC claims five US-escorted tankers hit mines on 13 Dec; CENTCOM calls it false; the last confirmed strike was 11 Dec off Oman. Baltic GNSS jamming persists. No sabotage, cable cut, airport drone closure or cyber/grid event in CH, FR, DE, UK or IE on 12-14 Dec.",
      sources: [
        'https://abcnews.com/International/huge-blast-reported-serbian-explosives-factory-belgrade/story?id=138867932',
        'https://www.abc.net.au/news/2026-12-13/what-we-know-serbia-prva-iskra-explosion-why-it-matters/107493994',
        'https://www.cnbc.com/2026/12/13/iran-strait-of-hormuz-tankers-mine-strikes.html',
        'https://gulfnews.com/world/mena/fact-check-iran-reports-five-tankers-hit-mines-in-hormuz-us-disputes-irgc-claim-1.500782480',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Monday opens risk-on: Nikkei +2.2% (Tankan at a 35-year high), Kospi up, US futures +0.4%. Brent steady about 85 despite the Hormuz mine claims. Gold about 3,700-3,744, no safe-haven bid. Feed values for VIX (23.25) and EUR/CHF (0.9297) are stale weekend values. ECB and BoE expected to hike 17 Dec, BoJ 18 Dec.",
      sources: [
        'https://investinglive.com/stock-market-update/nikkei-jumps-2-on-tankan-and-chip-rebound-as-oil-shrugs-off-rival-hormuz-mine-claims/',
        'https://www.cnbc.com/2026/12/13/stock-market-today-live-updates.html',
        'https://fxstreet.com/news/gold-slides-back-to-3-700-as-fed-hike-bets-and-bullish-usd-continue-to-cap-upside-202612140454',
        'https://www.newsquawk.com/headlines/week-in-focus---14-18th-dec-2026-highlights-include-ecb-boe-boj-us-ppi-us-retail-sales-china-activity-data-and-japanese-inflation',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). G20 at Doral 14-15 Dec: Xi in person, Lavrov leads Russia, Kremlin says Putin joins by video today; Xi-Trump dinner expected around 15-16 Dec. Iran-US confrontation at Hormuz continues. North Korea's 9-10 Dec launches. No arms-control negotiations after New START; NYT reports China accelerating its buildup.",
      sources: [
        'https://tass.com/politics/2234339',
        'https://usaherald.com/g20-miami-doral-summit-trump-xi-dinner-vietnam-trade-deal-putin-zelensky-absent/',
        'https://www.armscontrol.org/act/2026-12/news/china-russia-us-discuss-nuclear-risk-reduction',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing; decision today. Tug strike: France-Italy-Spain-Commission meeting in Brussels today; unlimited strike notice can resume from 15 Dec if talks fail (no preview yet; Cherbourg impact unclear). Grand Est fuel stable at 7-8%. Sunday's yellow snow/ice warning on the French route has passed. Cherbourg-Rosslare running, no cancellations. ADP strike at Roissy/Orly 17-20 Dec. easyJet Portugal crew strike 30 Dec-3 Jan confirmed (not on the route). Donegal: no warnings found.",
    sources: [
      'https://www.shango.media/bfm-tv-greve-des-marins-remorqueurs-le-mouvement-en-defense-du-pavillon-francais-suspendu-une-reprise-possible-le-15-decembre-12129322',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.sortiraparis.com/en/news/in-paris/articles/359674-strike-at-roissy-and-orly-from-december-17-to-20-2026-a-strike-notice-for-christmas',
      'https://observador.pt/2026/12/11/tripulantes-da-easyjet-em-greve-de-cinco-dias-na-passagem-de-ano-apos-88-rejeitarem-proposta-da-empresa/',
    ],
  },
};

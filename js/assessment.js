// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-15: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-15',
  issuedAt: '2026-12-15T05:57:17Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), unchanged. Russia sent 123 drones at Ukraine overnight 13-14 Dec (no missile salvo); Ukrainian monitors report Tu-95/Tu-160 repositioning for another strike (single source). Russia's defence ministry confirmed three holiday truces: 24-26 Dec, 31 Dec-2 Jan, 6-8 Jan. Kaliningrad: 16-20 transport arrivals 9-12 Dec (ISW data), but no named unit and no visible ground-troop arrivals; the 40,000 figure is unverified. US-Iran exchange: US strike on Hengam Island late 13 Dec; IRGC drones at Kuwait's Ali Al Salem base 14 Dec, all intercepted; Trump says the US may 'finish' the war. Iran is not a nuclear power; no NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://www.pravda.com.ua/eng/news/2026/12/14/8067625/',
        'https://www.euronews.com/2026/12/14/russian-defence-ministry-confirms-holiday-ceasefires',
        'https://theins.press/en/news/300663',
        'https://www.kyivpost.com/post/92918',
        'https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again',
        'https://newarab.com/news/after-iran-hits-kuwait-trump-warns-will-finish-war',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. Putin's 13 Dec claim that Sarmat went on combat duty 'a couple of months ago' is unconfirmed (a similar claim was made in Sept 2023); Podvig reportedly says the flight tests expected 8-12 Dec slipped to 2027. No new NOTAM, nuclear exercise, SSBN surge or Sputnik-S launch. Bomber moves look like conventional strike preparation. Rutte and all NATO ambassadors visited France's Ile Longue SSBN base on 10 Dec (signalling, not readiness).",
      sources: [
        'https://militarnyi.com/en/news/six-years-behind-schedule-putin-announces-rs-28-sarmat-missile-system-entered-combat-duty/',
        'https://www.kyivpost.com/post/92642',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or continuity moves in Russia, NATO states, Switzerland or Ireland. E-4B activity routine (presidential travel to the G20).",
      sources: [
        'https://euinsider.eu/news/europe-civil-defense-bomb-shelters-rebuild-2026',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. All three holiday truces agreed (24-26 Dec added at the G20 on 14 Dec and confirmed by Russia's defence ministry). Prisoner swap of 3,404 scheduled 15-16 Dec in Belarus; not yet reported as started. EU foreign ministers approved the 22nd sanctions package on 14 Dec (74 more shadow-fleet vessels; renewal period extended to three years). No expulsions or drawdowns; no new US troop-cut announcement.",
      sources: [
        'https://thehill.com/homenews/administration/6275181-new-year-orthodox-christmas-truce/',
        'https://thedailyguardian.com/world/russia-ukraine-to-hold-major-pow-exchange-in-belarus-on-dec-15-16-belta-reports-783774/',
        'https://agenceurope.eu/en/bulletin/article/14003/6/european-foreign-ministers-approve-22nd-sanctions-package',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no silence. Putin on 13 Dec said Russia is 'of course' ready for war with Europe if attacked and would repel it including with strategic forces, while saying it has no intention of fighting Europe. In his G20 video address on 14 Dec he called the war 'not an invasion' and said Russia is open to peace. At Doral, Merz, Macron, Meloni, Carney and Burnham pressed Lavrov to end the war; Macron proposed turning the truces into a permanent armistice.",
      sources: [
        'https://brusselssignal.eu/2026/12/russia-stands-ready-to-repel-european-attack-with-strategic-forces-putin-says/',
        'https://www.cbc.ca/news/world/g20-summit-trump-putin-russia-ukraine-war-invasion-9.7461020',
        'https://thehill.com/policy/international/6279745-g20-leaders-condemn-putin-war/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Serbia's Prva Iskra blast (12 Dec): mainstream sources say 11 dead (14 reported by one minister); cause undetermined, sabotage not ruled out. Hormuz: IRGC claims more tankers hit mines on 13-14 Dec, CENTCOM denies; UKMTO reported a tanker on fire off Oman on 14 Dec. Latvia changes border procedures from 15 Dec. Unverified single-source items: suspected rail sabotage in Lower Saxony (13 Dec) and an AI-assisted cyberattack on Canton Bern IT (11 Dec). Nothing confirmed in CH, FR, DE, UK or IE.",
      sources: [
        'https://www.b92.net/english/society/292961/eleven-people-killed-in-baric/vest',
        'https://www.middleeasteye.net/live-blog/live-blog-update/us-centcom-refutes-irgc-claims-five-tankers-hit-naval-mines-hormuz-today',
        'https://www.iranintl.com/en/202612140760',
        'https://olgalautman.substack.com/p/the-incident-report-december-11-13',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Monday 14 Dec: S&P -1.15%, Dow -1.0%, Nasdaq -1.2% on tech, banks and Fed-hike worries, not geopolitics. VIX closed 24.61, about +5.9% (the feed's +18.7% looks wrong). Gold fell about 1.6% on a firmer dollar, so no safe-haven bid. Brent about 84.7-86, steady despite Hormuz claims. EUR/CHF 0.931, no franc bid. ECB and BoE decide 17 Dec, BoJ 18 Dec.",
      sources: [
        'https://portfolio-terminal.com/markets/stock-market-close/december-14-2026',
        'https://invezz.com/news/2026/12/14/gold-price-today-slips-0-8-as-key-central-banks-decisions-loom/',
        'https://upstox.com/news/market-news/commodities/crude-oil-tanks-7-over-the-week-gold-silver-prices-tumble-key-factors-to-know/article-204939/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). G20 at Doral ends today without an expected joint declaration; Xi-Trump dinner tonight with the trade truce expiring 10 Jan. US-Iran fighting flared (Hengam strike, Kuwait base attack), though Eisenkot is reported to be withholding approval for an Israeli strike on Iran. North Korea's 9-10 Dec launches. No arms-control talks.",
      sources: [
        'https://www.scmp.com/news/us/diplomacy/article/3378044/g20-miami-summit-enters-final-day-world-leaders-wrap-talks',
        'https://www.latintimes.com/trump-us-china-tariff-truce-extension-g20-602533',
        'https://dawn.com/news/2051087/eisenkot-rejects-plan-to-attack-iran',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber. Key unknown: the outcome of the 14 Dec tug meeting in Brussels was not reported by 06:00 UTC. The CGT's unlimited all-ports strike notice takes effect today if unions judge the talks unsatisfactory, which would expose Cherbourg (ro-ro ferries may manage without tugs). Check Brittany Ferries before travel. Grand Est fuel about 7-8%. No weather warnings found on the route or for Donegal. ADP strike at Roissy/Orly 17-20 Dec. Ferries and Swiss/Dublin airports normal.",
    sources: [
      'https://www.shango.media/bfm-tv-greve-des-marins-remorqueurs-le-mouvement-en-defense-du-pavillon-francais-suspendu-une-reprise-possible-le-15-decembre-12129322',
      'https://lesinguliersete.fr/les-remorqueurs-suspendent-la-greve-et-gardent-un-preavis-illimite-pour-decembre/',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.sortiraparis.com/en/news/in-paris/articles/359674-strike-at-roissy-and-orly-from-december-17-to-20-2026-a-strike-notice-for-christmas',
    ],
  },
};

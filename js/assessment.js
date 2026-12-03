// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-03: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-03',
  issuedAt: '2026-12-03T05:58:56Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band; not red. NATO foreign ministers (2 Dec) reached no consensus on Poland's proposal to shoot down Russian missiles over Ukraine (Lithuania, Canada, Iceland open; others cite legal and escalation concerns); a draft joint statement on Russian hybrid attacks was not issued; Rubio warned the war is 'metastasizing' with growing spillover risk. Russian strikes on 2 Dec killed 14 in Kyiv and Kharkiv; a drone broke windows at the German embassy in Kyiv (after the UK residence was hit on 1 Dec). The warned 41-ballistic mass strike has still not come. No incursions into Poland, Romania, Moldova, the Baltics or Finland on 1–3 Dec; Polish MiG-29s intercepted a transponder-off Russian Il-20 over the Baltic (single source). Russia claims it hit ships near Odesa (unconfirmed). No Oreshnik use.",
      sources: [
        'https://kyivindependent.com/i-dont-see-why-that-would-be-controversial-rubio-signals-openness-to-intercepting-russian-missiles-over-ukraine',
        'https://piqmarkets.com/story/nato-allies-fail-to-agree-on-stronger-response-to-russia',
        'https://www.aljazeera.com/news/2026/12/2/rubio-warns-of-growing-russia-ukraine-war-spillover-threats',
        'https://www.kmbc.com/article/russian-attacks-kyiv-kharkiv-deadly-ukraine-says/74589635',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber. No launch, preparations or NOTAMs for the reported nuclear-armed satellite as of 3 Dec; no new US statement. No Grom exercise, strategic launch, bomber or submarine activity or deployment change. North Korea: new large construction at Yongbyon (NK Pro).",
      sources: [
        'https://www.themoscowtimes.com/2026/11/23/kremlin-dismisses-reports-about-alleged-nuclear-armed-satellite-launch-a94349',
        'https://russianforces.org/blog/rocket_forces/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green, no change. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states. Lugano OSCE security (up to 2,000 troops, airspace restriction to 5 Dec) is event security.",
      sources: [
        'https://www.tio.ch/ticino/cronaca/1966425/via-lugano-osce-sicurezza-dispositivo',
        'https://www.babs.admin.ch/en',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline (friction accumulating). Zakharova (2 Dec) urged foreign governments to evacuate diplomats from Kyiv, saying their safety 'can no longer be guaranteed' after the UK and German embassy incidents: Russian messaging (similar warnings in May and October), not a Western drawdown; no embassies have left. Russia's expulsion of Denmark's attaché (1 Dec) is tit-for-tat; Denmark keeps channels open. OSCE Lugano opens today with Grushko for Russia; Lavrov and Cassis spoke by phone on 2 Dec; Rubio reportedly absent. Kushner and Witkoff briefed the Senate; Peskov says no European negotiator named. Prisoner swap expected before Christmas (Medinsky offers 1,175 each). No new advisories, closures or ordered departures.",
      sources: [
        'https://www.kyivpost.com/analysis/91909',
        'https://www.dagens.com/war/russia-tells-diplomats-to-leave-kyiv-drone-debris-lands-near-german-embassy',
        'https://www.anews.com.tr/world/2026/12/02/russian-swiss-foreign-ministers-discuss-osce-meeting-in-lugano',
        'https://en.h.ua/2026/12/02/russia-ready-1175-prisoner-exchange-ukraine-117-selected',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, sharper. Medvedev (2 Dec, to RIA) said a Russian first strike on the UK, France and Germany would draw no US retaliation and 'nothing would remain' of Europe, reacting to an unverified leaked 'Macron call transcript'; secondary sources only. Lavrov (1 Dec): Europe is 'openly planning' war with Russia within 3–5 years and such a war 'would be short'. Zakharova warned Western politicians to 'understand the consequences'. Per the framework these are secondary officials without ultimatums (amber); red would need a Putin, Peskov or Ryabkov echo, an ultimatum or a readiness announcement. Kim visited Beijing; Seoul says China does not recognise North Korea as nuclear.",
      sources: [
        'https://tafs.uz/en/2026/12/03/medvedev-says-there-will-be-no-retaliatory-strike-against-russia-after-a-nuclear-strike-on-europe',
        'https://unn.ua/en/news/you-think-thousands-of-years-of-radiationmedvedev-threatened-nuclear-strikes-on-three-european-countries',
        'https://thedefensepost.com/2026/12/01/lavrov-european-envoys/',
        'https://www.japantimes.co.jp/news/2026/12/03/asia-pacific/politics/china-north-korea-nuclear-weapons-state/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, upward pressure. Estonia's road border with Russia closed since 1 Dec (rail open); Russia summoned Estonian diplomats and warned of 'violent escalation'; Latvia tightening controls, Norway not closing. Unnamed NATO official: Russia has decided to intensify hybrid war (single source). Hoax bomb threat at a Belfast school 2 Dec (single source); CERT-EU November brief reports destructive attacks on supermarket refrigeration and Russia-linked interference in France. No new cable, grid or airport-drone incidents.",
      sources: [
        'https://www.washingtonpost.com/world/2026/12/01/estonia-russia-border-close-sabotage-arson-intelligence/3432536c-ed44-11f1-9a60-dca748881cec_story.html',
        'https://ukranews.com/en/news/1191259-russian-leadership-decides-to-intensify-hybrid-war-against-nato-media',
        'https://cert.europa.eu/publications/threat-intelligence/cb26-12',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (feed: VIX 18.4; gold, Brent, franc green). 2 Dec: Dow +0.6% (seventh straight gain), S&P flat, Nasdaq −0.5%; Europe +1.1% led by defence stocks (rotation, not panic). Brent settled $95.33 on IRGC mine claims (geopolitical premium, grinding higher); gold ~$3,650–3,690, dollar at a 20-month high; EUR/CHF 0.922. Fed hike ~95% priced for 8–9 Dec; jobs report Friday. EU gas storage ~75%, lowest seasonally since 2011. Would turn amber on Brent above $100 or VIX above 22.",
      sources: [
        'https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212554240.html',
        'https://uk.marketscreener.com/news/european-shares-end-at-two-week-high-on-defence-boost-ce7851dcde8ef521',
        'https://www.cnbc.com/2026/12/02/oil-price-shipping-hormuz-wti-brent.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background). NYT (2 Dec): US–Iran fighting around Hormuz at its most intense since summer, with US airstrikes about every other day, 8 US drones lost in November and ~12 Iranian drones intercepted daily (single chain). UKMTO verified an LNG carrier hit by a projectile on 2 Dec (crew safe); IRGC mine claims disputed. Trump: blockade stays indefinitely; renewed major operations possible after the new year. Kharg convoy not sailed; Iran's oil revenue heading to zero by mid-December. Houthi missile debris hit a Riyadh office tower on 3 Dec (4 hurt). Correction: NPT-bill and Kharg-convoy items are stale.",
      sources: [
        'https://gvwire.com/2026/12/02/iran-is-hitting-ships-and-us-drones-as-hormuz-fighting-escalates/',
        'https://english.alarabiya.net/News/middle-east/2026/12/02/lng-tanker-hit-by-projectile-in-strait-of-hormuz-ukmto-says',
        'https://www.unitedagainstnucleariran.com/analysis/iran-shipping-update-december-2-2026',
        'https://www.aljazeera.com/news/2026/12/3/four-hurt-in-saudi-arabia-as-debris-from-houthi-missile-hits-riyadh-tower',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, holding. French tug strike: 72-hour renewable strike from 2 Dec 09:00 to 5 Dec 09:00 at all ports, threatened to 13 Dec; Fos tugs all out, Le Havre affected, Saint-Nazaire not assisting oil and gas tankers; no fuel outages attributed yet. Cherbourg: cruise call cancelled, but Irish Ferries Cherbourg–Dublin is running (1 Dec ran 1.5 h late; 3 Dec 19:30 delayed up to 30 min). Brittany Ferries normal. Fuel improving nationally (8% of stations with at least one fuel out on 1 Dec; ~4% 'difficulties' on 2 Dec, single source); no new Grand Est figure; fill up in Switzerland. Rhine no longer a constraint. No A16/A36 closures. Met Éireann: fog warnings for the midlands and west (Donegal apparently not included), small-craft warning 4 Dec.",
    sources: [
      'https://www.porttechnology.org/news/ports-and-terminals/french-tug-crews-strike-eu-flag/',
      'https://cherbourgescale.fr/2026/12/le-msc-preziosa-annule-une-nouvelle-escale-a-cherbourg.html',
      'https://www.irishferries.com/ie-en/sailing-updates/ireland-france/',
      'https://essenceradar.fr/',
    ],
  },
};

// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-01: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-01',
  issuedAt: '2026-12-01T05:58:54Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber, mid-band; not red. The warned Russian mass missile strike (41 ballistic + 11 cruise reported in preparation) is not confirmed as having happened: overnight into 1 Dec a nationwide ballistic-missile alert was followed by explosions in Kyiv, but reports describe mainly drones, with no casualties so far. Drone-only nights on 28–29 Nov (at least 10 civilians killed) and 29–30 Nov (139 drones). Poland scrambled jets on 29 and 30 Nov; a Russian strike landed 7 km from the border near Dorohusk with no airspace violation; Poland sent a diplomatic note. No decision on Poland's missile-shootdown request; Poland plans a border no-fly zone by early 2027. No new Baltic, Nordic or Romanian incursions since Latvia on 27 Nov. Russia rejects Kyiv's Black Sea and front-line ceasefire offers (Lavrov: no pause during talks). No Oreshnik use; no new ship strikes off Romania or Bulgaria.",
      sources: [
        'https://en.lb.ua/news/2026/12/01/52266_russians_attack_kyiv_drones.html',
        'https://en.h.ua/2026/12/01/ukraine-ballistic-missile-warning-kyiv-explosions',
        'https://www.pravda.com.ua/eng/news/2026/11/30/8065283/',
        'https://meduza.io/en/news/2026/11/25/bloomberg-poland-proposes-that-nato-consider-shooting-down-russian-missiles-over-ukraine-headed-toward-alliance-territory',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, close to amber. No new US statement, launch preparations or NOTAMs for the reported nuclear-armed satellite (a Plesetsk Angara 'Kosmos' launch listed for 31 Dec is an unconfirmed placeholder). Yars launcher footage near Barnaul (~28 Nov) shows no readiness change (single source). No Grom exercise, strategic launch, bomber or submarine surge.",
      sources: [
        'https://www.washingtontimes.com/news/2026/nov/24/western-intelligence-says-russia-preparing-launch-nuclear-armed/',
        'https://defence24.com/defence-policy/is-russian-nuclear-weaponry-travelling-down-the-street-footage-raises-questions',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green, no change. No civil-defence alerts, shelter orders, leadership relocations or emergency powers in Switzerland, Ireland or NATO states. Lugano airspace restricted 30 Nov–4 Dec for the OSCE ministerial (event security).",
      sources: [
        'https://www.bk.admin.ch/en/newnsb/ygfwEzM1Ewu6',
        'https://www.babs.admin.ch/en',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, borderline. Still no Russian counter-expulsion over the Danish attaché. Prisoner swap: Budanov (30 Nov) says the first stage 'may take place in coming days'. Lavrov (30 Nov, Vedomosti): Russia will host European envoys only if they first state positions, no ceasefire during talks, praise for Witkoff and Kushner; Peskov hopes for a Putin–Trump meeting before year-end. OSCE ministerial in Lugano 3–4 Dec; Lavrov and Rubio unconfirmed. No new expulsions, closures or ordered departures involving Russia, NATO or China; the US repeats 'leave Iran immediately' (Gulf context).",
      sources: [
        'https://mezha.net/eng/news/mezha-a095511f905147d5d98a9506_first_stage_of',
        'https://www.aa.com.tr/en/eurasia/russia-ready-to-host-european-representatives-for-ukraine-talks-but-wants-to-hear-their-terms-lavrov/4142490',
        'https://mezha.net/eng/news/d6ea9f0c_peskov_says_european_proposals',
        'https://www.rts.ch/info/regions/autres-cantons/2026/article/osce-a-lugano-la-presence-de-marco-rubio-et-serguei-lavrov-pas-confirmee-29402932.html',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, holding. Lavrov (30 Nov): a formal NATO presence in Ukraine would sharply raise the risk of direct conflict, 'absolute madness' (no nuclear language). No new nuclear statements from Putin, Medvedev, Ryabkov or Zakharova on 29 Nov–1 Dec; Medvedev's 23 and 25 Nov statements remain the high-water mark. Kim's 25 Nov call for wider tactical-nuclear deployment. China criticises Japan's non-nuclear-policy revision; no Chinese threats. No ultimatums.",
      sources: [
        'https://turkiyetoday.com/world/russia-open-to-ukraine-peace-talks-with-europe-but-rules-out-ceasefire-lavrov-3233522',
        'https://www.foxnews.com/world/russia-warns-preventive-nuclear-attack-medvedev-claims-ukraine-nato-crossed-line',
        'https://www.japantimes.co.jp/news/2026/11/26/asia-pacific/north-korea-kim-tactical-nukes-us-japan/',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber, steady. Spain's election: pro-Russian hackers claim to have taken down Interior, Correos and electoral-board websites (single source; the board site reportedly went down briefly); no official confirmation of an impactful DDoS. Around 30 Nov: a deliberate attempt to break into UK DWP systems (no data compromised) and defacements of Czech, Andorran and Portuguese government sites; Switzerland's cyber centre reports its first AI-agent attacks, two succeeding against critical-infrastructure operators without major disruption (date unclear). No new drone closures, cable damage or grid incidents on 29 Nov–1 Dec.",
      sources: [
        'https://www.elconfidencialdigital.com/seguridad/dispositivo-extraordinario-ciberseguridad-mas-100000-agentes-blindar-29-n/202611291114141506787.html',
        'https://www.bankinfosecurity.com/cyberattacks-disrupt-european-government-services-a-33550',
        'https://threatbeat.com/cyber-briefing/cyber-briefing-november-30-2026/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (feed: VIX 22.0, lowest close since 13 Nov; gold, Brent and franc green). Mon 30 Nov: S&P 500 +0.65%, Nasdaq +1.45%, though November was their worst since 2008. Brent: the January contract expired at $95.66; the new February front month is ~$90.4 (the drop is the roll, not a price fall). Gold ~$3,630–3,670, weak on Fed-hike bets. EUR/CHF 0.9153 (SNB), franc firm on European sovereign-debt worries. TTF ~€85/MWh, up on Hormuz tension; the geopolitical component shows in energy, not safe havens. Bitcoin ~$60k, 'extreme fear'.",
      sources: [
        'https://www.fool.com/coverage/stock-market-today/2026/11/30/stock-market-today-nov-30-ai-stocks-rebound-but-s-and-p-500-and-nasdaq-post-worst-november-since-2008/',
        'https://www.kitco.com/news/article/2026-11-30/gold-silver-end-november-lower-despite-hormuz-tensions-technology-led-stock',
        'https://www.snb.ch/en/the-snb/mandates-goals/statistics/statistics-pub/current_interest_exchange_rates',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background). CENTCOM destroyed an IRGC sea drone trying to lay mines (29 Nov) and says main lanes are clear; UKMTO: two outbound tankers hit by projectiles off Oman, threat 'severe', 17 tankers hit since 1 Nov; IRGC mine claims unverified. Explosions at Chabahar and Jask on 30 Nov (cause unclear; claimed US strikes unconfirmed). Kharg convoy still not sailed. Trump told Axios Israel should not strike Iran before a new Israeli government forms, lowering near-term strike risk. Araghchi: Iran's two-day Hormuz proposal still on the table. Houthis threaten all Saudi Red Sea ports and claim an attack on Jeddah (unconfirmed) after coalition strikes on Ras Isa. NPT bill: no vote.",
      sources: [
        'https://www.centcom.mil/MEDIA/PUBLIC-RELEASES/Article/4660734/us-forces-destroy-irgc-sea-drone-to-disrupt-mine-laying-attempt-in-strait-of-ho/',
        'https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-reports-two-tankers-struck-transiting-through-strait-hormuz',
        'https://www.arabnews.pk/world/trump-says-israel-should-not-attack-iran-before-new-government-forms-axios-reports-3008510',
        'https://www.usnews.com/news/world/articles/2026-11-29/houthis-threaten-saudi-red-sea-ports-after-coalition-calls-for-ras-isa-evacuation',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, slightly worse. Fuel: Grand Est stations in difficulty rose again to 9% (30 Nov 09:00, official table), from 6% on 28 Nov; still well below the mid-November peak; fill up in Switzerland. Strikes: CGT cross-sector and public-sector strike today (1 Dec, little transport disruption expected); tugboat crews in all French ports start a rolling strike from Wed 2 Dec, which could delay fuel deliveries and port operations, possibly at Cherbourg. Ferries: Irish Ferries cancelled the 30 Nov Cherbourg–Dublin sailing; tonight's 1 Dec 19:30 Cherbourg sailing is listed as delayed up to 3 h (operator page via search; confirm live). Brittany Ferries Cherbourg–Rosslare running (Barfleur). Rhine at Kaub ~2.0 m. No A16/A36 closures; no current snow/ice bulletin found. No Donegal warning found.",
    sources: [
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://www.logistiqueformation.fr/greve-1er-decembre/',
      'https://www.cestlagreve.fr/greve/greve-generale-1-decembre-2026/',
      'https://www.irishferries.com/ie-en/sailing-updates/ireland-france/',
    ],
  },
};

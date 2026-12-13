// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-13: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-13',
  issuedAt: '2026-12-13T05:57:40Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), unchanged. Heavy Russian strikes continued (10-11 Dec: about 150 drones and 30 cruise missiles on 12 regions; two buses hit in Zaporizhzhia, at least 25 killed). Trump says Putin agreed holiday ceasefires for 31 Dec-2 Jan and 6-8 Jan (11 Dec call). Kaliningrad: no confirmed new deployments after Putin's 10 Dec order, but one OSINT analyst counted a record 6 Il-76 arrivals on 9 Dec (cargo unknown; Dec 1-9 total near last year's). Lithuania sees no Russian troop movements; transit order still a draft. No airspace incursions 11-13 Dec. US blockade of Iran continues; Houthi-Saudi strikes continue. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://www.themoscowtimes.com/2026/12/11/putin-agrees-to-holiday-ceasefire-in-ukraine-a812512',
        'https://www.nst.com.my/world/world/2026/12/1597289/russia-hits-ukraine-buses-killing-25-putin-agrees-holiday-truce',
        'https://united24media.com/world/russia-flies-record-six-il-76-transports-into-kaliningrad-as-kyiv-warns-of-40000-strong-army-25161',
        'https://militarnyi.com/en/news/lithuania-sees-no-threat-from-kaliningrad/',
        'https://www.cnbc.com/amp/2026/12/07/iran-trump-war-hormuz-oil.html',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Sarmat launch confirmed after the 8-10 Dec window; watch for a re-issued NOTAM. No strategic exercise or readiness change. Sputnik-S nuclear ASAT: German intelligence assessed a launch possible 'as early as December'; none seen. Netherlands and Denmark joined France's forward-deterrence scheme (policy, not alert). Japan announced a record five-year defence plan (12 Dec).",
      sources: [
        'https://militarnyi.com/en/news/russia-tests-sarmat-missile/',
        'https://www.tomshardware.com/tech-industry/space/russia-readying-nuclear-armed-satellite-that-could-destroy-every-low-earth-orbit-satellite-report-claims-kremlin-blasts-sputnik-s-claims-as-unfounded-allegations-and-propaganda',
        'https://www.france24.com/en/france/20261203-denmark-to-sign-nuclear-deterrence-scheme-with-france',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations, Doomsday aircraft activity or continuity moves in Russia, NATO states, Switzerland or Ireland.",
      sources: [
        'https://euinsider.eu/news/europe-civil-defense-bomb-shelters-rebuild-2026',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, firmly. Trump and Putin spoke for 45 minutes on 11 Dec: holiday ceasefires agreed (31 Dec-2 Jan, 6-8 Jan; 24-26 Dec under consideration) and a 3,404-prisoner swap set for 15-16 Dec in Belarus. Trump signed the stopgap on 12 Dec (to 19 Mar 2027). EU 22nd sanctions package goes to ministers 14 Dec. No expulsions or drawdowns. Watch: Rubio's possible US troop cuts in Europe (no announcement).",
      sources: [
        'https://www.axios.com/2026/12/11/trump-putin-ukraine-ceasefire-holidays',
        'https://www.washingtontimes.com/news/2026/dec/11/trump-says-putin-agrees-holiday-ceasefires-exchange-3404-prisoners/',
        'https://www.kyivpost.com/post/92757',
        'https://www.cnbc.com/2026/12/12/trump-signs-funding-bill-to-avoid-government-shutdown.html',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber (high), not red: no ultimatum with a deadline, no readiness announcement, no silence. Medvedev on 11 Dec, to visiting MEPs in Moscow, said a massive non-nuclear attack 'could be followed by a nuclear response' and told Burnham to study the doctrine (TASS and United Russia; no major Western outlet). Doctrine restatement, not tied to an event. No new Peskov, Lavrov or Duma statements. No personal Macron/Burnham denial; France says propaganda does not deserve a reply.",
      sources: [
        'https://tass.com/politics/2233945',
        'https://tafs.uz/en/2026/12/12/medvedev-says-russia-could-respond-with-nuclear-strike-to-a-massive-non-nuclear-attack',
        'https://english.nv.ua/nation/putin-comments-for-the-first-time-on-fake-macron-burnham-call-50666876.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Serbia, 12 Dec: explosions at the Prva Iskra explosives plant near Belgrade killed 11 and injured about 1,700; the defence minister says sabotage is 'not ruled out' (cause under investigation, plant director points to an accident). Estonia's interior minister on 12 Dec called Russia's sabotage campaign 'a war against Europe'. UKMTO: tanker hit by an unknown projectile off Khasab on 11 Dec, crew safe. Baltic GNSS jamming persists. Nothing new in CH, FR, DE, UK or IE.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/12/huge-blasts-at-serbian-explosives-factory-force-evacuation-of-residents',
        'https://www.npr.org/2026/12/12/g-s1-159042/a-huge-blast-at-a-serbian-explosives-factory-causes-fatalities-and-injures-hundreds',
        'https://united24media.com/world/russias-sabotage-campaign-is-becoming-more-dangerous-and-could-cost-lives-estonia-warns-25171',
        'https://english.alarabiya.net/News/gulf/2026/12/12/tanker-struck-by-unknown-projectile-near-strait-hormuz-ukmto-says',
      ],
    },
    markets: {
      status: 'green',
      note: "Green (weekend). Friday 11 Dec: Brent settled 84.77 (-6%, lowest since August, about -7.5% on the week) on Iran de-escalation hopes; TTF 74.7 EUR/MWh (two-month low); gold flat about 3,720; EUR/CHF 0.928 (SNB reference); VIX 23.25. Bitcoin about 47.6k in 'extreme fear'. Next week: ECB and BoE expected to hike on 17 Dec, BoJ on 18 Dec.",
      sources: [
        'https://energynow.com/2026/12/closing-the-week-oil-prices-plunge-on-iran-peace-hopes-wti-and-brent-lose-more-than-7-for-the-week/',
        'https://serbia-energy.eu/dutch-ttf-gas-falls-to-two-month-low-as-lng-arrivals-outpace-storage-draw/',
        'https://www.snb.ch/en/the-snb/mandates-goals/statistics/statistics-pub/current_interest_exchange_rates',
        'https://www.fxstreet.com/analysis/forecasting-the-upcoming-week-another-test-for-the-ecb-boe-and-boj-202612111643',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). The Kaliningrad dispute, possible US troop cuts in Europe, the Iran blockade (Iran closing schools and offices over energy shortages), North Korea's 9-10 Dec launches and the PLA's East China Sea patrols against Japan persist. G20 at Doral 14-15 Dec: Xi in person with a Trump dinner; Lavrov for Russia; Trump says Putin may join by video (unconfirmed).",
      sources: [
        'https://www.aljazeera.com/news/liveblog/2026/12/13/iran-war-live-tehran-says-air-defences-rebuilt-israel-kills-9-in-gaza',
        'https://www.france24.com/en/live-news/20261211-weakened-trump-seeks-to-bedazzle-g20-at-his-golf-club',
        'https://www.scmp.com/news/china/military/article/3376620/pla-mounts-east-china-sea-air-patrols-response-japanese-provocations',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber, easing; decision point 14-15 Dec. Tug strike resumes from 15 Dec if Monday's Brussels meeting fails (Cherbourg was hit in the earlier strike; ro-pax ferries may not need tugs, unconfirmed). Grand Est fuel stable at 8%. Yellow snow/ice warning for Doubs, Jura, Haute-Saone and Belfort until about 09:00 today, milder after. Brittany Ferries Cherbourg-Rosslare running. ADP strike 17-20 Dec. easyJet Portugal strike of 19-23 Dec was cancelled; a new one is reported for 30 Dec-3 Jan (single source). Donegal: no warnings, wet and breezy.",
    sources: [
      'https://www.meretmarine.com/fr/marine-marchande/remorquage-portuaire-les-marins-suspendent-leur-greve-le-preavis-reste-sur-la-table',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
      'https://cnews.fr/france/2026-12-12/neige-verglas-voici-les-11-departements-placés-en-vigilance-jaune-ce-dimanche',
      'https://www.theportugalnews.com/news/2026-11-20/easyjet-cabin-crew-cancel-december-strike-in-portugal/1119484',
      'https://www.met.ie/warnings/today',
    ],
  },
};

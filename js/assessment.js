// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-16: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-16',
  issuedAt: '2026-12-16T05:57:39Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (mid-band), nudged up within the band. Russian ballistic missiles hit Kyiv on the evening of 15 Dec during the prisoner exchange (at least 7 killed, heating knocked out); 131 drones overnight before. Iran's security chiefs say orders have gone out to break the US blockade, including striking US warships that come within a set distance; no clash found yet. Two tankers hit near Hormuz on 14 Dec (one sailor killed). Kaliningrad: Lithuania (15 Dec) acknowledges some increase but calls the 40,000 figure far too high and sees no threat. Romania scrambled jets for two balloon-like objects on 15 Dec. No direct NATO-Russia combat, no Article 4/5.",
      sources: [
        'https://kyivindependent.com/russian-ballistic-missiles-slam-kyiv-in-massive-attack-as-prisoner-exchange-underway/',
        'https://www.kyivpost.com/post/93060',
        'https://www.aljazeera.com/news/liveblog/2026/12/16/iran-war-live-tehran-moves-to-break-the-blockade-as-orders-go-out',
        'https://thedefensepost.com/2026/12/15/iran-strike-us-warships/',
        'https://thedefensepost.com/2026/12/15/lithuania-russian-force-kaliningrad/',
        'https://gulfnews.com/world/mena/middle-east-war-iran-moves-to-challenge-us-blockade-as-tankers-hit-in-hormuz-1.500785421',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. Sarmat combat duty rests on Putin's 13 Dec statement; IISS satellite imagery in November suggested it was entering service at Uzhur, so this is a capability milestone, not an alert change. No NOTAMs, nuclear exercises, SSBN surge or unusual bomber activity found for 14-16 Dec. Franco-British nuclear cooperation is analysis only; their last exercise was in October.",
      sources: [
        'https://www.bloomberg.com/news/articles/2026-12-13/russia-now-has-sarmat-missile-system-on-combat-duty-putin-says',
        'https://militarnyi.com/en/news/putin-says-rs-28-sarmat-entered-combat-duty/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter openings, leadership relocations or continuity moves in Russia, NATO states, Switzerland or Ireland. E-4B activity routine.",
      sources: [
        'https://euinsider.eu/news/europe-civil-defense-bomb-shelters-rebuild-2026',
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Prisoner exchange stage 1 on 15 Dec returned about 500 per side via Belarus, with the rest due today (1,702 per side in all; Witkoff and Kushner attending). Three holiday truces announced. EU 22nd sanctions package politically endorsed on 14 Dec; formal entry into force not yet confirmed. No expulsions, drawdowns or broken-off talks. Unverified: a France24 headline that Trump urged Zelensky to step down.",
      sources: [
        'https://www.upi.com/Top_News/World-News/2026/12/15/ukraine-prisoner-swap-russia/3851797360053/',
        'https://kyivindependent.com/exclusive-trumps-envoys-expected-to-attend-major-ukraine-russia-pow-exchange-on-dec-16/',
        'https://www.themoscowtimes.com/2026/12/14/russia-expands-holiday-ceasefire-in-ukraine-to-cover-dec-25-christmas-a812521',
        'https://www.kyivpost.com/post/92928',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, easing toward the lower part of the band: no ultimatum, readiness announcement or silence, and nothing new tying nuclear use to an event. Putin's G20 video line 'there can be no winners in a nuclear war' is standard. Lavrov's contacts with Vance, Rubio and Witkoff at the G20 were cordial. Medvedev silent since 11 Dec. Amber holds on the 10-13 Dec statements; if quiet continues, lower-amber or green is possible.",
      sources: [
        'https://www.newsbeep.com/848315/',
        'https://tass.com/politics/2235065',
        'https://www.yahoo.com/news/world/articles/putin-uses-end-press-conference-130517729.html',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. Two items now confirmed: suspected rail sabotage on the new Coevorden-Bad Bentheim line (three equipment cabinets opened and radio parts removed, 11-13 Dec; German police investigating, needs railway expertise and a key) and an AI-assisted cyberattack on Bedag, Canton Bern's IT provider (11 Dec; six cantons took the shared fishing and hunting app offline on 15 Dec; no ransom, no confirmed data access). Serbia's Prva Iskra blast cause still unknown. Tankers hit near Hormuz on 14 Dec.",
      sources: [
        'https://nltimes.nl/2026/12/13/unknown-perpetrators-suspected-sabotage-newly-opened-netherlands-germany-railway',
        'https://nos.nl/artikel/2643607',
        'https://www.inside-it.ch/kantone-nehmen-nach-cyberangriff-fischerei-und-jagdverwaltung-vom-netz-20261215',
        'https://www.bernerzeitung.ch/bedag-bern-ai-unterstuetzter-cyberangriff-auf-kantonssysteme-551964858384',
        'https://en.wikipedia.org/wiki/2026_Bari%C4%8D_explosions',
      ],
    },
    markets: {
      status: 'green',
      note: "Green by judgement; the feed shows amber on VIX (about 25.4). The 15 Dec selloff (S&P -1.3%, Dow -786 points, erasing its 2026 gains) followed a hot core PPI print, January Fed-hike fears and chip weakness, not geopolitics. Brent settled 83.17 (-1.9%, lowest since August) on glut expectations even after Iran's warship order; the feed's -9% combines several days. Gold flat about 3,700-3,725; EUR/CHF 0.932-0.934 with no franc bid. US futures up this morning.",
      sources: [
        'https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/',
        'https://investinglive.com/commodities/oil-hits-four-month-low-even-as-iran-orders-forces-to-target-us-warships',
        'https://www.fxstreet.com/news/swiss-franc-safe-haven-lags-peers-as-snb-stays-cautious-rabobank-202612071217',
        'https://abc.net.au/news/2026-12-16/asx-markets-business-live/107504176',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). US-Iran confrontation is the active driver: Iran ordered forces to break the blockade, Trump said the US may 'finish it all up' (13 Dec), Araghchi offers to reopen Hormuz if the US honours the Islamabad memorandum. G20 closed 15 Dec with a 'Doral Declaration' that omits Ukraine; Europeans objected. No US-China trade truce extension at the Xi-Trump dinner (expires 10 Jan). Taiz fighting in Yemen intensifying.",
      sources: [
        'https://en.h.ua/2026/12/15/g20-miami-declaration-omits-ukraine-war',
        'https://usnewsamerica.com/trump-dines-privately-with-xi-in-doral-as-g20-closes-with-no-tariff-truce-extension-or-ai-agreement-announced/',
        'https://www.cnbc.com/amp/2026/12/14/trump-iran-war-hormuz-oil-.html',
        'https://www.aljazeera.com/news/2026/12/14/yemen-coalition-launches-dozens-of-attacks-on-houthis-along-taiz-front',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green (down from amber). Per framework 3.9, amber needs price spikes or sold-out seats and red needs suspended routes; none apply. The French tug strike did not resume on 15 Dec (Le Marin: tugs working normally), though the open-ended notice stays and could be used at short notice. Brittany Ferries Cherbourg-Rosslare running, no December cancellations. Swiss and Dublin airports normal. Watch: ADP Roissy/Orly staff strike 17-20 Dec (not on the route); Grand Est fuel (last seen 7-8%); no weather warnings found for the route or Donegal.",
    sources: [
      'https://lemarin.ouest-france.fr/shipping/la-greve-dans-le-remorquage-portuaire-reste-suspendue-pour-linstant-444abd2c-f7e2-11f1-a42a-9e0dd52ecb90',
      'https://ferrygogo.co.uk/brittany-ferries-route-closures-2026-alternatives/',
      'https://www.itransports.fr/greve-noel-pilotes-air-france-preavis-aeroports-de-paris/',
      'https://www.prix-carburants.gouv.fr/disponibilites-carburants',
    ],
  },
};

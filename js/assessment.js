// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2027-01-02: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2027-01-02',
  issuedAt: '2027-01-02T05:57:19Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status; war with Iran has resumed. US-Iran: the US (with Israel, per several outlets) launched large-scale strikes across Iran on 1 Jan (Tehran, Mashhad, nuclear and missile sites), ending the pause in force since the April ceasefire. Trump says operations will last 'a long time' and threatens to 'obliterate' Iran's energy infrastructure if Tehran hits regional energy sites; leadership targets reported (unconfirmed). Iran fired missiles at Israel, and on 2 Jan the IRGC claimed strikes on US sites at Al-Kharj (Saudi Arabia), Liwa (UAE), Al Udeid (Qatar) and Ali Al Salem (Kuwait); Saudi Arabia intercepted 5 missiles, Jordan 7. Reports that Hormuz is effectively shut and a Saudi refinery hit are unverified. Iran is not a nuclear power, so this is not combat between nuclear powers and cannot by itself make this category red; it is the largest conventional escalation in the dashboard's window. Ukraine: the New Year truce ended 23:01 Kyiv time 1 Jan with missile alerts within minutes; 6 civilians killed during the truce; Kyiv counts 5,726 Russian violations, Moscow 4,007-5,924 Ukrainian ones; no major long-range strikes during it. No confirmed mass Russian strike yet after it ended. Cuba: no new US strikes; US intelligence told Congress Cuba is urgently developing drones but shows no sign of an imminent attack; Democrats plan a war-powers vote. NATO edge: Poland sent Russia a protest note with photos of the 26 Dec drone (about 20 km inside Polish airspace); Putin denies it; no new incursions found.",
      sources: [
        'https://www.cnn.com/2027/01/01/world/live-news/us-iran-strikes',
        'https://www.axios.com/2027/01/01/trump-iran-war-new-strikes',
        'https://kyivindependent.com/trump-announces-new-us-strikes-on-iran-threatens-to-destroy-energy-infrastructure/',
        'https://airandspaceforces.com/us-israel-attack-iran-large-scale-airstrikes-renewing-conflict',
        'https://www.iranintl.com/en/liveblog/202701023937',
        'https://www.aljazeera.com/news/2027/1/1/missile-alerts-issued-across-ukraine-after-new-year-ceasefire-ends',
        'https://www.pravda.com.ua/eng/news/2027/01/01/8070371/',
        'https://www.npr.org/sections/the-picture-show/2027/01/01/nx-s1-6098709/cuba-drones-strikes-havana',
      ],
    },
    posture: {
      status: 'amber',
      note: "Amber, unchanged. North Korea: two new strategic missile units put mobile ICBMs on combat duty from January (announced 29-30 Dec; Kim called the US a 'rogue state' over Cuba); activation not yet confirmed. Russia: no nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 31 Dec-2 Jan. No US, UK or French nuclear posture change or DEFCON reports found despite the Iran strikes. North Korea's SPA session closed on 29 Dec.",
      sources: [
        'https://thedefensepost.com/2026/12/30/north-korea-icbm-units-combat/',
        'https://washingtontimes.com/news/2026/dec/29/north-korean-leader-vows-expand-nuclear-arsenal-condemns-us-cuba',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 31 Dec-2 Jan in Russia, the US, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Iran: five foreign ministers (Pakistan, Turkey, Egypt, Saudi Arabia, Qatar) plan a Tehran meeting about 3 Jan to revive US-Iran talks; there were no formal US-Iran talks to break off. Ukraine: Moscow rejected Kyiv's call to extend the New Year truce; Putin said it was 'broadly observed'; Orthodox Christmas truce 6-8 Jan still scheduled; a further 500-person swap agreed for early January. Cuba: US diplomats' evacuation expected to take 3-4 days, no exit deadline set; Cuba hints at 'structured dialogue'. Poland protested to Russia over the drone (a note, not an expulsion). No expulsions, drawdowns or closures found between nuclear powers.",
      sources: [
        'https://www.jns.org/news/world/five-foreign-ministers-plan-tehran-visit-to-revive-us-iran-talks',
        'https://www.odt.co.nz/news/world/putin-says-russia-ukraine-ceasefire-being-broadly-observed-ku4cqoxc',
        'https://www.infobae.com/cuba/2026/12/30/salida-de-diplomaticos-de-estados-unidos-de-cuba-podria-tomar-entre-tres-y-cuatro-dias/',
        'https://spectrumlocalnews.com/us/snplus/international/2027/01/01/cuba-signals-potential-for-dialogue-after-u-s--strikes',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Medvedev's 'let only ashes remain' post (now dated about 30 Dec) named Macron, Merz and Andy Burnham and called for the 'extra-judicial killing' of Zelensky; no explicit nuclear reference found. No Russian nuclear statement from Peskov, Lavrov, Zakharova, Ryabkov or Shoigu found for 31 Dec-2 Jan; no ultimatum or readiness announcement. Trump: Iran 'will never have a nuclear weapon'; 'diplomacy was given a chance, MANY TIMES over'. Lower to green after a week without Russian nuclear or nuclear-adjacent threats (earliest about 6-7 Jan).",
      sources: [
        'https://londonlovesbusiness.com/let-only-ashes-remain-putin-ally-renews-chilling-threat-against-burnham-and-european-leaders/',
        'https://jpost.com/middle-east/iran-news/article-919604',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No new hybrid attack in Europe found for 31 Dec-2 Jan. Europe fears Iranian cyberattacks on energy networks this winter; Golden Owl rates Jan-Feb 2027 as peak risk (forecast, not incident), and the resumed US-Iran war raises it. Western intelligence expects Russian sabotage to rise in 2027. Storm Eric outages are weather, not sabotage. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz: JMIC threat 'severe'; closure reports unverified.",
      sources: [
        'https://www.thenationalnews.com/news/europe/2027/01/01/europe-faces-cold-winter-of-iranian-cyber-attacks/',
        'https://en.h.ua/index.php/2026/12/23/russian-sabotage-cyberattack-threat-europe-2027',
      ],
    },
    markets: {
      status: 'green',
      note: "Green for now; markets closed since 31 Dec. 31 Dec: Brent jumped about 6-7% to about 89-90 on reports Trump was weighing Iran strikes (feed 90.33); WTI 80.87; S&P 500 7,265 (-0.9%); VIX about 17.7; gold about 3,590-3,600; EUR/CHF about 0.921. The 1-2 Jan strikes on Iran, Iranian fire at Gulf bases and possible Hormuz closure have not yet been priced: expect oil, gold and VIX up and a stronger franc when markets reopen Monday 4 Jan. Re-check then for a spike.",
      sources: [
        'https://www.aljazeera.com/economy/2026/12/31/oil-prices-spike-after-reports-trump-considering-new-strikes-on-iran',
        'https://mansfield.energy/2026/12/31/oil-prices-jump-6-on-the-final-day-of-2026/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising sharply. The US-Iran war has resumed at large scale, with Iran striking US bases across the Gulf states and threats against energy infrastructure; this pulls the US deeper into the Middle East while it is also in a military standoff with Cuba. Russia-Ukraine: truces are brief pauses, Moscow rejects extension. North Korea activating mobile ICBM units. Medvedev threatening European leaders. No arms-control talks.",
      sources: [
        'https://www.abc.net.au/news/2027-01-02/explosions-heard-iran-tehran-mashhad-donald-trump-us/107551110',
        'https://aljazeera.com/news/2026/12/28/five-key-takeaways-from-donald-trumps-speech-about-the-us-strikes-in-cuba',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber for weather, unchanged. Storm Eric hit harder than first reported: about 550,000 Enedis customers without power in France (Brittany and Bourgogne-Franche-Comte worst); SNCF reports significant rail damage (fallen catenary poles) with disruption to at least 2 Jan in Normandy and Brittany; Meteo-France had 2 departments red and 11 orange for 2 Jan; no confirmation yet that power or rail are restored. Switzerland: gusts of 150 km/h on the Chasseral near Valbirse on 1 Jan, SBB cancellations in western Switzerland, Swiss cancelled 10 Zurich flights, Geneva normal; 20-30 cm of snow above 1,000 m. Ireland: Met Eireann nationwide ice-and-frost advisory until 06:00 Mon 4 Jan, no county warnings. Ferry status for Dublin/Rosslare-Cherbourg on 1-3 Jan not found (check operators). No Dublin Airport disruption found. Belgian air traffic control strike notice to 9 Jan, no action. Air route open, so not red. The Gulf war does not touch the Switzerland-Ireland routes. Expect green from about 3-4 Jan as the storm clears.",
    sources: [
      'https://www.france24.com/en/france/20270101-france-hit-with-travel-disruptions-as-storm-eric-brings-blast-of-wind-rain-and-snow',
      'https://business-news-today.com/storm-eric-leaves-550000-french-electricity-customers-without-power-as-enedis-launches-emergency-response/',
      'https://www.letemps.ch/en/world/france/winds-of-150-km-h-on-the-chasseral-storm-eric-sweeps-across-switzerland-after-battering-france',
      'https://www.nacionale.com/en/articles/is-there-a-weather-warning-ireland-this-weekend-met-eireann-ice-frost-advisory',
    ],
  },
};

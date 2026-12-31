// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-31: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-31',
  issuedAt: '2026-12-31T05:57:20Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. Ukraine: the large Russian strike Zelensky warned of came on 30 Dec, hours before the New Year truce: about 55 missiles (15 ballistic, about 40 cruise) and about 350 drones; 310 drones and 38 cruise missiles but only 2 ballistic missiles downed; about 420,000 families lost power, at least one killed in Kyiv, 223 miners trapped in Kryvyi Rih. Truce in force 22:01 CET 30 Dec to 22:01 CET 1 Jan; no reporting yet on whether it holds. Cuba: no further US strikes or Cuban retaliation since 28 Dec; Diaz-Canel called the attack 'limited' (one injured) and put the armed forces on full combat readiness; Trump warns of a 'much more powerful' attack if Cuba responds but says more strikes are 'not what we're looking for'. A Russian naval group reportedly reached Cuba about 25 Dec (before the strike); no new Russian or Chinese military moves found. Cuba is not a nuclear power, so this is not combat between nuclear powers. NATO edge: no new incursions found 29-31 Dec; Poland has not announced its response to the 26 Dec drone. Gulf: two tankers struck off Oman on 28 Dec (one crew member injured); a ship strike off Saudi Arabia reported 30 Dec. No PLA exercise around Taiwan; no North Korean launch since 16 Dec. Correction: the 'may go all the way' quote cited yesterday could not be verified.",
      sources: [
        'https://www.france24.com/en/europe/20261230-russian-missile-attack-hits-kyiv-hours-before-new-year-ceasefire',
        'https://www.abc.net.au/news/2026-12-30/russia-strikes-ukraine-ahead-of-new-year-truce/107546466',
        'https://www.dawn.com/news/2054345/trump-warns-cuba-of-crippling-attack-if-it-responds-to-us-strikes-on-havana',
        'https://www.staradvertiser.com/2026/12/28/breaking-news/world-leaders-condemn-u-s-strikes-on-cuba-warn-of-escalation/',
        'https://gulfnews.com/world/mena/two-tankers-struck-off-oman-in-single-day-as-hormuz-tensions-escalate-1.500798892',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 29-31 Dec; no US/UK/French posture change or DEFCON reports. Ushakov said Russia would decide its response to the Cuba strike after its services assess it; nothing announced. North Korea's SPA not yet convened.",
      sources: [
        'https://themoscowtimes.com/2026/12/28/kremlin-calls-us-strike-on-cuba-unprovoked-act-of-aggression-says-may-hurt-ties-a812626',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 29-31 Dec in Russia, the US, NATO states, Switzerland or Ireland. Cuba-only: near-daily air-raid sirens and drills; the US Embassy in Havana told Americans to shelter in place.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, watch. Cuba cut its remaining diplomatic ties with the US and ordered US diplomats out (about 28 Dec); the US Embassy suspended routine consular services. This is an expulsion, but between the US and a non-nuclear state, so judged below the framework's amber bar, which concerns relations between nuclear powers and their alliances. UN Security Council emergency session on 29 Dec (requested by Russia and China) ended after about 3.5 hours with no vote; Guterres called the strikes a breach of international law; Russia, China, France and the UK criticised them; Cuba seeks a General Assembly session. Kremlin: the strike 'could, to some extent' affect US-Russia ties; no suspension of contacts found. Trump claims 'extremely good talks' with Havana figures; Cuba denies any negotiation. Latin America split (Brazil, Mexico, Uruguay against; Argentina, Colombia for). Ukraine: a 350-for-350 prisoner swap began 30 Dec (of about 1,400 planned); Orthodox Christmas truce still planned (5-7 or 6-8 Jan). Poland may expel a Russian diplomat but is 'waiting for now'. No Russia-NATO expulsions found.",
      sources: [
        'https://news.un.org/en/story/2026/12/1169085',
        'https://www.cbc.ca/news/world/livestory/trump-us-cuba-strike-international-response-9.7476232',
        'https://www.nbcmiami.com/news/local/cuba/cuba-orders-u-s-diplomats-to-leave-as-it-severs-remaining-ties/3904795/',
        'https://qz.com/russia-ukraine-deadly-strikes-prisoner-swap-new-year-ceasefire-123026',
        'https://news.liga.net/en/politics/news/poland-may-expel-a-russian-diplomat-but-is-waiting-for-now-sikorski',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Ryabkov's 29 Dec interview (arms control must count UK and French arsenals; a reported warning that a European challenge could force Russia to consider nuclear use, single source via Il Sole) remains the latest Russian nuclear reference. Medvedev predicted only 'symbolic' US strikes on Cuba, no nuclear threat. US: Hegseth says Trump 'will finish what we start'. No ultimatum with a deadline or readiness announcement. Putin's New Year address and Kim's New Year statement not yet seen. Lower to green after a week without Russian nuclear references (earliest about 5 Jan).",
      sources: [
        'https://tass.com/politics/2242745',
        'https://tass.com/politics/2242177/amp',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No confirmed new hybrid attack in Europe found for 29-31 Dec; TenneT Germany's CEO says the grid faces daily cyber and physical incidents. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz traffic about 80% below pre-war; further tanker attacks off Oman and Saudi Arabia.",
      sources: [
        'https://oilprice.com/Latest-Energy-News/World-News/Germany-Faces-Daily-Attacks-on-Its-Grids.html',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Rate-driven, not fear-driven, moves: S&P 500 7,393 (-0.3%, 29 Dec) then 7,331 (-0.8%, 30 Dec), a third straight loss; Fed minutes say 'almost all' expect further hikes; US 10-year yield about 5.06-5.09%. VIX about 16.8-17.1 (feed's +13.5% overstated; about +8%). Gold about 3,535 (-1 to -1.4%) on yields and a strong dollar. Brent February contract settled 87.03 (-2.6%) on a large US stock build; the feed's -5.9% is wrong. EUR/CHF about 0.921-0.924. No safe-haven rush.",
      sources: [
        'https://financeintime.com/news/2026/12/30/wall-street-was-already-falling-for-a-third-day-when-the-fed-minutes-arrived',
        'https://www.post-gazette.com/business/economy/stock-markets-today-december-29-2026-V27NEM334B3E5T2WCBUPFT24R4/',
        'https://www.riotimesonline.com/global-economy-briefing-december-30-2026/',
        'https://thecircuitry.to/article/brent-settles-at-8703-and-wti-at-7636-as-a-us-stock-build-hits-oil-myanhmu1',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. US-Cuba rupture: ties cut, more US strikes threatened if Cuba retaliates, Russia and China rally diplomatically with a Russian naval group already in Cuba; the Western hemisphere is now a US-Russia friction point. Ukraine war at full intensity between truces. US-Iran blockade and Gulf attacks continue. Russia ties future arms control to UK and French arsenals. North Korea: nuclear expansion plans for 2027. No PLA drills around Taiwan this year-end so far.",
      sources: [
        'https://aljazeera.com/news/2026/12/28/world-reacts-to-us-military-attack-on-cuba',
        'https://scmp.com/news/china/diplomacy/article/3379571/chinas-military-condemns-naked-imperial-ambitions-after-us-strikes-cuba',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green, weather watch. No routes suspended, no sell-outs or price spikes found. Storm Eric (named by Meteo-France) tracks close to southern Ireland on New Year's Eve night: Met Eireann expects sleet, wet snow and ice early on 1 Jan, no substantial accumulation, no warning issued as of 30 Dec. UK Met Office yellow snow warnings (England, Wales) and wind warnings (south-west England) for 1 Jan; Jersey orange wind warning, possible Channel ferry and flight disruption. France: gales in the west and north 31 Dec, possible storm with low snow 1 Jan (no official vigilance confirmed). Switzerland: cold front on New Year's Eve, snow line below 1,000 m. Belgian air traffic control strike notice to 9 Jan, no strike days set. No Irish Sea or Celtic Sea ferry cancellations or Dublin Airport disruption found.",
    sources: [
      'https://irishtimes.com/ireland/2026/12/30/snowfall-on-irish-peaks-ahead-of-risk-of-rain-and-snow-from-storm-eric-on-new-years-eve',
      'https://www.irishnews.com/news/uk/snow-and-strong-winds-forecast-for-new-years-day-YJBFGNMDQRNMJE36YR6DMMNJQE/',
      'https://www.blick.ch/wetter/silvester-wetter-schneefallgrenze-sinkt-unter-1000-meter/f34939p',
    ],
  },
};

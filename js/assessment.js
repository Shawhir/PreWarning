// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2027-01-01: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2027-01-01',
  issuedAt: '2027-01-01T05:57:03Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status. Ukraine: the US-brokered New Year truce (22:01 CET 30 Dec to 22:01 CET 1 Jan) is mostly holding at lower intensity; Kyiv claims about 4,000 Russian violations (3 civilians killed, 11 wounded), Moscow claims 420 Ukrainian ones; Russia's MoD pledged to keep it. No Ukrainian strikes on Russia found. Cuba: no further US strikes or Cuban retaliation; anti-aircraft guns deployed in Havana and armour seen at Revolution Square (1 Jan); Copa moved Cuba flights to daylight only. NATO edge: no new incursions found; Poland's response to the 26 Dec drone not yet published. Gulf: Iran hit the tanker Ay-21 on the Oman side of Hormuz (30 Dec); December was the worst month yet for shipping; ISW counts eight tanker attacks in Iraqi waters since 15 Dec, assessed as Iranian or Iran-backed; Trump says 'nothing imminent' but 'Iran is misbehaving', while oil jumped on 31 Dec on reports of possible new US strikes on Iran. No PLA exercise around Taiwan found.",
      sources: [
        'https://www.japantimes.co.jp/news/2027/01/01/world/russia-ukraine-new-year-truce/',
        'https://www.abc.net.au/news/2027-01-01/russia-ukraine-truce-accusations-pows-new-year/107549294',
        'https://www.france24.com/en/americas/20261231-cuba-calls-for-respectful-dialogue-with-us-deploys-anti-aircraft-guns-in-havana',
        'https://www.upstreamonline.com/energy-security/iran-hits-oil-tanker-as-december-attack-toll-grows/2-1-2094119',
        'https://www.criticalthreats.org/analysis/iran-update-december-29-2026',
      ],
    },
    posture: {
      status: 'amber',
      note: "Amber (raised from green). North Korea: Kim Jong Un said (reported 30 Dec) that two new strategic missile units will put mobile ICBMs on combat duty from January 2027, with mobile and silo-based ICBMs deployed 'in three directions'; he also condemned the US strikes on Cuba. Reported independently by The Defense Post and Kyunghyang. This is a formal readiness increase by a nuclear power (an action, counted here rather than under rhetoric), and it lifts posture out of the 'near amber' band it has sat in for weeks. Russia: no nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found 30 Dec-1 Jan; no US/UK/French posture change or DEFCON reports. North Korea's SPA not yet announced.",
      sources: [
        'https://thedefensepost.com/2026/12/30/north-korea-icbm-units-combat/',
        'https://www.khan.co.kr/en/article/202612302041017',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 30 Dec-1 Jan in Russia, the US, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Cuba: Diaz-Canel called for dialogue 'without preconditions, on an equal footing' (31 Dec) while vowing not to 'kneel'; no exit deadline set for US diplomats, no ordered departure announced, US aircraft on standby; Trump promised a 'free Cuba' at a meeting with Latin American allies (30 Dec). Russia seeks a UN General Assembly emergency session; no suspension of US-Russia contacts. Ukraine: 350-for-350 swap (30 Dec) and about 700 more with the truce (over 3,400 returned in the series); a 500-per-side swap discussed for about 7 Jan; Orthodox Christmas truce 6-8 Jan reported set, plus a 24-25 Jan truce; Ushakov floats Abu Dhabi talks in January (unconfirmed by US or Kyiv). Iran has not answered the US offer of direct talks. No expulsions, drawdowns or closures found between nuclear powers.",
      sources: [
        'https://www.bangkokpost.com/world/3379632/what-happens-to-us-diplomats-in-havana-after-cuba-cut-ties',
        'https://www.witn.com/2027/01/01/cuba-signals-potential-dialogue-after-us-strikes-havana-sees-increased-military-presence/',
        'https://www.cbc.ca/news/world/russia-ukraine-war-new-year-ceasefire-prisoner-swap-9.7477906',
        'https://www.npr.org/2026/12/30/nx-s1-6096041/trump-cuba-meeting-latin-american-allies',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Putin's New Year address (31 Dec): troops are 'heroes', 'together we will prevail'; no nuclear, NATO, Cuba or US content reported. Medvedev (about 1 Jan) threatened Western leaders: 'let only ashes remain', 'trembling with fear in 2027' (no explicit nuclear reference, but nuclear-adjacent; restarts the quiet clock). IRGC: 'this time we will end the game' (31 Dec). Kim's New Year speech: no nuclear lines reported (his ICBM deployment is counted under posture). Xi: softer on Taiwan, dropping last year's 'unstoppable'. No ultimatum with a deadline. Lower to green after a week without Russian nuclear or nuclear-adjacent threats (earliest about 8 Jan).",
      sources: [
        'http://en.kremlin.ru/events/president/news/81786',
        'https://britbrief.co.uk/politics/diplomacy/medvedev-threatens-european-leaders-in-2027.html',
        'https://www.presstv.co.uk/Detail/2026/12/31/784559/this-time-we-will-end-the-game-irgc-warns-us',
        'https://www.pbs.org/newshour/world/xi-calls-on-more-people-in-taiwan-to-join-reunification-cause-in-new-year-message',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No new hybrid attack in Europe found over New Year (30 Dec-1 Jan). Storm Eric power cuts (about 300,000 homes in Brittany and Normandy) are weather, not sabotage. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Gulf: JMIC threat 'severe'; 11 UKMTO tanker reports in December.",
      sources: [
        'https://www.anews.com.tr/world/2026/12/30/tanker-struck-by-unknown-projectile-in-strait-of-hormuz-ukmto',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 31 Dec (year-end): S&P 500 7,265 (-0.9%, fourth straight loss; +6-7% for 2026); Dow 49,518; US 10-year yield touched 5.17%. Oil jumped on reports of possible new US strikes on Iran: WTI 80.87 (+5.9%); Brent March about 90 (feed 90.26; unverified). VIX about 17.7-17.9 (+5-7%; the feed's +19.4% is wrong). Gold 3,588 (+1.5%), down about 17% for 2026. EUR/CHF about 0.921. Rate and oil driven; no broad safe-haven flight. US markets closed 1 Jan.",
      sources: [
        'https://www.archyde.com/stocks-fall-0-9-final-trading-500-ends-2026/',
        'https://www.tipranks.com/news/u-s-stocks-close-lower-as-oil-surges-and-treasury-yields-hit-a-25-year-milestone',
        'https://www.world-today-news.com/stocks-fall-final-2026-iran-risk-lifts-yield-hits/',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). North Korea moves mobile ICBMs onto combat duty from January and links it to the US strikes on Cuba. US-Cuba standoff continues, with Cuba now offering dialogue. US-Iran: IRGC threatens to 'end the game'; oil prices point to market fear of new US strikes. Russia-Ukraine war paused only by short truces; Kremlin floats January talks. Trump's remarks on Taiwan unsettle Taipei; Xi's New Year tone softer. No arms-control talks (Ryabkov: 'nowhere near' New START talks).",
      sources: [
        'https://uk.news.yahoo.com/trumps-taiwan-comments-become-backdrop-053519179.html',
        'https://tass.com/politics/2241355',
      ],
    },
  },
  logistics: {
    status: 'amber',
    note: "Amber (raised from green) for weather, not war. Storm Eric (1 Jan): Irish Ferries cancelled four Dublin-Cherbourg sailings on 30-31 Dec and moved passengers to 1-2 Jan; gusts of 100-130 km/h between Brittany and the Cotentin; all trains in Normandy cancelled on 1 Jan; about 300,000 homes without power in Brittany and Normandy. So the road-and-ferry route via Cherbourg is impaired today. The air route is open: no disruption found at Zurich, Geneva, Basel or Dublin. Ireland: Met Eireann yellow snow-ice warning for Limerick, Tipperary, Cork and Waterford 03:00-08:00 1 Jan and a further yellow snow-ice warning 19:00 1 Jan to 19:00 2 Jan; frost, ice and freezing fog on 2 Jan; milder from 3 Jan. UK: snow warnings for southern England and Wales on 1 Jan, 80 mph gusts; Channel Islands red wind warning. Switzerland: no MeteoSwiss warning found. Belgian air traffic control strike notice runs to 9 Jan, no action found. Not red: routes are disrupted by weather for a day or two, not suspended, and one route stays open. Expect green again from about 3 Jan.",
    sources: [
      'https://deeparrival.com/news/storm-eric-new-years-day-january-1-2027-brittany-england-travel/',
      'https://meteofrance.com/actualites/meteo-du-nouvel-an-la-tempete-eric-traverse-le-pays',
      'https://www.tendanceouest.com/actualite-445369-tempete-eric-tous-les-trains-supprimes-en-normandie-vendredi-1er-janvier-pour-garantir-la-securite-des-voyageurs-et-du-personnel',
      'https://extra.ie/2026/12/31/news/snow-weather-warning-new-years',
      'https://www.express-gazette.com/climate-environment/storm-eric-brings-snow-and-80mph-gusts-to-parts-of-the-uk-on-new-year-s-day-346229',
    ],
  },
};

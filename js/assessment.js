// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-29: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-29',
  issuedAt: '2026-12-29T05:57:46Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status; Finland track easing. Investigators confirmed the 23 Dec object was a Russian Kh-101; on 28 Dec Putin phoned Stubb, admitted it was Russian, blamed a technical fault and called it unintentional (Stubb says he apologised). Putin also confirmed the An-124 incursion over the Gulf of Finland (evening of 25 Dec, about 2-3 minutes). NATO will send an AWACS north in January and Finland joins NATO peacetime air and missile defence surveillance. No Article 4 request; no new incursion since. Moldova: suspected Russian Geran drone exploded near Mihaileni about 250 m from a home (27 Dec); Poland says a drone crash in the southeast was likely Russian, diverted by Ukrainian forces. Ukraine: Russian strikes killed 10-13 across four regions (27 Dec); Ukraine hit a Bryansk plant with its own ballistic missiles. Gulf: two tankers hit by unknown projectiles near Khasab, Oman (27 and 28 Dec, UKMTO); JMIC keeps the Hormuz threat 'severe'. Iraq: Kataib Hezbollah's three-day ultimatum to the PM over the US embassy lapses about 29 Dec. No confirmed US-Iran exchange; unconfirmed single mention of US strikes on Cuba's drone and missile programme. No PLA exercise around Taiwan; no North Korean launch since 16 Dec. Not red: no sustained direct combat between nuclear powers.",
      sources: [
        'https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace',
        'https://www.nbcnews.com/world/europe/putin-admits-russian-missile-crossed-finland-unintentional-incident-rcna616855',
        'https://thedefensepost.com/2026/12/28/nato-awacs-nordic-finland-missile/',
        'https://www.cp24.com/news/world/2026/12/27/russian-attacks-kill-10-in-ukraine-as-european-nations-report-drone-crashes-and-incursions/',
        'https://tafs.uz/en/2026/12/29/tankers-in-the-strait-of-hormuz-two-hits-by-unidentified-projectiles-in-one-day',
        'https://aljazeera.com/news/2026/12/26/iraq-deploys-forces-kataib-hezbollah-issues-us-embassy-alert-what-we-know',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 27-29 Dec; no US/UK/French posture change or DEFCON reports. North Korea's Supreme People's Assembly due at the end of December or early January; Kim's 'decisive measures' to expand nuclear forces may be set out there.",
      sources: [
        'https://www.koreatimes.co.kr/foreignaffairs/northkorea/20261222/nk-leader-highlights-unspecified-decisive-measures-to-expand-nuclear-capability-at-key-party-meeting',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 27-29 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green. Putin-Stubb call (28 Dec): Russia admits the missile and says it 'is aware of its responsibility'; de-escalatory. One unconfirmed snippet says Sweden summoned Russia's ambassador (28 Dec). No expulsions, drawdowns or closures found 27-29 Dec. Truces: New Year pause 00:01 31 Dec to 00:01 2 Jan and Orthodox Christmas pause 6-8 Jan, neither cancelled. Iran (28 Dec) rejected the US offer of direct talks (a Vance-Bessent letter of about 5 Dec) as 'psychological warfare', demanding sanctions relief and an end to the blockade; contacts via intermediaries only. Trilateral talks and further prisoner swaps expected after New Year.",
      sources: [
        'https://www.bloomberg.com/news/articles/2026-12-28/finland-says-putin-admitted-missile-entered-country-due-to-fault',
        'https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785',
        'https://www.timesofisrael.com/iran-rejects-direct-talks-with-washington-confirms-us-proposed-meeting/',
        'https://www.iranintl.com/en/202612285828',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Newly found: Medvedev article (25 Dec) saying Russia's nuclear arsenal and doctrine are what deter the West from war; this restarts the quiet clock. No Russian nuclear statement, ultimatum or readiness announcement found for 27-29 Dec; Putin's tone in the Finland call was de-escalatory. Iran: rejection of talks, no new threats. North Korea: nothing new. Lower to green if Russian nuclear quiet holds to about 1 Jan.",
      sources: [
        'https://tass.com/politics/2240101',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. The 27 Dec 'predawn fires' story is a WSJ look-back (43 Russia-linked explosions or arsons in Europe since 2022, most between midnight and 5 a.m.), not a new coordinated wave; the North Atlantic Council 'synchronized hybrid campaign' quote has no second source and is not counted. GPS problems for up to 77% of aircraft over the Baltic states (18-23 Dec). Cyberattacks on Caixa Geral (Portugal), E.Leclerc (France) and Spain's DGT (20-21 Dec). No new cable, rail, grid or airport-drone incident found 27-29 Dec. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Hormuz: about 16 vessels hit since 1 Dec; traffic about 80% below pre-war.",
      sources: [
        'https://meduza.io/feature/2026/12/27/wsj-tret-svyazyvaemyh-s-rossiey-vzryvov-i-podzhogov-v-evrope-sluchilas-s-3-chasov-nochi-do-4-30-utra',
        'https://militarnyi.com/en/news/in-december-up-to-77-of-aircraft-had-gps-problems-over-the-baltic-states-aerowiki/',
        'https://journalarta.com/en/2026/12/23/france-spain-poland-europe-cyberattacks-and/',
        'https://gulfnews.com/world/mena/251-maritime-incidents-jmic-warns-of-more-attacks-on-tankers-in-strait-of-hormuz-1.500797724',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. 28 Dec close: S&P 500 7,419 (-0.2%), Dow 50,482, Nasdaq 25,091 (-0.4%); VIX 15.43. Brent about 88-90 (feed 88.07), gold about 3,607-3,640, EUR/CHF 0.9237 (feed recovered). No safe-haven flows.",
      sources: [
        'https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-monday-12-28-2026/',
        'https://stockmarketwatch.com/digest/2026-12-28',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped). Russia's admission to Finland lowers one NATO-edge flashpoint, but drone spillover into Moldova and Poland continues. Iran rejects direct talks; Gulf shipping attacks persist. US calls China's maritime operations east of Taiwan (since 23 Dec) 'intentionally coercive'; no PLA exercise yet, watch to 31 Dec. North Korea's SPA may formalise nuclear expansion. No arms-control talks.",
      sources: [
        'https://www.taipeitimes.com/News/front/archives/2026/12/28/2003870225',
        'https://al-monitor.com/originals/2026/12/us-asked-iran-direct-talks-says-senior-iranian-official',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. Weather turning: Ireland cold snap with possible hail or sleet and a breezy, showery New Year's Eve in the north-west (no Met Eireann warnings); a front with heavy rain and strong westerlies crosses France on 29-30 Dec, possible storm or lowland snow in early January; polar air and gales on mountains around New Year in Switzerland (no MeteoSwiss or Meteo-France warnings found). Rosslare-Cherbourg ferries running; Dublin Airport normal; no French New Year strikes found.",
    sources: [
      'https://www.irishtimes.com/ireland/2026/12/28/cold-snap-with-possible-hail-and-sleet-to-follow-warmest-christmas-on-record/',
      'https://www.tameteo.com/actualites/previsions/une-depression-menacante-en-france-vers-de-fortes-chutes-de-neige-jusqu-en-plaine-et-des-vents-tempetueux-debut-2027-janvier-previsions-meteo.html',
      'https://de.euronews.com/2026/12/27/wintereinbruch-jahreswechsel-polarluft-sturm-nasskalt-wetter',
    ],
  },
};

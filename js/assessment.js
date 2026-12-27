// Researched assessment applied to the dashboard on load (see app.js
// applyAssessment). Applied once per issuedAt, and only to readings not
// checked by hand since. Set to null when there is nothing to publish.
//
// 2026-12-27: daily check, compiled from dated news search results. Source
// pages could not be opened directly, so key facts should be confirmed by hand.
window.Assessment = {
  date: '2026-12-27',
  issuedAt: '2026-12-27T05:57:06Z',
  ladder: 2,
  categories: {
    conventional: {
      status: 'amber',
      note: "Amber (upper band), unchanged in status; NATO-edge risk higher. Finland: President Stubb said on 25 Dec the object shot down near Pihtipudas on 23 Dec was 'highly likely' an armed Russian Kh-101 cruise missile, probably not a deliberate attack, but 'the risk of unintended escalation is real' (this supersedes yesterday's stray-Ukrainian-drone hypothesis). A stray armed Russian missile inside NATO territory is serious, but it was a single, apparently unintended event, not sustained combat, and no Article 4 was requested, so not red. Ukraine: Russia fired ballistic missiles at Kyiv about an hour after the truce expired (26 Dec; 1 dead, 13-14 injured, water cut); a limited strike, not a mass barrage. Zelensky warns of 'massive' attacks before New Year. Ukrainian drones hit the Volgograd Lukoil refinery (26 Dec). US-Iran: IRGC claims two MQ-9s downed near Jask and a fourth US unmanned vessel destroyed (24 Dec, unconfirmed); IRGC tanker 'mine' claims (24-25 Dec) unverified, AFP found no evidence of mines; Kataib Hezbollah claimed a drone attack on a US base in Kuwait (24 Dec). No confirmed direct US strike on Iran. No Black Sea ship strikes, other NATO incursions or North Korean launches found.",
      sources: [
        'https://aljazeera.com/news/2026/12/25/finland-says-it-likely-shot-down-an-armed-russian-cruise-missile',
        'https://kyivindependent.com/object-shot-down-in-finnish-airspace-highly-likely-russian-kh-101-cruise-missile-stubb-says/',
        'https://www.washingtontimes.com/news/2026/dec/25/finnish-president-alexander-stubb-blames-russia-possible-cruise/',
        'https://www.ukrinform.net/rubric-ato/4199090-one-killed-14-injured-in-overnight-russian-attack-on-kyiv.html',
        'https://www.presstv.co.uk/Detail/2026/12/24/783943/irgc-downs-60th-us-mq-9-drone-over-jask-destroys-fourth-us-unmanned-surface-vessel-in-hormuz',
        'https://www.newarab.com/news/iraqs-kataib-hezbollah-claims-thursday-attack-kuwait-0',
      ],
    },
    posture: {
      status: 'green',
      note: "Green, near amber. No Russian nuclear exercise, SSBN or bomber activity, unusual NOTAMs or Sarmat/Burevestnik/Poseidon events found for 25-27 Dec (a Christmas-Day Tu-95 flight near the UK in search results is from 2025). No US/UK/French posture change or DEFCON reports. Iraq raised its forces' readiness to the highest level (24 Dec, conventional). North Korea's Supreme People's Assembly not yet dated.",
      sources: [
        'https://asiatimes.com/2026/12/us-killed-iran-backed-iraq-militia-chief-3-revolutionary-guards/',
      ],
    },
    continuity: {
      status: 'green',
      note: "Green. No civil-defence alerts, shelter activations, leadership relocations or Doomsday-aircraft activity found for 25-27 Dec in Russia, NATO states, Switzerland or Ireland.",
      sources: [
      ],
    },
    diplomacy: {
      status: 'green',
      note: "Green, watch Finland. Finland summoned Russia's ambassador over the Kh-101 (25 Dec); Peskov says it 'could have come from anywhere'. A summons is below the framework's amber bar (drawdowns, expulsions, closures, talks broken off). Truce: Russia claims 3,210 Ukrainian violations, Ukraine thousands of Russian ones; Moscow rejected extending to 8 Jan but hopes the New Year (31 Dec-2 Jan) and Orthodox Christmas (6-8 Jan) pauses hold. Putin (24 Dec): peace needs a 'legitimate signatory' in Kyiv and Russia will take the rest of the regions it claims. Trilateral talks after New Year, no date; ~700 prisoners per side still pending. US-Iran: no serious talks. No expulsions, drawdowns or closures found 25-27 Dec.",
      sources: [
        'https://www.aljazeera.com/news/2026/12/25/russia-says-ceasefire-holding-as-both-sides-report-thousands-of-violations',
        'https://www.nbcnews.com/world/ukraine/ukraine-russia-christmas-truce-holds-no-sign-extension-rcna616385',
        'https://warhistory.org/maps/ukraine/2026-12-24/putin-says-both-sides-are-observing-the-ceasefire-that-peace-needs-a-legitimate-signatory-in-kyiv-and-that-russia-will-go-on-to-take-the-rest-of-the-regions-it-claims',
      ],
    },
    rhetoric: {
      status: 'amber',
      note: "Amber, steady. Russia's MFA accused NATO of aggression and threatened a 'forceful' response (25 Dec; headline only, no nuclear reference seen). No Russian nuclear statement, ultimatum or readiness announcement found for 24-27 Dec; the latest nuclear remark is Ryabkov's 23 Dec 'deterrence faltering'. Iran's Rezaei: response 'without geographic limits' (24 Dec, conventional). Lower to green if Russian nuclear quiet holds to about 30 Dec.",
      sources: [
        'https://ru.themoscowtimes.com/2026/12/25/v-mid-obvinili-nato-v-agressii-protiv-rossii-i-prigrozili-silovym-vozdeystviem-a814998',
        'https://warhistory.org/maps/iran/2026-12-24/irans-security-council-secretary-rezaei-warns-that-any-attack-will-get-a-decisive-immediate-response-without-geographic-limits-and-says-the-us-blockade-will-be-broken',
      ],
    },
    infrastructure: {
      status: 'amber',
      note: "Amber. No new hybrid attack in Europe found for 25-27 Dec; NATO says the last undersea-cable incident it observed was in January 2026. An observatory counted 24 hostile actions against Europe in 12-18 Dec. Open items: Orlen/Tauron ransomware; Coevorden-Bad Bentheim rail tampering; Bedag (Canton Bern); Prva Iskra. Gulf: Hormuz transits about 12 a day against about 85 before the crisis; weekly transits down 41%; war-risk premiums about 7% of hull value.",
      sources: [
        'https://thedefensepost.com/2026/12/25/baltic-sentry-what-to-know-about-natos-undersea-infrastructure-mission/',
        'https://legrandcontinent.eu/fr/2026/12/18/les-sabotages-dinfrastructures-clefs-se-multiplient-en-europe/',
        'https://www.thenationalnews.com/news/gulf/2026/12/24/iran-steps-up-attacks-on-shipping-in-and-around-gulf-as-year-draws-to-close/',
      ],
    },
    markets: {
      status: 'green',
      note: "Green. Last session 24 Dec (US markets reopen 28 Dec): S&P 500 7,431 (+0.7%), Dow 50,539 (first close above 50,000). Brent about 90.8 at the 24 Dec close; the signals feed's 87.9 (-6%) could not be verified and is probably stale. Gold about 3,610-3,650; VIX about 15; EUR/CHF about 0.925 (unverified). No safe-haven flows.",
      sources: [
        'https://english.news.cn/northamerica/20261225/cb015efbc345439e9036130b918afef8/c.html',
      ],
    },
    strategic: {
      status: 'amber',
      note: "Amber (background, capped), pressure rising. A stray armed Russian cruise missile reached Finland; Stubb warns of unintended escalation. US-Iran-Iraq tit-for-tat continues (Kuwait bases targeted), no talks. Putin signals maximalist war aims. North Korea: nuclear expansion for 2027. No arms-control talks. No China-Taiwan drills as of 27 Dec; watch 29-31 Dec.",
      sources: [
        'https://aljazeera.com/news/2026/12/25/finland-says-it-likely-shot-down-an-armed-russian-cruise-missile',
        'https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-24-2026',
      ],
    },
  },
  logistics: {
    status: 'green',
    note: "Green. No routes suspended, no sell-outs or price spikes found. No Met Eireann warnings or named storms for 27-31 Dec. Dublin Airport normal; 28 Dec forecast as the busiest post-Christmas day (~104,000). Brittany Ferries Rosslare-Cherbourg runs daily this winter; no ferry disruption found. No MeteoSwiss/Meteo-France warnings, French national strikes, or Zurich/Geneva/Basel cancellations found.",
    sources: [
      'https://www.go-to-ireland.com/dublin-airport-christmas-2026-busiest-day-20-december/',
      'https://www.netferry.com/blog/ferries-in-winter-which-crossings-keep-running-from-december-2026-to-march-2027',
    ],
  },
};

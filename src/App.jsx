import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import * as d3 from "d3";

// ── Data ──────────────────────────────────────────────────────────
const RAW_COMPETITIONS = [
  { id:5645, title:"Classic Pure Vienna Musician Competition 2026",           location:"Vienna, Austria",              country:"AT", dateStr:"08 Dec 2025 - 01 Apr 2026",  startDate:"2025-12-08", endDate:"2026-04-01", closingDate:null,         posted:"2026-03-04", lat:48.21, lng:16.37 },
  { id:5849, title:"VI. Ilona Fehér International Violin Competition",        location:"Budapest, Hungary",            country:"HU", dateStr:"24 Jun - 05 Jul, 2026",       startDate:"2026-06-24", endDate:"2026-07-05", closingDate:"2026-04-10", posted:"2026-03-03", lat:47.50, lng:19.04 },
  { id:5857, title:"34° Premio Città di Vittorio Veneto",                     location:"Vittorio Veneto, Italy",       country:"IT", dateStr:"23 - 29 Aug, 2026",           startDate:"2026-08-23", endDate:"2026-08-29", closingDate:"2026-05-31", posted:"2026-03-02", lat:45.98, lng:12.30 },
  { id:5848, title:"PMIC & PMIC Pro",                                         location:"Budapest, Hungary",            country:"HU", dateStr:"01 Mar - 01 May, 2026",       startDate:"2026-03-01", endDate:"2026-05-01", closingDate:"2026-05-01", posted:"2026-03-01", lat:47.52, lng:19.08 },
  { id:5855, title:"International Svendsen & Grieg Competition 2026",         location:"Oslo, Norway",                 country:"NO", dateStr:"01 Mar - 31 May, 2026",       startDate:"2026-03-01", endDate:"2026-05-31", closingDate:"2026-03-31", posted:"2026-03-01", lat:59.91, lng:10.75 },
  { id:5843, title:"ABC Young Performers Awards 2026",                        location:"Online, Australia",            country:"AU", dateStr:"26 Feb - 30 Nov, 2026",       startDate:"2026-02-26", endDate:"2026-11-30", closingDate:"2026-05-01", posted:"2026-02-26", lat:-33.87, lng:151.21 },
  { id:5845, title:"Ravel Award International Music Competition",             location:"Online, Poland",               country:"PL", dateStr:"01 - 15 Apr, 2026",           startDate:"2026-04-01", endDate:"2026-04-15", closingDate:"2026-04-01", posted:"2026-02-26", lat:52.23, lng:21.01 },
  { id:5846, title:"The Respighi Prize in Performance and Composition",       location:"New York, USA",                country:"US", dateStr:"26 Feb - 30 Jun, 2026",       startDate:"2026-02-26", endDate:"2026-06-30", closingDate:"2026-06-30", posted:"2026-02-26", lat:40.71, lng:-74.01 },
  { id:5840, title:"11th Georges Bizet International Music Competition",      location:"London, United Kingdom",       country:"GB", dateStr:"24 Feb - 10 Apr, 2026",       startDate:"2026-02-24", endDate:"2026-04-10", closingDate:"2026-04-10", posted:"2026-02-24", lat:51.51, lng:-0.13 },
  { id:5841, title:"Global Genius Music Competition",                         location:"London, United Kingdom",       country:"GB", dateStr:"24 Feb - 03 Apr, 2026",       startDate:"2026-02-24", endDate:"2026-04-03", closingDate:null,         posted:"2026-02-24", lat:51.52, lng:-0.09 },
  { id:5839, title:"Beethoven International Music Competition UK",            location:"London, United Kingdom",       country:"GB", dateStr:"24 Feb - 01 Apr, 2026",       startDate:"2026-02-24", endDate:"2026-04-01", closingDate:null,         posted:"2026-02-24", lat:51.50, lng:-0.12 },
  { id:5832, title:"New York Carnegie Hall debut!",                           location:"New York, USA",                country:"US", dateStr:"20 Feb - 22 Jun, 2026",       startDate:"2026-02-20", endDate:"2026-06-22", closingDate:"2026-06-22", posted:"2026-02-20", lat:40.76, lng:-73.98 },
  { id:5830, title:"LSO Conservatoire Scholarships 26/27",                   location:"London, United Kingdom",       country:"GB", dateStr:"01 Jun - 05 Jul, 2026",       startDate:"2026-06-01", endDate:"2026-07-05", closingDate:"2026-03-10", posted:"2026-02-19", lat:51.52, lng:-0.08 },
  { id:5826, title:"Coopman Music Foundation 40plus Composition Competition", location:"London, United Kingdom",       country:"GB", dateStr:"18 Feb - 31 Mar, 2026",       startDate:"2026-02-18", endDate:"2026-03-31", closingDate:"2026-03-31", posted:"2026-02-18", lat:51.49, lng:-0.11 },
  { id:5817, title:"Soloist Auditions – Concert Season in Germany",           location:"Germany",                      country:"DE", dateStr:"16 Feb - 30 Nov, 2026",       startDate:"2026-02-16", endDate:"2026-11-30", closingDate:null,         posted:"2026-02-16", lat:51.16, lng:10.45 },
  { id:5818, title:"Regina Experia Cernobbio Lake Como",                      location:"Cernobbio (Como), Italy",      country:"IT", dateStr:"24 - 26 Apr, 2026",           startDate:"2026-04-24", endDate:"2026-04-26", closingDate:"2026-04-10", posted:"2026-02-16", lat:45.84, lng:9.07 },
  { id:5816, title:"Music without limits",                                    location:"Druskininkai, Lithuania",      country:"LT", dateStr:"03 - 12 Aug, 2026",           startDate:"2026-08-03", endDate:"2026-08-12", closingDate:null,         posted:"2026-02-16", lat:53.99, lng:24.04 },
  { id:5821, title:"10th String Competition Online",                          location:"Warsaw, Poland",               country:"PL", dateStr:"07 - 25 Mar, 2026",           startDate:"2026-03-07", endDate:"2026-03-25", closingDate:"2026-03-07", posted:"2026-02-16", lat:52.23, lng:21.01 },
  { id:5814, title:"Jean-Philippe Rameau International Music Competition",    location:"London, United Kingdom",       country:"GB", dateStr:"14 Feb - 26 Mar, 2026",       startDate:"2026-02-14", endDate:"2026-03-26", closingDate:null,         posted:"2026-02-14", lat:51.50, lng:-0.16 },
  { id:5813, title:"Schubert International Music Competition UK",             location:"London, United Kingdom",       country:"GB", dateStr:"13 Feb - 23 Mar, 2026",       startDate:"2026-02-13", endDate:"2026-03-23", closingDate:null,         posted:"2026-02-13", lat:51.51, lng:-0.07 },
  { id:5815, title:"New York Music Award 2026",                               location:"Online, United Kingdom",       country:"GB", dateStr:"13 Feb - 28 Mar, 2026",       startDate:"2026-02-13", endDate:"2026-03-28", closingDate:"2026-03-28", posted:"2026-02-13", lat:51.53, lng:-0.10 },
  { id:5807, title:"14ème Concours International de Violon Marie Cantagrill", location:"Mas-d'Azil, France",           country:"FR", dateStr:"06 - 12 Jul, 2026",           startDate:"2026-07-06", endDate:"2026-07-12", closingDate:"2026-04-30", posted:"2026-02-12", lat:43.00, lng:1.35 },
  { id:5801, title:"Gianni Bergamo Classic Music Award 2026",                 location:"Lugano, Switzerland",          country:"CH", dateStr:"09 - 11 Sep, 2026",           startDate:"2026-09-09", endDate:"2026-09-11", closingDate:"2026-06-15", posted:"2026-02-11", lat:46.00, lng:8.95 },
  { id:5802, title:"Haydn Online Music International Competition",            location:"Online, Poland",               country:"PL", dateStr:"10 - 24 Mar, 2026",           startDate:"2026-03-10", endDate:"2026-03-24", closingDate:"2026-03-10", posted:"2026-02-11", lat:52.24, lng:21.02 },
  { id:5803, title:"11th World's Best Musicians Competition",                 location:"Warsaw, Poland",               country:"PL", dateStr:"05 - 21 Mar, 2026",           startDate:"2026-03-05", endDate:"2026-03-21", closingDate:"2026-03-05", posted:"2026-02-11", lat:52.22, lng:21.00 },
  { id:5797, title:"Selections for European Youth Orchestra Ferruccio Busoni",location:"Empoli, Italy",                country:"IT", dateStr:"29 Aug - 04 Sep, 2026",       startDate:"2026-08-29", endDate:"2026-09-04", closingDate:"2026-04-30", posted:"2026-02-09", lat:43.72, lng:10.95 },
  { id:5788, title:"International Music Leadership Award 2026",               location:"London, United Kingdom",       country:"GB", dateStr:"08 Feb - 19 Mar, 2026",       startDate:"2026-02-08", endDate:"2026-03-19", closingDate:null,         posted:"2026-02-08", lat:51.515, lng:-0.14 },
  { id:5789, title:"Clementi International Music Competition 2026",           location:"London, United Kingdom",       country:"GB", dateStr:"08 Feb - 15 Mar, 2026",       startDate:"2026-02-08", endDate:"2026-03-15", closingDate:null,         posted:"2026-02-08", lat:51.505, lng:-0.15 },
  { id:5790, title:"World Artistry Music Award",                              location:"London, United Kingdom",       country:"GB", dateStr:"08 Feb - 20 Mar, 2026",       startDate:"2026-02-08", endDate:"2026-03-20", closingDate:null,         posted:"2026-02-08", lat:51.508, lng:-0.13 },
  { id:5769, title:"23rd International Competition \"Luigi Zanuccoli\"",      location:"Sogliano al Rubicone, Italy",  country:"IT", dateStr:"18 - 31 May, 2026",           startDate:"2026-05-18", endDate:"2026-05-31", closingDate:"2026-05-02", posted:"2026-02-06", lat:43.99, lng:12.24 },
  { id:5782, title:"International Music Competition OPUS 2026",               location:"Krakow, Poland",               country:"PL", dateStr:"05 Feb - 14 May, 2026",       startDate:"2026-02-05", endDate:"2026-05-14", closingDate:"2026-04-14", posted:"2026-02-05", lat:50.06, lng:19.94 },
  { id:5761, title:"Classeek Ambassador Programme 2026-2027",                 location:"Prilly, Switzerland",          country:"CH", dateStr:"01 Sep 2026 - 30 Jun 2027",   startDate:"2026-09-01", endDate:"2027-06-30", closingDate:"2026-03-18", posted:"2026-02-02", lat:46.52, lng:6.59 },
  { id:5773, title:"GM NEXT International Music Competition",                 location:"Rome, Italy",                  country:"IT", dateStr:"31 Mar - 09 May, 2026",       startDate:"2026-03-31", endDate:"2026-05-09", closingDate:"2026-03-20", posted:"2026-02-01", lat:41.90, lng:12.50 },
  { id:5765, title:"Giovani in Crescendo 2026 - Digital Edition",             location:"Pesaro, Italy",                country:"IT", dateStr:"29 Jan - 05 May, 2026",       startDate:"2026-01-29", endDate:"2026-05-05", closingDate:"2026-05-05", posted:"2026-01-29", lat:43.91, lng:12.91 },
  { id:5763, title:"Dragon Competition",                                      location:"Beijing, China",               country:"CN", dateStr:"06 - 30 Jul, 2026",           startDate:"2026-07-06", endDate:"2026-07-30", closingDate:"2026-07-05", posted:"2026-01-28", lat:39.91, lng:116.39 },
  { id:5762, title:"Hattori Foundation Senior Awards 2026",                   location:"London, United Kingdom",       country:"GB", dateStr:"28 Jan - 30 Apr, 2026",       startDate:"2026-01-28", endDate:"2026-04-30", closingDate:"2026-04-30", posted:"2026-01-28", lat:51.495, lng:-0.17 },
  { id:5760, title:"Vivaldi International Music Competition",                 location:"London, United Kingdom",       country:"GB", dateStr:"27 Jan - 19 Mar, 2026",       startDate:"2026-01-27", endDate:"2026-03-19", closingDate:null,         posted:"2026-01-27", lat:51.512, lng:-0.18 },
  { id:5746, title:"Saint-Saëns International Music Competition",             location:"London, United Kingdom",       country:"GB", dateStr:"23 Jan - 12 Mar, 2026",       startDate:"2026-01-23", endDate:"2026-03-12", closingDate:null,         posted:"2026-01-23", lat:51.497, lng:-0.19 },
  { id:5750, title:"4th Alberto Lysy International Violin Competition",       location:"Gstaad, Switzerland",          country:"CH", dateStr:"08 - 10 Oct, 2026",           startDate:"2026-10-08", endDate:"2026-10-10", closingDate:"2026-06-15", posted:"2026-01-22", lat:46.47, lng:7.29 },
  { id:5751, title:"Talent Summer International Competition",                 location:"Brescia, Italy",               country:"IT", dateStr:"09 Jul - 24 Sep, 2026",       startDate:"2026-07-09", endDate:"2026-09-24", closingDate:"2026-06-20", posted:"2026-01-22", lat:45.54, lng:10.22 },
  { id:5752, title:"Soloist & Orchestra – Concerto Audition",                 location:"Brescia, Italy",               country:"IT", dateStr:"08 Jul - 24 Sep, 2026",       startDate:"2026-07-08", endDate:"2026-09-24", closingDate:"2026-06-20", posted:"2026-01-22", lat:45.55, lng:10.23 },
  { id:5753, title:"Recording Production Prize",                              location:"Brescia, Italy",               country:"IT", dateStr:"10 Jul - 25 Sep, 2026",       startDate:"2026-07-10", endDate:"2026-09-25", closingDate:"2026-06-20", posted:"2026-01-22", lat:45.53, lng:10.21 },
  { id:5745, title:"10th Francesca Lebrun International Music Competition",   location:"London, United Kingdom",       country:"GB", dateStr:"21 Jan - 10 Mar, 2026",       startDate:"2026-01-21", endDate:"2026-03-10", closingDate:null,         posted:"2026-01-21", lat:51.518, lng:-0.20 },
  { id:5744, title:"2026 Berlioz International Music Competition",            location:"London, United Kingdom",       country:"GB", dateStr:"20 Jan - 10 Mar, 2026",       startDate:"2026-01-20", endDate:"2026-03-10", closingDate:null,         posted:"2026-01-20", lat:51.507, lng:-0.21 },
  { id:5741, title:"WWWSTAR Awards International Music Competition 10th Ed.", location:"Online, Hungary",              country:"HU", dateStr:"19 Jan - 30 Apr, 2026",       startDate:"2026-01-19", endDate:"2026-04-30", closingDate:"2026-04-15", posted:"2026-01-19", lat:47.49, lng:19.05 },
  { id:5737, title:"14° Concorso Musicale Internazionale Città di Palmanova", location:"Palmanova, Italy",             country:"IT", dateStr:"03 - 10 May, 2026",           startDate:"2026-05-03", endDate:"2026-05-10", closingDate:"2026-03-31", posted:"2026-01-18", lat:45.90, lng:13.31 },
  { id:5722, title:"XV International Competition \"Città di Massa\"",         location:"Online, Italy",                country:"IT", dateStr:"14 Jan - 13 Apr, 2026",       startDate:"2026-01-14", endDate:"2026-04-13", closingDate:"2026-04-13", posted:"2026-01-14", lat:44.03, lng:10.14 },
  { id:5710, title:"XXXVII Concorso Internazionale Rovere d'Oro",             location:"San Bartolomeo al Mare, Italy",country:"IT", dateStr:"13 - 19 Jul, 2026",           startDate:"2026-07-13", endDate:"2026-07-19", closingDate:"2026-06-23", posted:"2026-01-12", lat:43.92, lng:8.09 },
  { id:5705, title:"Concorso di esecuzione musicale \"Riviera Etrusca\"",     location:"Piombino, Italy",              country:"IT", dateStr:"10 - 26 Apr, 2026",           startDate:"2026-04-10", endDate:"2026-04-26", closingDate:"2026-03-15", posted:"2026-01-09", lat:42.92, lng:10.53 },
  { id:5702, title:"The Andrew Downes Performance Prize 2026",                location:"Birmingham, United Kingdom",   country:"GB", dateStr:"06 Sep 2026",                  startDate:"2026-09-06", endDate:"2026-09-06", closingDate:"2026-07-10", posted:"2026-01-06", lat:52.48, lng:-1.90 },
  { id:5686, title:"Musical Life Competition",                                location:"New York, USA",                country:"US", dateStr:"07 - 08 Mar, 2026",           startDate:"2026-03-07", endDate:"2026-03-08", closingDate:null,         posted:"2025-12-28", lat:40.73, lng:-73.99 },
  { id:5680, title:"Music Academy Forte",                                     location:"Brussels, Belgium",            country:"BE", dateStr:"03 Jul 2026",                  startDate:"2026-07-03", endDate:"2026-07-03", closingDate:"2026-06-15", posted:"2025-12-25", lat:50.85, lng:4.35 },
  { id:5674, title:"5th Manolov International Music Competition New York",    location:"Garden City, New York, USA",   country:"US", dateStr:"09 May 2026",                  startDate:"2026-05-09", endDate:"2026-05-09", closingDate:"2026-04-09", posted:"2025-12-19", lat:40.73, lng:-73.63 },
  { id:5651, title:"George Enescu International Competition",                 location:"Bucharest, Romania",           country:"RO", dateStr:"23 Aug - 19 Sep, 2026",       startDate:"2026-08-23", endDate:"2026-09-19", closingDate:"2026-05-10", posted:"2025-12-12", lat:44.43, lng:26.10 },
  { id:5654, title:"VI Fanny Mendelssohn International Online Competition",   location:"Brussels, Belgium",            country:"BE", dateStr:"28 Feb - 30 Mar, 2026",       startDate:"2026-02-28", endDate:"2026-03-30", closingDate:"2026-03-20", posted:"2025-12-10", lat:50.84, lng:4.36 },
  { id:5632, title:"Trebinje Classic 2026",                                   location:"Trebinje, Bosnia",             country:"BA", dateStr:"24 - 26 Apr, 2026",           startDate:"2026-04-24", endDate:"2026-04-26", closingDate:"2026-03-25", posted:"2025-12-02", lat:42.71, lng:18.34 },
  { id:5607, title:"LSO Conservatoire Scholarships",                          location:"London, United Kingdom",       country:"GB", dateStr:"01 Jun - 05 Jul, 2026",       startDate:"2026-06-01", endDate:"2026-07-05", closingDate:"2026-03-10", posted:"2025-11-23", lat:51.50, lng:-0.09 },
  { id:5598, title:"Aurelia International Online Violin Competition",         location:"Online, Belgium",              country:"BE", dateStr:"01 May - 01 Jun, 2026",       startDate:"2026-05-01", endDate:"2026-06-01", closingDate:"2026-05-01", posted:"2025-11-20", lat:50.86, lng:4.34 },
  { id:5590, title:"Tartini International Music Competition 2026",            location:"Piran, Slovenia",              country:"SI", dateStr:"29 - 31 May, 2026",           startDate:"2026-05-29", endDate:"2026-05-31", closingDate:null,         posted:"2025-11-17", lat:45.53, lng:13.57 },
  { id:5569, title:"London Concerto Competition 2026",                        location:"London, United Kingdom",       country:"GB", dateStr:"08 Nov 2025 - 18 Apr 2026",   startDate:"2025-11-08", endDate:"2026-04-18", closingDate:"2026-04-18", posted:"2025-11-08", lat:51.487, lng:-0.22 },
  { id:5536, title:"Filadelfia Competitions",                                 location:"Filadelfia, Italy",            country:"IT", dateStr:"07 - 10 May, 2026",           startDate:"2026-05-07", endDate:"2026-05-10", closingDate:"2026-04-30", posted:"2025-11-05", lat:38.78, lng:16.29 },
  { id:5551, title:"5° concorso di esecuzione musicale città di Maruggio",    location:"Maruggio, Italy",              country:"IT", dateStr:"11 - 14 May, 2026",           startDate:"2026-05-11", endDate:"2026-05-14", closingDate:"2026-05-05", posted:"2025-11-01", lat:40.32, lng:17.55 },
  { id:5550, title:"23rd International Georg Philipp Telemann Violin Comp.",  location:"Poznań, Poland",               country:"PL", dateStr:"27 - 29 Jun, 2026",           startDate:"2026-06-27", endDate:"2026-06-29", closingDate:"2026-03-15", posted:"2025-10-31", lat:52.41, lng:16.93 },
  { id:5508, title:"Naumburg International Violin Competition",               location:"New York, USA",                country:"US", dateStr:"27 Oct - 01 Nov, 2026",       startDate:"2026-10-27", endDate:"2026-11-01", closingDate:"2026-09-07", posted:"2025-10-13", lat:40.74, lng:-73.96 },
  { id:5482, title:"10th Leonid Kogan Competition for Young Violinists",      location:"Brussels, Belgium",            country:"BE", dateStr:"09 - 13 Jun, 2026",           startDate:"2026-06-09", endDate:"2026-06-13", closingDate:"2026-03-15", posted:"2025-10-07", lat:50.87, lng:4.33 },
  { id:5457, title:"Chicago International Violin Competition",                location:"Online, USA",                  country:"US", dateStr:"22 Nov 2026",                  startDate:"2026-11-22", endDate:"2026-11-22", closingDate:null,         posted:"2025-09-26", lat:41.88, lng:-87.63 },
  { id:5412, title:"Kreutzer International Music Competition",                location:"Ghent, Belgium",               country:"BE", dateStr:"04 - 08 Aug, 2026",           startDate:"2026-08-04", endDate:"2026-08-08", closingDate:"2026-04-01", posted:"2025-09-04", lat:51.05, lng:3.72 },
];

const COUNTRY_FLAGS = {
  AT:"🇦🇹",HU:"🇭🇺",IT:"🇮🇹",NO:"🇳🇴",AU:"🇦🇺",PL:"🇵🇱",US:"🇺🇸",
  GB:"🇬🇧",FR:"🇫🇷",DE:"🇩🇪",CH:"🇨🇭",LT:"🇱🇹",CN:"🇨🇳",RO:"🇷🇴",
  BE:"🇧🇪",BA:"🇧🇦",SI:"🇸🇮",
};

const STATUS_CONFIG = {
  past:     { label:"Завершено",  color:"#6b7280", bg:"rgba(107,114,128,0.12)" },
  ongoing:  { label:"Зараз",     color:"#10b981", bg:"rgba(16,185,129,0.12)"  },
  upcoming: { label:"Майбутній", color:"#f59e0b", bg:"rgba(245,158,11,0.12)"  },
};

function getStatus(c, now) {
  if (new Date(c.endDate)   < now) return "past";
  if (new Date(c.startDate) <= now) return "ongoing";
  return "upcoming";
}

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("uk-UA",{day:"2-digit",month:"short",year:"numeric"});
}

// ── Countdown ─────────────────────────────────────────────────────
function Countdown({ targetDate, label, color }) {
  const [delta, setDelta] = useState(() => new Date(targetDate) - Date.now());
  useEffect(() => {
    const id = setInterval(() => setDelta(new Date(targetDate) - Date.now()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  if (delta <= 0) return <div style={{fontFamily:"sans-serif",fontSize:12,color:"#6b7280"}}>{label}: минуло</div>;
  const s=Math.floor(delta/1000), d=Math.floor(s/86400), h=Math.floor((s%86400)/3600), m=Math.floor((s%3600)/60), ss=s%60;
  const p=n=>String(n).padStart(2,"0"), dim={color:"#6a5a45",fontSize:10};
  return (
    <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
      <span style={{fontFamily:"sans-serif",fontSize:11,color:"#6a5a45"}}>{label}</span>
      <span style={{fontFamily:"monospace",fontSize:13,color:color||"#c8a050",letterSpacing:"0.06em"}}>
        {d>0&&<><b>{d}</b><span style={dim}>д </span></>}
        <b>{p(h)}</b><span style={dim}>г </span><b>{p(m)}</b><span style={dim}>хв </span><b>{p(ss)}</b><span style={dim}>с</span>
      </span>
    </div>
  );
}

// ── AI Program Loader ─────────────────────────────────────────────
const programCache = {};
function ProgramDetails({ competition }) {
  const [state, setState] = useState(programCache[competition.id] ? "done" : "idle");
  const [data,  setData]  = useState(programCache[competition.id] || null);
  const load = useCallback(async () => {
    setState("loading");
    try {
      const resp = await fetch("http://localhost:3001/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          tools:[{type:"web_search_20250305",name:"web_search"}],
          messages:[{role:"user",content:`Search and fetch https://www.musicalchairs.info/competitions/${competition.id} and extract program/repertoire. Return ONLY JSON:\n{"rounds":[{"name":"...","pieces":["..."]}],"ageLimit":"...or null","prizeInfo":"...or null","notes":"...or null","hasProgramInfo":true}`}],
        }),
      });
      const json = await resp.json();
      const text = json.content.filter(b=>b.type==="text").map(b=>b.text).join("");
      const parsed = JSON.parse(text.replace(/```json|```/g,"").trim());
      programCache[competition.id] = parsed;
      setData(parsed); setState("done");
    } catch { setState("error"); }
  }, [competition.id]);

  if (state==="idle") return <button onClick={load} style={{width:"100%",padding:"10px 0",background:"rgba(200,160,80,0.07)",border:"1px dashed rgba(200,160,80,0.25)",borderRadius:8,color:"#c8a050",fontFamily:"sans-serif",fontSize:12,cursor:"pointer"}}>🎻 Завантажити програму конкурсу</button>;
  if (state==="loading") return <div style={{padding:"14px",background:"rgba(0,0,0,0.2)",borderRadius:8,fontFamily:"sans-serif",fontSize:12,color:"#6a5a45",display:"flex",alignItems:"center",gap:10}}><style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style><span style={{animation:"spin 1s linear infinite",display:"inline-block",fontSize:16}}>⟳</span>Аналізую…</div>;
  if (state==="error") return <div style={{padding:"10px 14px",background:"rgba(239,68,68,0.08)",borderRadius:8,border:"1px solid rgba(239,68,68,0.2)",fontFamily:"sans-serif",fontSize:12,color:"#ef4444"}}>Помилка. <span onClick={load} style={{cursor:"pointer",textDecoration:"underline"}}>Спробувати ще</span></div>;
  if (!data) return null;
  return (
    <div style={{display:"flex",flexDirection:"column",gap:10}}>
      {!data.hasProgramInfo
        ? <div style={{padding:"10px 14px",background:"rgba(255,255,255,0.03)",borderRadius:8,fontFamily:"sans-serif",fontSize:12,color:"#6a5a45",fontStyle:"italic"}}>Детальна програма не зазначена.</div>
        : <>
            {data.rounds?.length>0 && <div>
              <div style={{fontFamily:"sans-serif",fontSize:10,letterSpacing:"0.15em",color:"#7a6a50",textTransform:"uppercase",marginBottom:8}}>{data.rounds.length} {data.rounds.length===1?"тур":data.rounds.length<=4?"тури":"турів"}</div>
              {data.rounds.map((r,i)=>(
                <div key={i} style={{marginBottom:8,padding:"10px 14px",background:"rgba(200,160,80,0.05)",borderLeft:"2px solid rgba(200,160,80,0.3)",borderRadius:"0 6px 6px 0"}}>
                  <div style={{fontFamily:"sans-serif",fontSize:12,fontWeight:600,color:"#c8a050",marginBottom:6}}>{r.name}</div>
                  {r.pieces?.map((p,j)=><div key={j} style={{fontFamily:"sans-serif",fontSize:12,color:"#b0a090",marginBottom:3,paddingLeft:12,position:"relative"}}><span style={{position:"absolute",left:0,color:"#5a4a35"}}>·</span>{p}</div>)}
                </div>
              ))}
            </div>}
            {data.ageLimit && <div style={{fontFamily:"sans-serif",fontSize:12,color:"#8a7a65",padding:"8px 12px",background:"rgba(255,255,255,0.03)",borderRadius:6}}><span style={{color:"#6a5a45"}}>Вік: </span>{data.ageLimit}</div>}
            {data.prizeInfo && <div style={{fontFamily:"sans-serif",fontSize:12,color:"#8a7a65",padding:"8px 12px",background:"rgba(255,255,255,0.03)",borderRadius:6}}><span style={{color:"#6a5a45"}}>Призи: </span>{data.prizeInfo}</div>}
            {data.notes && <div style={{fontFamily:"sans-serif",fontSize:12,color:"#7a6a55",fontStyle:"italic",padding:"8px 12px",background:"rgba(255,255,255,0.02)",borderRadius:6,borderLeft:"2px solid rgba(255,255,255,0.06)"}}>{data.notes}</div>}
          </>
      }
    </div>
  );
}

// ── World Map ─────────────────────────────────────────────────────
// CSS keyframe pulse — inserted once into <head>
const PULSE_CSS = `
@keyframes mapPulse {
  0%   { r: 11; opacity: 0.6; }
  50%  { r: 18; opacity: 0; }
  100% { r: 11; opacity: 0; }
}
.pulse-ring { animation: mapPulse 2s ease-out infinite; }
`;

function WorldMap({ competitions, onSelect }) {
  const svgRef       = useRef(null);
  const zoomRef      = useRef(null);
  const markersGRef  = useRef(null);   // group that holds all markers
  const currentKRef  = useRef(1);      // current zoom scale k
  const [tooltip, setTooltip] = useState(null);

  // Inject CSS once
  useEffect(() => {
    if (!document.getElementById("map-pulse-style")) {
      const el = document.createElement("style");
      el.id = "map-pulse-style";
      el.textContent = PULSE_CSS;
      document.head.appendChild(el);
    }
  }, []);

  // Build map ONCE — no dependency on `now` or live data
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const width  = svgEl.clientWidth  || window.innerWidth;
    const height = svgEl.clientHeight || 500;

    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();

    const projection = d3.geoNaturalEarth1()
      .scale(width / 6.2)
      .translate([width / 2, height / 2]);
    const path = d3.geoPath().projection(projection);

    // Background
    svg.append("rect").attr("width", width).attr("height", height).attr("fill", "#0d1117");

    const g = svg.append("g");

    // ── Zoom — markers stay fixed size by counter-scaling ──
    const zoom = d3.zoom()
      .scaleExtent([1, 14])
      .on("zoom", (event) => {
        const t = event.transform;
        currentKRef.current = t.k;
        g.attr("transform", t);
        // Counter-scale every marker group so dots stay same pixel size
        if (markersGRef.current) {
          markersGRef.current.selectAll(".marker-g")
            .attr("transform", d => `translate(${d.px},${d.py}) scale(${1 / t.k})`);
        }
      });
    zoomRef.current = zoom;
    svg.call(zoom).on("dblclick.zoom", null);

    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then(r => r.json())
      .then(world => {
        const countries = window.topojson.feature(world, world.objects.countries);

        // Graticule
        g.append("path")
          .datum(d3.geoGraticule()())
          .attr("d", path)
          .attr("fill", "none")
          .attr("stroke", "rgba(255,255,255,0.04)")
          .attr("stroke-width", 0.5);

        // Country fills
        g.selectAll(".country")
          .data(countries.features)
          .enter().append("path")
          .attr("class", "country")
          .attr("d", path)
          .attr("fill", "#1a1f2e")
          .attr("stroke", "#2a3040")
          .attr("stroke-width", 0.4);

        // Project competition coords
        const markers = competitions.map(c => {
          const proj = projection([c.lng, c.lat]);
          return proj ? { ...c, px: proj[0], py: proj[1] } : null;
        }).filter(Boolean);

        // Markers group
        const mg = g.append("g").attr("class", "markers-g");
        markersGRef.current = mg;

        const R_NORMAL = 7;
        const R_ONLINE = 10;
        const isOnline = c => /online/i.test(c.location) || /online/i.test(c.title);

        markers.forEach(c => {
          const st     = STATUS_CONFIG[c.status] || STATUS_CONFIG.upcoming;
          const online = isOnline(c);
          const R      = online ? R_ONLINE : R_NORMAL;

          const markerG = mg.append("g")
            .datum(c)
            .attr("class", "marker-g")
            .attr("transform", `translate(${c.px},${c.py})`)
            .style("cursor", "pointer");

          // Pulse ring for ongoing
          if (c.status === "ongoing") {
            markerG.append("circle")
              .attr("class", "pulse-ring")
              .attr("r", R + 4)
              .attr("fill", "none")
              .attr("stroke", st.color)
              .attr("stroke-width", 1.5)
              .attr("pointer-events", "none");
          }

          // Main dot — online: larger, transparent, dashed stroke
          markerG.append("circle")
            .attr("class", "marker-dot")
            .attr("r", R)
            .attr("fill", st.color)
            .attr("fill-opacity", online ? 0.35 : 0.88)
            .attr("stroke", online ? st.color : "#0d1117")
            .attr("stroke-width", online ? 1.2 : 1.5)
            .attr("stroke-dasharray", online ? "3,2" : "none");

          // Icon: ⊹ for online, ♪ for in-person
          markerG.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "0.36em")
            .attr("font-size", online ? "10px" : "8px")
            .attr("fill", online ? st.color : "#0a0a0f")
            .attr("fill-opacity", online ? 0.75 : 1)
            .attr("font-weight", "bold")
            .attr("pointer-events", "none")
            .text(online ? "⊹" : "♪");

          markerG
            .on("mouseenter", function(event) {
              d3.select(this).select(".marker-dot")
                .attr("r", R + 3)
                .attr("fill-opacity", online ? 0.6 : 1);
              const [mx, my] = d3.pointer(event, svgEl);
              setTooltip({ c, x: mx, y: my });
            })
            .on("mousemove", function(event) {
              const [mx, my] = d3.pointer(event, svgEl);
              setTooltip(prev => prev ? { ...prev, x: mx, y: my } : prev);
            })
            .on("mouseleave", function() {
              d3.select(this).select(".marker-dot")
                .attr("r", R)
                .attr("fill-opacity", online ? 0.35 : 0.88);
              setTooltip(null);
            })
            .on("click", () => onSelect(c.id));
        });
      })
      .catch(err => console.error("Map load error:", err));

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // ← intentionally empty: build map once, never rebuild

  return (
    <div style={{position:"relative",width:"100%",height:"calc(100vh - 160px)",background:"#0d1117",overflow:"hidden"}}>
      <svg ref={svgRef} style={{width:"100%",height:"100%",display:"block"}} />

      {/* Legend */}
      <div style={{position:"absolute",bottom:20,left:24,display:"flex",flexDirection:"column",gap:6,background:"rgba(0,0,0,0.6)",padding:"12px 16px",borderRadius:10,border:"1px solid rgba(255,255,255,0.06)",backdropFilter:"blur(8px)"}}>
        {Object.entries(STATUS_CONFIG).map(([key,st])=>(
          <div key={key} style={{display:"flex",alignItems:"center",gap:8,fontFamily:"sans-serif",fontSize:12}}>
            <div style={{width:10,height:10,borderRadius:"50%",background:st.color,boxShadow:`0 0 6px ${st.color}`}}/>
            <span style={{color:"#8a7a65"}}>{st.label}</span>
          </div>
        ))}
        <div style={{display:"flex",alignItems:"center",gap:8,fontFamily:"sans-serif",fontSize:12}}>
          <svg width="18" height="18" style={{flexShrink:0,overflow:"visible"}}>
            <circle cx="9" cy="9" r="8" fill="rgba(200,160,80,0.25)" stroke="#c8a050" strokeWidth="1.2" strokeDasharray="3,2"/>
            <text x="9" y="13" textAnchor="middle" fontSize="9" fill="#c8a050" opacity="0.8" fontWeight="bold">⊹</text>
          </svg>
          <span style={{color:"#6a5a45"}}>Онлайн конкурс</span>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",marginTop:4,paddingTop:6,fontFamily:"sans-serif",fontSize:11,color:"#4a3a2a"}}>
          Scroll — zoom · Drag — pan · Click — деталі
        </div>
      </div>

      {/* Zoom buttons */}
      <div style={{position:"absolute",top:20,right:24,display:"flex",flexDirection:"column",gap:4}}>
        {[{label:"+",factor:1.5},{label:"−",factor:1/1.5},{label:"⌂",factor:null}].map(({label,factor})=>(
          <button key={label} onClick={()=>{
            const svg = d3.select(svgRef.current);
            if (factor===null) svg.transition().duration(500).call(zoomRef.current.transform, d3.zoomIdentity);
            else svg.transition().duration(300).call(zoomRef.current.scaleBy, factor);
          }} style={{width:32,height:32,background:"rgba(0,0,0,0.6)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:6,color:"#c8a050",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"sans-serif"}}>
            {label}
          </button>
        ))}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position:"absolute",
          left: Math.min(tooltip.x + 14, (svgRef.current?.clientWidth || 900) - 280),
          top:  Math.min(tooltip.y - 10, (svgRef.current?.clientHeight || 500) - 120),
          background:"rgba(10,10,15,0.95)",
          border:`1px solid ${STATUS_CONFIG[tooltip.c.status]?.color || "#c8a050"}40`,
          borderRadius:10,padding:"12px 16px",
          maxWidth:260,pointerEvents:"none",
          boxShadow:"0 8px 32px rgba(0,0,0,0.8)",
          backdropFilter:"blur(12px)",zIndex:10,
        }}>
          <div style={{fontSize:11,color:STATUS_CONFIG[tooltip.c.status]?.color,fontFamily:"sans-serif",fontWeight:600,marginBottom:4,letterSpacing:"0.05em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            {COUNTRY_FLAGS[tooltip.c.country]||"🌍"} {tooltip.c.location}
            {(/online/i.test(tooltip.c.location)||/online/i.test(tooltip.c.title)) && <span style={{fontSize:10,padding:"1px 6px",borderRadius:4,background:"rgba(200,160,80,0.12)",border:"1px solid rgba(200,160,80,0.3)",color:"#c8a050",letterSpacing:"0.08em",fontWeight:500,textTransform:"uppercase"}}>online</span>}
          </div>
          <div style={{fontSize:13,color:"#f0e8d8",fontFamily:"Georgia,serif",lineHeight:1.4,marginBottom:6}}>
            {tooltip.c.title}
          </div>
          <div style={{fontSize:12,color:"#c8a050",fontFamily:"sans-serif"}}>
            {tooltip.c.dateStr}
          </div>
          {tooltip.c.closingDate && (
            <div style={{fontSize:11,color:"#6a5a45",fontFamily:"sans-serif",marginTop:3}}>
              Дедлайн: {formatDate(tooltip.c.closingDate)}
            </div>
          )}
          <div style={{marginTop:8,fontSize:11,color:"#4a3a2a",fontFamily:"sans-serif"}}>Клікніть для деталей →</div>
        </div>
      )}
    </div>
  );
}

// ── Detail Side Panel (shared) ────────────────────────────────────
function DetailPanel({ selected, now, onClose }) {
  if (!selected) return null;
  const st = STATUS_CONFIG[selected.status];
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:50,background:"rgba(0,0,0,0.55)",cursor:"pointer",display:"flex",justifyContent:"flex-end"}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"min(530px,100vw)",height:"100vh",background:"#0f0d0a",borderLeft:"1px solid rgba(200,160,80,0.2)",overflowY:"auto",padding:"24px 24px 32px",display:"flex",flexDirection:"column",gap:16,cursor:"default"}}>
        <button onClick={onClose} style={{alignSelf:"flex-end",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:6,color:"#8a7a65",padding:"4px 12px",cursor:"pointer",fontFamily:"sans-serif",fontSize:12}}>✕ Закрити</button>
        <div>
          <div style={{fontSize:11,letterSpacing:"0.2em",color:"#a08060",fontFamily:"sans-serif",textTransform:"uppercase",marginBottom:8}}>{COUNTRY_FLAGS[selected.country]||"🌍"} {selected.location}</div>
          <h2 style={{margin:0,fontSize:19,fontWeight:400,color:"#f5ead8",lineHeight:1.35}}>{selected.title}</h2>
        </div>
        <div style={{padding:"14px 16px",background:"rgba(0,0,0,0.3)",borderRadius:10,border:"1px solid rgba(255,255,255,0.05)",display:"flex",flexDirection:"column",gap:8}}>
          {selected.status==="upcoming" && <Countdown targetDate={selected.startDate} label="До початку:"     color="#f59e0b"/>}
          {selected.status==="ongoing"  && <Countdown targetDate={selected.endDate}   label="До завершення:" color="#10b981"/>}
          {selected.closingDate && new Date(selected.closingDate)>now && <Countdown targetDate={selected.closingDate} label="До дедлайну:" color="#ef4444"/>}
          {selected.status==="past" && <div style={{fontFamily:"sans-serif",fontSize:12,color:"#6b7280"}}>Конкурс завершено</div>}
        </div>
        <div>
          {[
            {label:"Дати проведення", value:selected.dateStr},
            {label:"Початок",         value:formatDate(selected.startDate)},
            {label:"Закінчення",      value:formatDate(selected.endDate)},
            {label:"Дедлайн подачі",  value:selected.closingDate?formatDate(selected.closingDate):"Не вказано"},
            {label:"Опубліковано",    value:formatDate(selected.posted)},
          ].map(({label,value})=>(
            <div key={label} style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",padding:"7px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",fontFamily:"sans-serif"}}>
              <span style={{fontSize:12,color:"#6a5a45"}}>{label}</span>
              <span style={{fontSize:13,color:"#c8a050"}}>{value}</span>
            </div>
          ))}
        </div>
        <div style={{padding:"9px 14px",background:st.bg,border:`1px solid ${st.color}30`,borderRadius:8,color:st.color,fontFamily:"sans-serif",fontSize:13,fontWeight:500}}>
          {st.label}
          {selected.status==="upcoming"&&` · починається через ${Math.ceil((new Date(selected.startDate)-now)/86400000)} днів`}
          {selected.status==="ongoing"&&" · конкурс зараз проходить"}
          {selected.status==="past"&&" · конкурс завершено"}
        </div>
        <div>
          <div style={{fontFamily:"sans-serif",fontSize:10,letterSpacing:"0.15em",color:"#7a6a50",textTransform:"uppercase",marginBottom:10}}>Програма / Репертуар</div>
          <ProgramDetails competition={selected}/>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:"auto",paddingTop:8}}>
          <a href={`https://www.musicalchairs.info/competitions/${selected.id}`} target="_blank" rel="noopener noreferrer"
            style={{display:"block",padding:"11px 20px",background:"#c8a050",color:"#0a0a0f",textDecoration:"none",borderRadius:8,fontFamily:"sans-serif",fontSize:13,fontWeight:600,textAlign:"center"}}>
            🔗 Відкрити на Musical Chairs
          </a>
          <a href={`https://www.musicalchairs.info/goto-url?section=cp&id=${selected.id}`} target="_blank" rel="noopener noreferrer"
            style={{display:"block",padding:"11px 20px",background:"transparent",color:"#c8a050",textDecoration:"none",borderRadius:8,border:"1px solid rgba(200,160,80,0.3)",fontFamily:"sans-serif",fontSize:13,fontWeight:500,textAlign:"center"}}>
            🌐 Відвідати сайт конкурсу
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────
export default function App() {
  const [now,        setNow]        = useState(() => new Date());
  const [tab,        setTab]        = useState("list");  // "list" | "map"
  const [filter,     setFilter]     = useState("all");
  const [search,     setSearch]     = useState("");
  const [sortBy,     setSortBy]     = useState("date");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Load topojson script once
  useEffect(() => {
    if (!window.topojson) {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js";
      document.head.appendChild(s);
    }
  }, []);

  const competitions = useMemo(
    () => RAW_COMPETITIONS.map(c => ({ ...c, status: getStatus(c, now) })),
    [now]
  );

  const filtered = useMemo(() => {
    let list = competitions;
    if (filter !== "all") list = list.filter(c => c.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c => c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q));
    }
    return [...list].sort((a,b) => {
      if (sortBy==="date")      return new Date(a.startDate)-new Date(b.startDate);
      if (sortBy==="date-desc") return new Date(b.startDate)-new Date(a.startDate);
      if (sortBy==="title")     return a.title.localeCompare(b.title);
      if (sortBy==="closing") {
        if (!a.closingDate&&!b.closingDate) return 0;
        if (!a.closingDate) return 1; if (!b.closingDate) return -1;
        return new Date(a.closingDate)-new Date(b.closingDate);
      }
      return 0;
    });
  }, [competitions, filter, search, sortBy]);

  const counts = useMemo(() => ({
    all:      competitions.length,
    past:     competitions.filter(c=>c.status==="past").length,
    ongoing:  competitions.filter(c=>c.status==="ongoing").length,
    upcoming: competitions.filter(c=>c.status==="upcoming").length,
  }), [competitions]);

  const selected = competitions.find(c => c.id === selectedId);

  const TAB_BTN = (key, label) => (
    <button key={key} onClick={() => setTab(key)} style={{
      padding:"7px 22px", borderRadius:8, border:"none", cursor:"pointer",
      fontFamily:"sans-serif", fontSize:13, fontWeight:500,
      background: tab===key ? "#c8a050" : "rgba(255,255,255,0.04)",
      color:      tab===key ? "#0a0a0f" : "#8a7a65",
      transition:"all 0.15s",
    }}>{label}</button>
  );

  return (
    <div style={{minHeight:"100vh",width:"100%",background:"#0a0a0f",fontFamily:"'Georgia','Times New Roman',serif",color:"#e8e0d0",boxSizing:"border-box"}}>

      {/* ── Header ── */}
      <div style={{borderBottom:"1px solid rgba(255,255,255,0.06)",padding:"22px 48px 16px",background:"linear-gradient(180deg,rgba(255,200,50,0.04) 0%,transparent 100%)"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{display:"flex",alignItems:"baseline",gap:14,marginBottom:5}}>
              <span style={{fontSize:11,letterSpacing:"0.25em",color:"#a08060",textTransform:"uppercase",fontFamily:"sans-serif"}}>Musical Chairs</span>
              <span style={{color:"#3d3228"}}>◆</span>
              <span style={{fontSize:11,letterSpacing:"0.25em",color:"#a08060",textTransform:"uppercase",fontFamily:"sans-serif"}}>Violin</span>
            </div>
            <h1 style={{fontSize:"clamp(22px,3vw,40px)",fontWeight:400,margin:"0 0 4px",letterSpacing:"-0.02em",color:"#f5ead8"}}>
              Конкурси скрипалів
            </h1>
            <p style={{margin:0,fontSize:13,color:"#7a6a55",fontFamily:"sans-serif"}}>
              {counts.all} конкурсів · {counts.ongoing} зараз · {counts.upcoming} майбутніх
            </p>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:20}}>
            {/* Tabs */}
            <div style={{display:"flex",gap:4,background:"rgba(0,0,0,0.3)",borderRadius:10,padding:4,border:"1px solid rgba(255,255,255,0.06)"}}>
              {TAB_BTN("list","📋 Список")}
              {TAB_BTN("map", "🗺 Карта")}
            </div>
            {/* Clock */}
            <div style={{textAlign:"right",fontFamily:"monospace",letterSpacing:"0.06em"}}>
              <div style={{fontSize:9,fontFamily:"sans-serif",color:"#4a3a25",letterSpacing:"0.14em",marginBottom:1}}>МІСЦЕВИЙ ЧАС</div>
              <div style={{fontSize:17,color:"#6a5a3a",fontWeight:700}}>{now.toLocaleTimeString("uk-UA")}</div>
              <div style={{fontSize:11,color:"#3d3228"}}>{now.toLocaleDateString("uk-UA",{weekday:"short",day:"2-digit",month:"short",year:"numeric"})}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Controls (only for list tab) ── */}
      {tab==="list" && (
        <div style={{padding:"12px 48px",borderBottom:"1px solid rgba(255,255,255,0.04)",background:"rgba(255,255,255,0.015)"}}>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
            <div style={{display:"flex",gap:3,background:"rgba(0,0,0,0.3)",borderRadius:8,padding:3,border:"1px solid rgba(255,255,255,0.06)"}}>
              {[{key:"all",label:`Всі (${counts.all})`},{key:"past",label:`Завершені (${counts.past})`},{key:"ongoing",label:`Зараз (${counts.ongoing})`},{key:"upcoming",label:`Майбутні (${counts.upcoming})`}]
                .map(({key,label})=>(
                  <button key={key} onClick={()=>setFilter(key)} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontFamily:"sans-serif",fontSize:12,fontWeight:500,background:filter===key?"#c8a050":"transparent",color:filter===key?"#0a0a0f":"#8a7a65",transition:"all 0.15s"}}>{label}</button>
              ))}
            </div>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Пошук за назвою або містом…"
              style={{flex:1,minWidth:180,padding:"6px 13px",background:"rgba(0,0,0,0.3)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:8,color:"#e8e0d0",fontFamily:"sans-serif",fontSize:13,outline:"none"}}/>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)}
              style={{padding:"6px 13px",background:"rgba(0,0,0,0.4)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:8,color:"#8a7a65",fontFamily:"sans-serif",fontSize:12,cursor:"pointer",outline:"none"}}>
              <option value="date">Дата (ранні першими)</option>
              <option value="date-desc">Дата (пізні першими)</option>
              <option value="closing">Дедлайн подачі</option>
              <option value="title">Назва А–Я</option>
            </select>
          </div>
        </div>
      )}

      {/* ── LIST TAB ── */}
      {tab==="list" && (
        <div style={{padding:"18px 48px 60px"}}>
          {filtered.length===0 && <div style={{textAlign:"center",padding:"60px 0",color:"#4a3a2a",fontFamily:"sans-serif"}}>Нічого не знайдено</div>}
          <div style={{display:"flex",flexDirection:"column",gap:2}}>
            {filtered.map((c,i) => {
              const st = STATUS_CONFIG[c.status];
              const isSelected = selectedId===c.id;
              const daysToStart = Math.ceil((new Date(c.startDate)-now)/86400000);
              const daysToClose = c.closingDate ? Math.ceil((new Date(c.closingDate)-now)/86400000) : null;
              return (
                <div key={c.id} onClick={()=>setSelectedId(isSelected?null:c.id)} style={{background:isSelected?"rgba(200,160,80,0.07)":"rgba(255,255,255,0.02)",border:`1px solid ${isSelected?"rgba(200,160,80,0.25)":"rgba(255,255,255,0.04)"}`,borderRadius:10,padding:"12px 18px",cursor:"pointer",transition:"all 0.15s",display:"grid",gridTemplateColumns:"auto 1fr auto auto",gap:"0 14px",alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:st.color,boxShadow:`0 0 6px ${st.color}`,flexShrink:0}}/>
                    <span style={{fontFamily:"sans-serif",fontSize:11,color:"#4a3a2a",width:24}}>{String(i+1).padStart(2,"0")}</span>
                  </div>
                  <div>
                    <div style={{fontSize:14,color:"#f0e8d8",marginBottom:2,letterSpacing:"-0.01em"}}>{COUNTRY_FLAGS[c.country]||"🌍"} {c.title}</div>
                    <div style={{fontFamily:"sans-serif",fontSize:11,color:"#6a5a45"}}>{c.location}</div>
                  </div>
                  <div style={{textAlign:"right",fontFamily:"sans-serif"}}>
                    <div style={{fontSize:12,color:"#c8a050",fontVariantNumeric:"tabular-nums"}}>{c.dateStr}</div>
                    {c.closingDate && (
                      <div style={{fontSize:11,marginTop:2,color:daysToClose<0?"#6b7280":daysToClose<=14?"#ef4444":"#5a4a35"}}>
                        Дедлайн: {formatDate(c.closingDate)}
                        {daysToClose>=0&&daysToClose<=30&&<span style={{color:daysToClose<=7?"#ef4444":"#f59e0b",marginLeft:4}}>({daysToClose}д)</span>}
                      </div>
                    )}
                  </div>
                  <div style={{padding:"3px 9px",borderRadius:20,background:st.bg,border:`1px solid ${st.color}30`,color:st.color,fontSize:11,fontFamily:"sans-serif",fontWeight:500,whiteSpace:"nowrap"}}>
                    {c.status==="upcoming"&&daysToStart>0?`через ${daysToStart}д`:st.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── MAP TAB ── */}
      {tab==="map" && (
        <WorldMap
          competitions={competitions}
          onSelect={id => setSelectedId(id)}
        />
      )}

      {/* ── Detail Panel (shared between tabs) ── */}
      <DetailPanel
        selected={selected}
        now={now}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
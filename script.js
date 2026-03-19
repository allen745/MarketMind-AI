// ─────────────────────────────────────────────────
// MASTER DATA — NSE/BSE STOCKS
// ─────────────────────────────────────────────────
const STOCKS = [
  // Large Cap NSE
  { sym:'RELIANCE',  nm:'Reliance Industries Ltd.',   price:2847.50,  chg:34.20,  pct:1.22,  exch:'NSE', sect:'Energy',     isin:'INE002A01018', vol:'8.42M', mktcap:'₹19.24T', pe:28.4,  eps:100.15, bv:1248, div:0.34, roe:8.9,  de:0.44, h52:3024.9, l52:2185.4 },
  { sym:'TCS',       nm:'Tata Consultancy Services',  price:3612.80,  chg:-21.40, pct:-0.59, exch:'NSE', sect:'IT',         isin:'INE467B01029', vol:'3.1M',  mktcap:'₹13.11T', pe:30.2,  eps:119.6,  bv:312,  div:1.82, roe:52.3, de:0.01, h52:4255.0, l52:3311.2 },
  { sym:'HDFCBANK',  nm:'HDFC Bank Ltd.',             price:1623.45,  chg:-8.75,  pct:-0.54, exch:'NSE', sect:'Banking',    isin:'INE040A01034', vol:'6.2M',  mktcap:'₹12.31T', pe:19.4,  eps:83.6,   bv:604,  div:1.5,  roe:16.8, de:8.10, h52:1880.0, l52:1363.5 },
  { sym:'INFY',      nm:'Infosys Limited',            price:1756.30,  chg:12.60,  pct:0.72,  exch:'NSE', sect:'IT',         isin:'INE009A01021', vol:'5.6M',  mktcap:'₹7.31T',  pe:25.8,  eps:68.1,   bv:210,  div:2.2,  roe:33.4, de:0.0,  h52:1953.9, l52:1358.0 },
  { sym:'HINDUNILVR',nm:'Hindustan Unilever Ltd.',    price:2246.80,  chg:18.30,  pct:0.82,  exch:'NSE', sect:'FMCG',       isin:'INE030A01027', vol:'2.1M',  mktcap:'₹5.27T',  pe:54.1,  eps:41.5,   bv:74,   div:3.4,  roe:19.4, de:0.0,  h52:2859.0, l52:2172.5 },
  { sym:'ICICIBANK', nm:'ICICI Bank Ltd.',            price:1178.60,  chg:9.40,   pct:0.80,  exch:'NSE', sect:'Banking',    isin:'INE090A01021', vol:'7.8M',  mktcap:'₹8.30T',  pe:17.2,  eps:68.5,   bv:380,  div:0.8,  roe:17.9, de:7.4,  h52:1338.2, l52:960.2  },
  { sym:'KOTAKBANK', nm:'Kotak Mahindra Bank',        price:1862.40,  chg:-14.20, pct:-0.76, exch:'NSE', sect:'Banking',    isin:'INE237A01028', vol:'2.4M',  mktcap:'₹3.71T',  pe:22.6,  eps:82.4,   bv:452,  div:1.2,  roe:14.2, de:6.1,  h52:2060.0, l52:1543.8 },
  { sym:'WIPRO',     nm:'Wipro Limited',              price:487.60,   chg:5.30,   pct:1.10,  exch:'NSE', sect:'IT',         isin:'INE075A01022', vol:'9.1M',  mktcap:'₹2.54T',  pe:23.1,  eps:21.1,   bv:104,  div:1.0,  roe:14.8, de:0.02, h52:564.5,  l52:381.2  },
  { sym:'TATAMOTORS',nm:'Tata Motors Limited',        price:912.75,   chg:18.45,  pct:2.06,  exch:'NSE', sect:'Auto',       isin:'INE155A01022', vol:'11.3M', mktcap:'₹3.34T',  pe:8.4,   eps:108.7,  bv:354,  div:2.0,  roe:30.1, de:1.82, h52:1179.0, l52:604.3  },
  { sym:'BAJFINANCE', nm:'Bajaj Finance Ltd.',        price:7126.50,  chg:54.30,  pct:0.77,  exch:'NSE', sect:'NBFC',       isin:'INE296A01024', vol:'1.8M',  mktcap:'₹4.31T',  pe:31.8,  eps:224.1,  bv:1148, div:0.5,  roe:22.4, de:4.9,  h52:8190.0, l52:6187.4 },
  { sym:'SUNPHARMA', nm:'Sun Pharmaceutical Ind.',    price:1648.40,  chg:-6.80,  pct:-0.41, exch:'NSE', sect:'Pharma',     isin:'INE044A01036', vol:'2.9M',  mktcap:'₹3.95T',  pe:38.2,  eps:43.1,   bv:198,  div:0.5,  roe:18.6, de:0.1,  h52:1960.8, l52:1231.0 },
  { sym:'ONGC',      nm:'Oil & Natural Gas Corp.',   price:274.30,   chg:4.10,   pct:1.52,  exch:'NSE', sect:'Energy',     isin:'INE213A01029', vol:'14.2M', mktcap:'₹3.45T',  pe:7.8,   eps:35.2,   bv:181,  div:4.6,  roe:14.1, de:0.3,  h52:345.0,  l52:183.1  },
  // Mid Cap
  { sym:'ADANIENT',  nm:'Adani Enterprises Ltd.',     price:2864.10,  chg:42.60,  pct:1.51,  exch:'NSE', sect:'Conglomerate',isin:'INE423A01024',vol:'3.1M',  mktcap:'₹3.26T',  pe:72.4,  eps:39.6,   bv:502,  div:0.1,  roe:8.7,  de:0.86, h52:3743.9, l52:2025.5 },
  { sym:'PIDILITIND', nm:'Pidilite Industries Ltd.',  price:2842.90,  chg:16.40,  pct:0.58,  exch:'NSE', sect:'Chemicals',  isin:'INE318A01026', vol:'0.8M',  mktcap:'₹1.44T',  pe:82.1,  eps:34.6,   bv:184,  div:0.7,  roe:26.3, de:0.05, h52:3141.0, l52:2367.0 },
  // BSE stocks
  { sym:'IRCTC',     nm:'Indian Railway Catering & Tourism Corp.',  price:842.50,   chg:8.20,   pct:0.98,  exch:'BSE', sect:'Travel',     isin:'INE335Y01020', vol:'4.2M',  mktcap:'₹0.67T',  pe:54.2,  eps:15.5,   bv:66,   div:0.8,  roe:41.2, de:0.0,  h52:1110.0, l52:724.1  },
  { sym:'ZOMATO',    nm:'Zomato Limited',             price:218.60,   chg:3.40,   pct:1.58,  exch:'BSE', sect:'Internet',   isin:'INE758T01015', vol:'18.4M', mktcap:'₹1.94T',  pe:198.0, eps:1.1,    bv:32,   div:0.0,  roe:3.2,  de:0.0,  h52:298.9,  l52:139.9  },
];

const SECTOR_HM = [
  {n:'IT',    v:2.13, color:'#003d28'}, {n:'Auto',  v:1.81, color:'#003322'},
  {n:'Metal', v:3.12, color:'#004d34'}, {n:'Bank',  v:-0.23,color:'#2e0c10'},
  {n:'FMCG',  v:0.82, color:'#002618'}, {n:'Oil',   v:1.52, color:'#002e1e'},
  {n:'Pharma',v:-0.41,color:'#240a0d'}, {n:'NBFC',  v:0.77, color:'#002018'},
  {n:'Realty',v:-1.14,color:'#381014'}, {n:'Power', v:2.24, color:'#003d28'},
  {n:'Infra', v:-0.68,color:'#2a0c10'}, {n:'Tele',  v:0.45, color:'#001810'},
  {n:'Media', v:0.61, color:'#001e14'}, {n:'Chem',  v:1.18, color:'#00291a'},
  {n:'Agri',  v:-0.22,color:'#1e090c'},
];

const TECH_INDS = [
  {nm:'RSI (14)',        vl:'58.40',  sig:'neut'},
  {nm:'MACD (12,26,9)',  vl:'▲ +12.3',sig:'buy'},
  {nm:'EMA 20',         vl:'2,791',  sig:'buy'},
  {nm:'EMA 50',         vl:'2,734',  sig:'buy'},
  {nm:'EMA 200',        vl:'2,541',  sig:'buy'},
  {nm:'Bollinger Band', vl:'Upper',  sig:'neut'},
  {nm:'ADX (14)',       vl:'28.7',   sig:'neut'},
  {nm:'Stochastic %K',  vl:'74 / 68',sig:'neut'},
  {nm:'CCI (14)',       vl:'+142',   sig:'sell'},
  {nm:'Williams %R',    vl:'−26.4',  sig:'neut'},
  {nm:'ATR (14)',       vl:'52.8',   sig:'neut'},
  {nm:'OBV',           vl:'▲ Rising',sig:'buy'},
  {nm:'VWAP',          vl:'2,831',  sig:'buy'},
  {nm:'Supertrend',    vl:'2,788',  sig:'buy'},
];

const NEWS = [
  {hl:'Reliance Q4 net profit surges 18% YoY to ₹21,243 Cr, beats Street estimates on all metrics', time:'3 min ago', src:'ET Markets', sent:'bull'},
  {hl:'FII net bought ₹2,847 Cr in cash segment; DII net sold ₹1,124 Cr on Thursday session', time:'12 min ago', src:'NSE Bulletin', sent:'bull'},
  {hl:'RBI holds repo rate at 6.50%; signals potential cut in June policy if CPI cools below 4.5%', time:'1 hr ago', src:'Livemint', sent:'neut'},
  {hl:'SEBI proposes reducing T+0 settlement to all stocks; implementation timeline Q3 2025', time:'2 hr ago', src:'Business Standard', sent:'neut'},
  {hl:'Nifty 50 weekly options open interest crosses ₹4.2 lakh crore for first time ever', time:'3 hr ago', src:'Moneycontrol', sent:'neut'},
  {hl:'Crude oil drops to $81.4/bbl; Brent near 3-month low — positive for India current account', time:'4 hr ago', src:'Reuters India', sent:'bull'},
  {hl:'HDFC Bank Q4 NPA rises marginally to 1.24%; analyst calls it "within comfort zone"', time:'5 hr ago', src:'CNBC-TV18', sent:'bear'},
];

// ─────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────
let selIdx = 0;
let priceChartInst = null, volChartInst = null;
let currentTab = 'fundamentals';
let livePrice = STOCKS[0].price;

// ─────────────────────────────────────────────────
// CLOCK & MARKET STATUS
// ─────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', {timeZone:'Asia/Kolkata'}));
  const hh = String(ist.getHours()).padStart(2,'0');
  const mm = String(ist.getMinutes()).padStart(2,'0');
  const ss = String(ist.getSeconds()).padStart(2,'0');
  document.getElementById('topClock').textContent = `${hh}:${mm}:${ss} IST`;

  const h = ist.getHours(), m = ist.getMinutes();
  const open = (h > 9 || (h===9 && m>=15)) && (h < 15 || (h===15 && m<=30));
  const el = document.getElementById('mktStatus');
  el.textContent = open ? 'NSE OPEN' : 'NSE CLOSED';
  el.className = 'mkt-status ' + (open ? 'open' : 'closed');

  document.getElementById('sTime').textContent = `${hh}:${mm}:${ss} IST · ${STOCKS[selIdx].exch}`;
}
setInterval(updateClock, 1000);
updateClock();

// ─────────────────────────────────────────────────
// TICKER TAPE
// ─────────────────────────────────────────────────
function buildTicker() {
  const items = STOCKS.map(s => {
    const arrow = s.chg >= 0 ? '▲' : '▼';
    const cls   = s.chg >= 0 ? 'up' : 'dn';
    return `<span class="t-item">
      <span class="t-sym">${s.sym}</span>
      <span class="t-prc">₹${s.price.toLocaleString('en-IN',{minimumFractionDigits:2})}</span>
      <span class="t-chg ${cls}">${arrow} ${Math.abs(s.pct).toFixed(2)}%</span>
    </span>`;
  }).join('');
  const el = document.getElementById('tickerTrack');
  el.innerHTML = items + items;
}
buildTicker();

// ─────────────────────────────────────────────────
// WATCHLIST
// ─────────────────────────────────────────────────
function buildSparkSVG(up) {
  const pts = Array.from({length:10}, (_,i) => {
    const x = i * 4;
    const y = 18 - (Math.random()*10 + (up ? i*0.6 : (9-i)*0.6));
    return `${x},${Math.max(1,Math.min(17,y))}`;
  }).join(' ');
  const color = up ? '#00d97e' : '#f0304a';
  return `<svg class="sparkline-svg" viewBox="0 0 40 18" xmlns="http://www.w3.org/2000/svg">
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}

function renderWL(filter='') {
  const groups = [
    {label:'Large Cap · NSE/BSE', items: STOCKS.filter(s=>filter===''||s.sym.toLowerCase().includes(filter)||s.nm.toLowerCase().includes(filter))}
  ];
  const scroll = document.getElementById('wlScroll');
  let html = '';
  groups.forEach(g => {
    html += `<div class="wl-group">
      <div class="wl-group-hdr">${g.label}</div>`;
    g.items.forEach((s,i) => {
      const globalIdx = STOCKS.indexOf(s);
      const up = s.chg >= 0;
      const arrow = up ? '▲' : '▼';
      html += `<div class="wl-item ${globalIdx===selIdx?'sel':''}" onclick="selectStock(${globalIdx})" id="wli-${globalIdx}">
        <div class="wl-sym">${s.sym}</div>
        <div class="wl-prc ${up?'up':'dn'}">₹${s.price.toLocaleString('en-IN',{minimumFractionDigits:2})}</div>
        <div class="wl-nm">${s.nm.substring(0,22)}${s.nm.length>22?'…':''}</div>
        <div class="wl-pct ${up?'up':'dn'}">${arrow} ${Math.abs(s.pct).toFixed(2)}%</div>
        <div class="wl-spark">${buildSparkSVG(up)}</div>
      </div>`;
    });
    html += `</div>`;
  });
  scroll.innerHTML = html;
  document.getElementById('wlCount').textContent = `${STOCKS.filter(s=>filter===''||s.sym.toLowerCase().includes(filter)||s.nm.toLowerCase().includes(filter)).length} stocks`;
}
renderWL();

function filterWL(v) { renderWL(v.toLowerCase()); }

// ─────────────────────────────────────────────────
// SELECT STOCK
// ─────────────────────────────────────────────────
function selectStock(idx) {
  selIdx = idx;
  livePrice = STOCKS[idx].price;
  renderWL();
  renderHeader();
  renderStats();
  renderTab(currentTab);
  updateCharts();
  renderOrderBook();
  renderDelivery();
}

function renderHeader() {
  const s = STOCKS[selIdx];
  const up = s.chg >= 0;
  document.getElementById('sFullName').textContent = s.nm;
  document.getElementById('sSym').textContent = s.sym;
  document.getElementById('sExch').textContent = s.exch;
  document.getElementById('sSect').textContent = s.sect;
  document.getElementById('sISIN').textContent = `ISIN: ${s.isin}`;
  const ltpEl = document.getElementById('sLTP');
  ltpEl.textContent = `₹${livePrice.toLocaleString('en-IN',{minimumFractionDigits:2})}`;
  const chgEl = document.getElementById('sChg');
  chgEl.textContent = `${up?'▲ +':'▼ '}${Math.abs(s.chg).toFixed(2)} (${up?'+':''}${s.pct.toFixed(2)}%)`;
  chgEl.className = `stk-chg ${up?'up':'dn'}`;
  document.getElementById('mOpen').textContent = (s.price - s.chg*0.3).toFixed(2);
  document.getElementById('mHigh').textContent = (s.price + Math.abs(s.chg)*0.55).toFixed(2);
  document.getElementById('mLow').textContent  = (s.price - Math.abs(s.chg)*0.72).toFixed(2);
  document.getElementById('mPrev').textContent = (s.price - s.chg).toFixed(2);
  document.getElementById('m52H').textContent  = s.h52.toFixed(2);
  document.getElementById('m52L').textContent  = s.l52.toFixed(2);
  document.getElementById('mVol').textContent  = s.vol;
  document.getElementById('mCap').textContent  = s.mktcap;
}

// ─────────────────────────────────────────────────
// STATS STRIP
// ─────────────────────────────────────────────────
function renderStats() {
  const s = STOCKS[selIdx];
  const fromL52 = (((s.price/s.l52)-1)*100).toFixed(1);
  const toH52   = (((s.h52/s.price)-1)*100).toFixed(1);
  const cells = [
    {lbl:'P/E Ratio',   val:`${s.pe}×`,        cls:''},
    {lbl:'EPS (TTM)',   val:`₹${s.eps}`,        cls:''},
    {lbl:'Book Value',  val:`₹${s.bv}`,         cls:''},
    {lbl:'Div Yield',   val:`${s.div}%`,         cls:s.div>1?'up':''},
    {lbl:'ROE',         val:`${s.roe}%`,         cls:s.roe>20?'up':s.roe>10?'':'dn'},
    {lbl:'Debt/Equity', val:`${s.de}×`,         cls:s.de>1?'dn':'up'},
  ];
  document.getElementById('statsStrip').innerHTML = cells.map(c =>
    `<div class="stat-cell">
      <div class="sc-label">${c.lbl}</div>
      <div class="sc-val ${c.cls}">${c.val}</div>
    </div>`).join('');
}
renderStats();

// ─────────────────────────────────────────────────
// TABS
// ─────────────────────────────────────────────────
function switchTab(btn, tab) {
  document.querySelectorAll('.bnav-btn').forEach(b=>b.classList.remove('act'));
  btn.classList.add('act');
  currentTab = tab;
  renderTab(tab);
}

function renderTab(tab) {
  const s = STOCKS[selIdx];
  const tc = document.getElementById('tabContent');
  if(tab==='fundamentals') {
    const rows = [
      ['Market Cap', s.mktcap], ['Enterprise Value', s.mktcap.replace('T','T+debt')],
      ['P/E (TTM)', `${s.pe}×`], ['P/B Ratio', `${(s.price/s.bv).toFixed(2)}×`],
      ['EV/EBITDA', `${(s.pe*0.82).toFixed(1)}×`], ['EPS (TTM)', `₹${s.eps}`],
      ['Book Value', `₹${s.bv}`], ['Face Value', '₹10'],
      ['Div Yield', `${s.div}%`], ['Dividend/Share', `₹${(s.price*s.div/100).toFixed(2)}`],
      ['ROE', `${s.roe}%`], ['ROCE', `${(s.roe*0.88).toFixed(1)}%`],
      ['Debt/Equity', `${s.de}×`], ['Current Ratio', `${(1.8+Math.random()*0.6).toFixed(2)}`],
      ['Promoter Hold.', `${(42+Math.random()*15).toFixed(1)}%`], ['Free Float', `${(45+Math.random()*12).toFixed(1)}%`],
      ['52W High', `₹${s.h52}`], ['52W Low', `₹${s.l52}`],
      ['Beta (1Y)', `${(0.7+Math.random()*0.6).toFixed(2)}`], ['Avg. Volume', s.vol],
    ];
    tc.innerHTML = `<div class="fund-table">${
      rows.map(([k,v])=>`<div class="ft-row"><span class="ft-k">${k}</span><span class="ft-v">${v}</span></div>`).join('')
    }</div>`;
  } else if(tab==='shareholding') {
    const prom = (42+Math.random()*10).toFixed(1);
    const fii  = (18+Math.random()*8).toFixed(1);
    const dii  = (15+Math.random()*6).toFixed(1);
    const pub  = (100 - prom - fii - dii).toFixed(1);
    tc.innerHTML = `<div class="sh-wrap">
      <div class="sh-title">Shareholding Pattern — Q4 FY25</div>
      <div class="sh-bar-row">
        <div class="sh-seg" style="flex:${prom};background:#ff6b00;color:#fff">${prom}%</div>
        <div class="sh-seg" style="flex:${fii};background:#2d9cff;color:#fff">${fii}%</div>
        <div class="sh-seg" style="flex:${dii};background:#00c9e0;color:#000">${dii}%</div>
        <div class="sh-seg" style="flex:${pub};background:#4d6678;color:#fff">${pub}%</div>
      </div>
      <div class="sh-legend">
        <div class="sh-leg-item"><div class="sh-leg-dot" style="background:#ff6b00"></div>Promoters <span class="sh-leg-pct">${prom}%</span></div>
        <div class="sh-leg-item"><div class="sh-leg-dot" style="background:#2d9cff"></div>FII/FPI <span class="sh-leg-pct">${fii}%</span></div>
        <div class="sh-leg-item"><div class="sh-leg-dot" style="background:#00c9e0"></div>DII <span class="sh-leg-pct">${dii}%</span></div>
        <div class="sh-leg-item"><div class="sh-leg-dot" style="background:#4d6678"></div>Public <span class="sh-leg-pct">${pub}%</span></div>
      </div>
      <div class="sh-trend-grid">
        <div class="sh-trend-card"><div class="sht-label">Promoter Pledge</div><div class="sht-val" style="color:var(--red)">${(Math.random()*8).toFixed(1)}%</div><div class="sht-chg" style="color:var(--txt2)">QoQ: −0.4%</div></div>
        <div class="sh-trend-card"><div class="sht-label">FII Change</div><div class="sht-val" style="color:var(--green)">+${(Math.random()*1.5).toFixed(2)}%</div><div class="sht-chg" style="color:var(--txt2)">vs. Q3 FY25</div></div>
        <div class="sh-trend-card"><div class="sht-label">DII Change</div><div class="sht-val" style="color:var(--green)">+${(Math.random()*0.8).toFixed(2)}%</div><div class="sht-chg" style="color:var(--txt2)">vs. Q3 FY25</div></div>
        <div class="sh-trend-card"><div class="sht-label">No. of Shares</div><div class="sht-val">${(Math.random()*5+2).toFixed(2)}B</div><div class="sht-chg" style="color:var(--txt2)">outstanding</div></div>
      </div>
    </div>`;
  } else if(tab==='news') {
    tc.innerHTML = `<div class="news-list">${NEWS.map(n=>`
      <div class="news-card">
        <div class="ns-bar ${n.sent}"></div>
        <div class="ns-body">
          <div class="ns-hl">${n.hl}</div>
          <div class="ns-meta">
            <span class="ns-time">${n.time}</span>
            <span class="ns-src">· ${n.src}</span>
            <span class="ns-sent ${n.sent}">${n.sent==='bull'?'Bullish':n.sent==='bear'?'Bearish':'Neutral'}</span>
          </div>
        </div>
      </div>`).join('')}</div>`;
  }
}
renderTab('fundamentals');

// ─────────────────────────────────────────────────
// CHARTS
// ─────────────────────────────────────────────────
function genPrices(n, base, up) {
  const prices = [];
  let p = base * (up ? 0.94 : 1.06);
  for(let i=0;i<n;i++){
    p += (Math.random()-0.48) * p * 0.012;
    prices.push(+p.toFixed(2));
  }
  prices[prices.length-1] = base;
  return prices;
}
function genLabels(n) {
  const labels = [];
  const now = Date.now();
  for(let i=n;i>=0;i--) labels.push(new Date(now-i*12*3600000).toLocaleDateString('en-IN',{day:'2-digit',month:'short'}));
  return labels;
}

function updateCharts() {
  const s = STOCKS[selIdx];
  const up = s.chg >= 0;
  const n = 40;
  const prices = genPrices(n, s.price, up);
  const labels = genLabels(n);
  const vols   = Array.from({length:n},()=>Math.floor(Math.random()*9e6+1e6));

  // MA lines
  const ma20 = prices.map((_,i)=> i<19?null: prices.slice(i-19,i+1).reduce((a,b)=>a+b,0)/20);
  const ma50 = prices.map((_,i)=> i<49?null: prices.slice(i-49,i+1).reduce((a,b)=>a+b,0)/50);

  if(priceChartInst) priceChartInst.destroy();
  const pCtx = document.getElementById('priceChart').getContext('2d');
  const grd = pCtx.createLinearGradient(0,0,0,175);
  grd.addColorStop(0, up?'rgba(0,217,126,0.22)':'rgba(240,48,74,0.22)');
  grd.addColorStop(1,'rgba(0,0,0,0)');

  priceChartInst = new Chart(pCtx, {
    type:'line',
    data: {
      labels,
      datasets: [
        { label:'Price', data:prices, borderColor:up?'#00d97e':'#f0304a', backgroundColor:grd, fill:true, tension:0.3, pointRadius:0, borderWidth:1.8 },
        { label:'MA 20', data:ma20,   borderColor:'rgba(0,201,224,0.7)', fill:false, tension:0.3, pointRadius:0, borderWidth:1, borderDash:[4,2] },
        { label:'MA 50', data:ma50,   borderColor:'rgba(245,200,66,0.5)', fill:false, tension:0.3, pointRadius:0, borderWidth:1, borderDash:[6,3] },
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false, animation:{duration:500},
      plugins:{
        legend:{display:true, position:'top', labels:{color:'#4d6678', font:{family:'IBM Plex Mono',size:9}, boxWidth:12, padding:12}},
        tooltip:{
          backgroundColor:'#0c1219', borderColor:'#1c2a38', borderWidth:1,
          titleColor:'#ff6b00', bodyColor:'#8fa8be',
          titleFont:{family:'IBM Plex Mono',size:10}, bodyFont:{family:'IBM Plex Mono',size:10},
          callbacks:{label: ctx => ` ₹${ctx.parsed.y.toFixed(2)}`}
        }
      },
      scales:{
        x:{grid:{color:'rgba(28,42,56,0.6)',drawBorder:false}, ticks:{color:'#2a3d4f',font:{family:'IBM Plex Mono',size:8},maxTicksLimit:8}},
        y:{grid:{color:'rgba(28,42,56,0.6)',drawBorder:false}, ticks:{color:'#2a3d4f',font:{family:'IBM Plex Mono',size:8}}, position:'right'}
      },
      interaction:{mode:'index',intersect:false}
    }
  });

  if(volChartInst) volChartInst.destroy();
  const vCtx = document.getElementById('volChart').getContext('2d');
  volChartInst = new Chart(vCtx, {
    type:'bar',
    data:{
      labels,
      datasets:[{
        label:'Volume',
        data:vols,
        backgroundColor: prices.map((_,i)=>i>0&&prices[i]>=prices[i-1]?'rgba(0,217,126,0.55)':'rgba(240,48,74,0.55)'),
        borderWidth:0,
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:300},
      plugins:{legend:{display:false}, tooltip:{backgroundColor:'#0c1219',borderColor:'#1c2a38',borderWidth:1,titleColor:'#ff6b00',bodyColor:'#8fa8be',titleFont:{family:'IBM Plex Mono',size:9},bodyFont:{family:'IBM Plex Mono',size:9}}},
      scales:{
        x:{grid:{display:false},ticks:{display:false}},
        y:{grid:{color:'rgba(28,42,56,0.4)',drawBorder:false},ticks:{color:'#2a3d4f',font:{family:'IBM Plex Mono',size:7}},position:'right'}
      }
    }
  });
}
updateCharts();

// ─────────────────────────────────────────────────
// ORDER BOOK
// ─────────────────────────────────────────────────
function renderOrderBook() {
  const base = livePrice;
  const asks = Array.from({length:5},(_,i)=>({ p:(base+(i+1)*0.60).toFixed(2), q:Math.floor(Math.random()*4000+200), d:Math.floor(Math.random()*65+5) }));
  const bids = Array.from({length:5},(_,i)=>({ p:(base-(i)*0.60).toFixed(2), q:Math.floor(Math.random()*4000+200), d:Math.floor(Math.random()*65+5) }));
  const totalAsk = asks.reduce((a,r)=>a+r.q,0);
  const totalBid = bids.reduce((a,r)=>a+r.q,0);

  let html = `<div class="ob-col-hdr"><span>Qty</span><span style="text-align:center">%</span><span style="text-align:right">ASK ▲</span></div>`;
  html += asks.slice().reverse().map(a=>`<div class="ob-row ask"><div class="ob-depth-bg" style="width:${a.d}%"></div><span>${a.q.toLocaleString()}</span><span style="text-align:center;color:var(--txt2)">${a.d}%</span><span style="text-align:right">₹${a.p}</span></div>`).join('');
  html += `<div class="ob-spread-row"><span class="ob-spread-lbl">Spread</span><span class="ob-spread-val">₹0.60</span><span class="ob-spread-lbl">(0.021%)</span></div>`;
  html += bids.map(b=>`<div class="ob-row bid"><div class="ob-depth-bg" style="width:${b.d}%"></div><span>₹${b.p}</span><span style="text-align:center;color:var(--txt2)">${b.d}%</span><span style="text-align:right">${b.q.toLocaleString()}</span></div>`).join('');
  html += `<div class="ob-col-hdr"><span>BID ▼</span><span style="text-align:center">%</span><span style="text-align:right">Qty</span></div>`;
  html += `<div class="ob-total-row"><span>Total: ${totalBid.toLocaleString()}</span><span style="text-align:center;color:var(--yellow)">${(totalBid/(totalBid+totalAsk)*100).toFixed(0)}% Bid</span><span style="text-align:right">${totalAsk.toLocaleString()}</span></div>`;

  document.getElementById('obWrap').innerHTML = html;
  document.getElementById('obUpdTime').textContent = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
}
renderOrderBook();

// ─────────────────────────────────────────────────
// DELIVERY & CIRCUIT
// ─────────────────────────────────────────────────
function renderDelivery() {
  const s = STOCKS[selIdx];
  const deliv = (45+Math.random()*30).toFixed(1);
  const delivChg = (Math.random()*8-2).toFixed(1);
  document.getElementById('delivWrap').innerHTML = [
    {k:'Delivery %', v:`${deliv}%`, cls: parseFloat(deliv)>55?'up':''},
    {k:"Today's Volume", v:s.vol, cls:''},
    {k:'Deliv. Qty', v:`${(parseFloat(s.vol)*parseFloat(deliv)/100).toFixed(2)}M`, cls:''},
    {k:'Delivery Chg', v:`${parseFloat(delivChg)>0?'+':''}${delivChg}%`, cls:parseFloat(delivChg)>0?'up':'dn'},
  ].map(r=>`<div class="deliv-row"><span class="deliv-k">${r.k}</span><span class="deliv-v ${r.cls}">${r.v}</span></div>`).join('');

  const cktPct = 20;
  const upper = (s.price*(1+cktPct/100)).toFixed(2);
  const lower = (s.price*(1-cktPct/100)).toFixed(2);
  document.getElementById('circuitRow').innerHTML = `
    <div class="circ-cell"><div class="circ-lbl">Upper Circuit (${cktPct}%)</div><div class="circ-val hi">₹${upper}</div></div>
    <div class="circ-cell"><div class="circ-lbl">Lower Circuit (${cktPct}%)</div><div class="circ-val lo">₹${lower}</div></div>
  `;
}
renderDelivery();

// ─────────────────────────────────────────────────
// TECHNICAL INDICATORS
// ─────────────────────────────────────────────────
function renderTech() {
  const buys = TECH_INDS.filter(t=>t.sig==='buy').length;
  const sells = TECH_INDS.filter(t=>t.sig==='sell').length;
  const total = TECH_INDS.length;
  const score = (buys/total);
  const verdict = score > 0.6 ? 'buy' : score < 0.35 ? 'sell' : 'neut';
  const verdictTxt = verdict==='buy'?'STRONG BUY':verdict==='sell'?'STRONG SELL':'NEUTRAL';

  document.getElementById('techMeter').innerHTML = `
    <div class="tm-label">Oscillator Summary (${total} indicators)</div>
    <div class="tm-bar-bg"><div class="tm-bar-fill" style="width:${score*100}%;background:linear-gradient(90deg,var(--green),var(--yellow))"></div></div>
    <div class="tm-labels"><span style="color:var(--red)">SELL (${sells})</span><span>NEUTRAL (${total-buys-sells})</span><span style="color:var(--green)">BUY (${buys})</span></div>
    <div class="tm-verdict ${verdict}">${verdictTxt}</div>
  `;

  document.getElementById('indTable').innerHTML = TECH_INDS.map(t=>`
    <div class="ind-row">
      <span class="ind-nm">${t.nm}</span>
      <span class="ind-vl">${t.vl}</span>
      <span class="ind-sig ${t.sig}">${t.sig==='buy'?'BUY':t.sig==='sell'?'SELL':'HOLD'}</span>
    </div>`).join('');
}
renderTech();

// ─────────────────────────────────────────────────
// SECTOR HEATMAP
// ─────────────────────────────────────────────────
function renderHeatmap() {
  document.getElementById('hmGrid').innerHTML = SECTOR_HM.map(h => {
    const isUp = h.v >= 0;
    const txtColor = isUp ? '#00d97e' : '#f0304a';
    return `<div class="hm-cell" style="background:${h.color}">
      <div class="hm-cell-name" style="color:var(--txt1)">${h.n}</div>
      <div class="hm-cell-val" style="color:${txtColor}">${isUp?'+':''}${h.v.toFixed(2)}%</div>
    </div>`;
  }).join('');
}
renderHeatmap();

// ─────────────────────────────────────────────────
// UI CONTROLS
// ─────────────────────────────────────────────────
function switchNav(btn) {
  document.querySelectorAll('.nav-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}
function setTF(btn) {
  document.querySelectorAll('.tf-btn').forEach(b=>b.classList.remove('act'));
  btn.classList.add('act');
  updateCharts();
}
function setCT(btn) {
  document.querySelectorAll('.ct-btn').forEach(b=>b.classList.remove('act'));
  btn.classList.add('act');
}

// ─────────────────────────────────────────────────
// LIVE PRICE SIMULATION
// ─────────────────────────────────────────────────
setInterval(()=>{
  const s = STOCKS[selIdx];
  const delta = (Math.random()-0.487) * livePrice * 0.0006;
  livePrice = Math.max(s.l52*0.98, Math.min(s.h52*1.02, livePrice+delta));
  const ltpEl = document.getElementById('sLTP');
  if(ltpEl) {
    ltpEl.textContent = `₹${livePrice.toLocaleString('en-IN',{minimumFractionDigits:2})}`;
    ltpEl.classList.remove('price-flash');
    void ltpEl.offsetWidth;
    ltpEl.classList.add('price-flash');
  }
  // update wl price for selected
  const wlPrcEl = document.querySelector(`#wli-${selIdx} .wl-prc`);
  if(wlPrcEl) wlPrcEl.textContent = `₹${livePrice.toLocaleString('en-IN',{minimumFractionDigits:2})}`;
}, 1800);

// Refresh order book every 2.5s
setInterval(renderOrderBook, 2500);

// Initial index simulation
setInterval(()=>{
  const el = document.getElementById('nifty50val');
  if(el) {
    const curr = parseFloat(el.textContent.replace(/,/g,''));
    el.textContent = (curr+(Math.random()-0.48)*4).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
  }
},3000);

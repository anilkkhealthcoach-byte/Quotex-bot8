'use strict';

const PAIRS = [
  { group: 'Forex Major', market: 'Forex', label: 'EUR/USD', symbol: 'EUR/USD' },
  { group: 'Forex Major', market: 'Forex', label: 'GBP/USD', symbol: 'GBP/USD' },
  { group: 'Forex Major', market: 'Forex', label: 'USD/JPY', symbol: 'USD/JPY' },
  { group: 'Forex Major', market: 'Forex', label: 'USD/CHF', symbol: 'USD/CHF' },
  { group: 'Forex Major', market: 'Forex', label: 'AUD/USD', symbol: 'AUD/USD' },
  { group: 'Forex Major', market: 'Forex', label: 'NZD/USD', symbol: 'NZD/USD' },
  { group: 'Forex Major', market: 'Forex', label: 'USD/CAD', symbol: 'USD/CAD' },

  { group: 'Forex Cross', market: 'Forex', label: 'EUR/JPY', symbol: 'EUR/JPY' },
  { group: 'Forex Cross', market: 'Forex', label: 'GBP/JPY', symbol: 'GBP/JPY' },
  { group: 'Forex Cross', market: 'Forex', label: 'EUR/GBP', symbol: 'EUR/GBP' },
  { group: 'Forex Cross', market: 'Forex', label: 'EUR/AUD', symbol: 'EUR/AUD' },
  { group: 'Forex Cross', market: 'Forex', label: 'GBP/AUD', symbol: 'GBP/AUD' },
  { group: 'Forex Cross', market: 'Forex', label: 'AUD/JPY', symbol: 'AUD/JPY' },
  { group: 'Forex Cross', market: 'Forex', label: 'CAD/JPY', symbol: 'CAD/JPY' },
  { group: 'Forex Cross', market: 'Forex', label: 'CHF/JPY', symbol: 'CHF/JPY' },
  { group: 'Forex Cross', market: 'Forex', label: 'NZD/JPY', symbol: 'NZD/JPY' },

  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'EUR/USD OTC', symbol: 'EUR/USD', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'GBP/USD OTC', symbol: 'GBP/USD', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'USD/JPY OTC', symbol: 'USD/JPY', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'AUD/USD OTC', symbol: 'AUD/USD', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'USD/CAD OTC', symbol: 'USD/CAD', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'EUR/JPY OTC', symbol: 'EUR/JPY', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'GBP/JPY OTC', symbol: 'GBP/JPY', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'EUR/GBP OTC', symbol: 'EUR/GBP', otc: true },
  { group: 'OTC Mirror', market: 'OTC Mirror', label: 'XAU/USD OTC', symbol: 'XAU/USD', otc: true },

  { group: 'Crypto', market: 'Crypto', label: 'BTC/USD', symbol: 'BTC/USD' },
  { group: 'Crypto', market: 'Crypto', label: 'ETH/USD', symbol: 'ETH/USD' },
  { group: 'Crypto', market: 'Crypto', label: 'LTC/USD', symbol: 'LTC/USD' },
  { group: 'Crypto', market: 'Crypto', label: 'XRP/USD', symbol: 'XRP/USD' },
  { group: 'Crypto', market: 'Crypto', label: 'SOL/USD', symbol: 'SOL/USD' },
  { group: 'Crypto', market: 'Crypto', label: 'BNB/USD', symbol: 'BNB/USD' },

  { group: 'Metals', market: 'Metal', label: 'XAU/USD', symbol: 'XAU/USD' },
  { group: 'Metals', market: 'Metal', label: 'XAG/USD', symbol: 'XAG/USD' },

  { group: 'Commodities / Index placeholders', market: 'Index/CFD', label: 'US100', symbol: 'US100' },
  { group: 'Commodities / Index placeholders', market: 'Index/CFD', label: 'US30', symbol: 'US30' },
  { group: 'Commodities / Index placeholders', market: 'Index/CFD', label: 'SPX500', symbol: 'SPX500' },
  { group: 'Commodities / Index placeholders', market: 'Index/CFD', label: 'UK100', symbol: 'UK100' },
  { group: 'Commodities / Index placeholders', market: 'Index/CFD', label: 'GER40', symbol: 'GER40' }
];

const EXPIRIES = [
  ['5 sec', 5], ['10 sec', 10], ['15 sec', 15], ['30 sec', 30], ['1 minute', 60],
  ['2 minutes', 120], ['3 minutes', 180], ['5 minutes', 300], ['10 minutes', 600], ['15 minutes', 900]
];
const TIMINGS = [
  ['Current candle instant', 0, 'CURRENT'], ['Next candle open', 60, 'NEXT'], ['After 15 sec', 15, 'FUTURE'],
  ['After 30 sec', 30, 'FUTURE'], ['After 45 sec', 45, 'FUTURE'], ['After 1 minute', 60, 'FUTURE'],
  ['After 2 minutes', 120, 'FUTURE'], ['After 3 minutes', 180, 'FUTURE'], ['After 5 minutes', 300, 'FUTURE']
];
const THRESHOLDS = [60, 65, 70, 75, 80];
const SCAN_INTERVALS = [['15 sec', 15], ['30 sec', 30], ['60 sec', 60], ['2 min', 120], ['5 min', 300]];

const SAFE_PRIORITY_LABELS = new Set(['EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'EUR/JPY', 'GBP/JPY']);
const TWELVE_SAFE_SYMBOLS = new Set([
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'NZD/USD', 'USD/CAD',
  'EUR/JPY', 'GBP/JPY', 'EUR/GBP', 'EUR/AUD', 'GBP/AUD', 'AUD/JPY', 'CAD/JPY', 'CHF/JPY', 'NZD/JPY',
  'XAU/USD', 'XAG/USD', 'BTC/USD', 'ETH/USD'
]);
const UNSUPPORTED_PLACEHOLDER_MARKETS = new Set(['Index/CFD']);
const FAILED_PAIR_COOLDOWN_MS = 5 * 60 * 1000;
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;

const state = {
  session: false,
  autoScan: false,
  scanning: false,
  riskPaused: false,
  currentSignal: null,
  activeSignals: [],
  candles: [],
  hiddenCount: 0,
  errorCount: 0,
  scannedCount: 0,
  totalToScan: 0,
  lastScanTime: null,
  nextScanAt: null,
  apiKeyConfigured: false,
  entryLeft: 0,
  expiryLeft: 0,
  stats: { signals: 0, wins: 0, losses: 0, skipped: 0, streak: 0 },
  journal: [],
  history: [],
  bestAlarmEnabled: true,
  alarmThreshold: 70,
  lastAlarmKey: '',
  lastAlarmAt: 0,
  requestTimestamps: [],
  failedCooldowns: {},
  failedReasons: {},
  unsupportedFilteredCount: 0,
  cooldownFilteredCount: 0,
  rateLimitPauseUntil: null,
  rateLimitHits: 0
};

let alarmAudioContext = null;
let clockTimer = null;
let autoScanTimer = null;
let currentJournalId = null;

const $ = (id) => document.getElementById(id);
const now = () => Date.now();
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const escapeHtml = (str) => String(str ?? '').replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));

function selectedExpirySeconds() { return Number($('expirySelect').value || 60); }
function selectedExpiryLabel() { return $('expirySelect').selectedOptions[0]?.textContent || '1 minute'; }
function selectedTiming() {
  const option = $('timingSelect').selectedOptions[0];
  const matched = TIMINGS.find((t) => String(t[1]) === $('timingSelect').value && t[0] === option?.textContent);
  return matched || TIMINGS[0];
}
function selectedTimingLabel() { return $('timingSelect').selectedOptions[0]?.textContent || 'Current candle instant'; }
function selectedThreshold() { return Number($('thresholdSelect').value || 70); }
function selectedDataSource() { return $('dataSource').value; }
function freePlanMode() { return $('freePlanModeSelect')?.value || 'safe8'; }
function isFreePlanSafeMode() { return freePlanMode() !== 'off'; }
function selectedScanUniverse() { return $('scanUniverseSelect')?.value || 'priority'; }
function selectedMaxApiCalls() { return Number($('maxApiCallsSelect')?.value || (isFreePlanSafeMode() ? 8 : 999)); }
function selectedRequestDelay() {
  const raw = Number($('requestDelaySelect')?.value || 550);
  return isFreePlanSafeMode() ? Math.max(raw, 8000) : raw;
}
function cooldownKey(pair) { return `${pair.label}|${pair.symbol}`; }
function cooldownLeftMs(pair) { return Math.max(0, (state.failedCooldowns[cooldownKey(pair)] || 0) - now()); }
function isLikelySupportedByTwelve(pair) {
  if (pair.custom) return true;
  if (UNSUPPORTED_PLACEHOLDER_MARKETS.has(pair.market)) return false;
  return TWELVE_SAFE_SYMBOLS.has(pair.symbol);
}
function secondsLeft(msUntil) { return Math.max(0, Math.ceil(msUntil / 1000)); }
function pruneApiWindow() {
  const cutoff = now() - 60000;
  state.requestTimestamps = state.requestTimestamps.filter((t) => t > cutoff);
}
function currentApiWindowCount() { pruneApiWindow(); return state.requestTimestamps.length; }
function rateLimitBlockedMs() { return Math.max(0, (state.rateLimitPauseUntil || 0) - now()); }
function selectedPair() {
  const custom = $('customSymbol').value.trim().toUpperCase();
  if (custom) return { group: 'Custom', market: 'Custom', label: `${custom} custom`, symbol: custom, custom: true };
  const idx = Number($('pairSelect').value || 0);
  return PAIRS[idx] || PAIRS[0];
}
function pairListForScan() {
  const custom = $('customSymbol').value.trim().toUpperCase();
  const universe = selectedScanUniverse();
  let list = [...PAIRS];
  if (custom) list.unshift({ group: 'Custom', market: 'Custom', label: `${custom} custom`, symbol: custom, custom: true });

  state.unsupportedFilteredCount = 0;
  state.cooldownFilteredCount = 0;

  if (universe === 'priority') {
    list = list.filter((p) => p.custom || SAFE_PRIORITY_LABELS.has(p.label));
  } else if (universe === 'supported') {
    const before = list.length;
    list = list.filter((p) => p.custom || isLikelySupportedByTwelve(p));
    state.unsupportedFilteredCount = before - list.length;
  } else if (isFreePlanSafeMode()) {
    const before = list.length;
    list = list.filter((p) => p.custom || isLikelySupportedByTwelve(p));
    state.unsupportedFilteredCount = before - list.length;
  }

  const nowMs = now();
  const beforeCooldown = list.length;
  list = list.filter((p) => (state.failedCooldowns[cooldownKey(p)] || 0) <= nowMs);
  state.cooldownFilteredCount = beforeCooldown - list.length;

  const seen = new Set();
  return list.filter((p) => {
    const key = isFreePlanSafeMode() ? p.symbol : `${p.label}|${p.symbol}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function populateControls() {
  const pairSelect = $('pairSelect');
  pairSelect.innerHTML = '';
  const groups = new Map();
  PAIRS.forEach((pair, index) => {
    if (!groups.has(pair.group)) {
      const group = document.createElement('optgroup');
      group.label = pair.group;
      groups.set(pair.group, group);
      pairSelect.appendChild(group);
    }
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = `${pair.label}  →  ${pair.symbol}`;
    groups.get(pair.group).appendChild(option);
  });

  $('expirySelect').innerHTML = EXPIRIES.map(([label, value]) => `<option value="${value}"${value === 60 ? ' selected' : ''}>${label}</option>`).join('');
  $('timingSelect').innerHTML = TIMINGS.map(([label, value], i) => `<option value="${value}"${i === 0 ? ' selected' : ''}>${label}</option>`).join('');
  $('thresholdSelect').innerHTML = THRESHOLDS.map((v) => `<option value="${v}"${v === 70 ? ' selected' : ''}>${v}%</option>`).join('');
  $('scanIntervalSelect').innerHTML = SCAN_INTERVALS.map(([label, value]) => `<option value="${value}"${value === 300 ? ' selected' : ''}>${label}</option>`).join('');

  // Secure Vercel build: API key is read server-side from TWELVEDATA_API_KEY.
  // Do not preload or expose keys in the browser.
}

async function loadKeyStatus() {
  try {
    const res = await fetch('/api/key-status');
    const data = await res.json();
    state.apiKeyConfigured = !!data.configured;
    $('keyStatus').textContent = data.configured ? `Server API key configured: ${data.masked}. Input key is not required.` : 'Server API key missing. On Vercel set TWELVEDATA_API_KEY in Environment Variables, then Redeploy.';
  } catch (_) {
    $('keyStatus').textContent = 'Key status unavailable. On Vercel set TWELVEDATA_API_KEY in Environment Variables.';
  }
}

function bindEvents() {
  $('startSessionBtn').addEventListener('click', startSession);
  $('pauseSessionBtn').addEventListener('click', pauseSession);
  $('scanAllBtn').addEventListener('click', () => scanAllPairs(false));
  $('autoScanBtn').addEventListener('click', toggleAutoScan);
  $('pauseScannerBtn').addEventListener('click', pauseScanner);
  $('clearSignalsBtn').addEventListener('click', clearSignals);
  $('bestAlarmBtn').addEventListener('click', toggleBestAlarm);
  $('testAlarmBtn').addEventListener('click', () => triggerBestSignalAlarm(state.currentSignal || state.activeSignals[0] || makeTestAlarmSignal(), true));
  $('alarmThresholdSelect').addEventListener('change', () => { state.alarmThreshold = Number($('alarmThresholdSelect').value || 70); renderAlarmStatus(); });
  $('useBestBtn').addEventListener('click', useBestSignal);
  $('generateSingleBtn').addEventListener('click', generateSelectedPair);
  $('clearCurrentBtn').addEventListener('click', clearCurrentSignal);
  $('testDataBtn').addEventListener('click', testData);
  $('saveKeyBtn').addEventListener('click', saveKey);
  $('clearKeyBtn').addEventListener('click', clearKey);
  $('markWinBtn').addEventListener('click', () => markResult('WIN'));
  $('markLossBtn').addEventListener('click', () => markResult('LOSS'));
  $('markSkippedBtn').addEventListener('click', () => markResult('SKIPPED'));
  $('undoBtn').addEventListener('click', undoLast);
  ['dataSource', 'pairSelect', 'customSymbol', 'expirySelect', 'timingSelect', 'thresholdSelect', 'scanIntervalSelect', 'freePlanModeSelect', 'scanUniverseSelect', 'maxApiCallsSelect', 'batchSizeSelect', 'requestDelaySelect'].forEach((id) => {
    $(id).addEventListener('change', render);
    $(id).addEventListener('input', render);
  });
}

function startSession() {
  state.session = true;
  state.riskPaused = false;
  render();
  notify('Session started. Scanner and manual signals are ready.');
}

function pauseSession() {
  state.session = false;
  pauseScanner();
  render();
  notify('Session paused.');
}

function pauseScanner() {
  state.autoScan = false;
  clearInterval(autoScanTimer);
  autoScanTimer = null;
  state.nextScanAt = null;
  render();
}

function resetSession() {
  pauseScanner();
  state.session = false;
  state.scanning = false;
  state.riskPaused = false;
  state.currentSignal = null;
  state.activeSignals = [];
  state.candles = [];
  state.hiddenCount = 0;
  state.errorCount = 0;
  state.scannedCount = 0;
  state.totalToScan = 0;
  state.lastScanTime = null;
  state.nextScanAt = null;
  state.entryLeft = 0;
  state.expiryLeft = 0;
  state.stats = { signals: 0, wins: 0, losses: 0, skipped: 0, streak: 0 };
  state.journal = [];
  state.history = [];
  currentJournalId = null;
  state.lastAlarmKey = '';
  state.lastAlarmAt = 0;
  state.requestTimestamps = [];
  state.failedCooldowns = {};
  state.failedReasons = {};
  state.unsupportedFilteredCount = 0;
  state.cooldownFilteredCount = 0;
  state.rateLimitPauseUntil = null;
  state.rateLimitHits = 0;
  render();
}

function clearSignals() {
  state.activeSignals = [];
  state.hiddenCount = 0;
  state.errorCount = 0;
  state.scannedCount = 0;
  state.totalToScan = 0;
  render();
  notify('Active signals cleared.');
}

function clearCurrentSignal() {
  state.currentSignal = null;
  state.entryLeft = 0;
  state.expiryLeft = 0;
  currentJournalId = null;
  render();
  notify('Current main signal cleared.');
}

function toggleAutoScan() {
  if (!state.session) return notify('Start Session first.');
  if (state.riskPaused) return notify('Risk Guard paused the session. Reset after review.');
  state.autoScan = !state.autoScan;
  clearInterval(autoScanTimer);
  if (state.autoScan) {
    scanAllPairs(true);
    const intervalMs = Number($('scanIntervalSelect').value || 30) * 1000;
    state.nextScanAt = now() + intervalMs;
    autoScanTimer = setInterval(() => {
      if (!state.scanning && state.autoScan && state.session && !state.riskPaused) {
        scanAllPairs(true);
      }
    }, intervalMs);
    notify('Auto Scan started. Only UP/DOWN valid signals will be visible.');
  } else {
    state.nextScanAt = null;
    notify('Auto Scan stopped.');
  }
  render();
}

async function saveKey() {
  const key = $('apiKey').value.trim();
  if (!key) {
    $('keyStatus').textContent = 'For Vercel upload: set TWELVEDATA_API_KEY in Project Settings → Environment Variables, then Redeploy.';
    return notify('Set TWELVEDATA_API_KEY in Vercel Environment Variables.');
  }
  try {
    const res = await fetch('/api/save-key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) });
    const data = await res.json();
    $('keyStatus').textContent = data.message || (data.ok ? 'API key saved to local server file.' : 'Online secure deploy cannot save key from browser.');
    notify(data.ok ? 'Twelve Data key saved on local server.' : 'For Vercel, use Environment Variables instead of browser save.');
  } catch (_) {
    $('keyStatus').textContent = 'Save endpoint unavailable. For Vercel, set TWELVEDATA_API_KEY in Environment Variables.';
    notify('For Vercel, set TWELVEDATA_API_KEY in Environment Variables.');
  }
}

async function clearKey() {
  $('apiKey').value = '';
  try { await fetch('/api/clear-key', { method: 'POST' }); } catch (_) {}
  await loadKeyStatus();
  notify('Browser input cleared. Vercel Environment Variable must be removed from dashboard if needed.');
}

async function testData() {
  try {
    const candles = await fetchCandlesForPair(selectedPair());
    if (!candles.length) throw new Error('No candles returned.');
    notify(`Data OK: ${candles.length} candles received for ${selectedPair().symbol}.`);
    state.candles = candles;
    drawChart(candles, null);
  } catch (err) {
    notify(`Data test failed: ${err.message}`);
  }
}

async function generateSelectedPair() {
  if (!state.session) return notify('Start Session first.');
  if (state.riskPaused) return notify('Risk Guard paused the session.');
  try {
    const pair = selectedPair();
    const candles = await fetchCandlesForPair(pair);
    const signal = analyzeCandles(candles, pair, true);
    state.candles = candles;
    state.stats.signals += 1;
    if (signal.direction === 'UP' || signal.direction === 'DOWN') {
      registerActiveSignal(signal);
      setMainSignal(signal, false);
      notify(`${signal.direction} signal generated for ${signal.label}.`);
    } else {
      setMainSignal(signal, false);
      notify(`WAIT for ${signal.label}: ${signal.status}.`);
    }
    render();
  } catch (err) {
    notify(`Signal failed: ${err.message}`);
  }
}

async function scanAllPairs(fromAuto) {
  if (!state.session) return notify('Start Session first.');
  if (state.riskPaused) return notify('Risk Guard paused the session.');
  if (state.scanning) return notify('Scanner is already running.');
  if (selectedDataSource() === 'quotex_locked') return notify('Quotex Official API mode is locked. Use Twelve Data or Mock mode.');
  if (rateLimitBlockedMs() > 0) return notify(`Free API Safe Mode pause active. Wait ${secondsLeft(rateLimitBlockedMs())}s before scanning again.`);

  const pairs = pairListForScan();
  if (!pairs.length) {
    renderScanProgress();
    return notify('No pairs available to scan. Change Scan Universe or wait for failed-pair cooldown.');
  }

  const threshold = selectedThreshold();
  const batchSize = isFreePlanSafeMode() ? 1 : Number($('batchSizeSelect').value || 2);
  const delay = selectedRequestDelay();
  let stoppedByRateLimit = false;

  state.scanning = true;
  state.scannedCount = 0;
  state.totalToScan = pairs.length;
  state.hiddenCount = 0;
  state.errorCount = 0;
  expireOldSignals();
  render();

  const startMsg = fromAuto ? 'Auto scan running...' : 'Scanning all pairs...';
  const safeMsg = isFreePlanSafeMode() ? `Free Plan Safe Mode: max ${selectedMaxApiCalls()} API calls/min, 1-by-1 scanning.` : 'Advanced mode: faster scan may use many API credits.';
  notify(`${startMsg} ${safeMsg}`);

  for (let i = 0; i < pairs.length; i += batchSize) {
    const batch = pairs.slice(i, i + batchSize);
    for (const pair of batch) {
      try {
        const candles = await fetchCandlesForPair(pair);
        const signal = analyzeCandles(candles, pair, false);
        state.scannedCount += 1;
        if ((signal.direction === 'UP' || signal.direction === 'DOWN') && signal.confidence >= threshold) {
          registerActiveSignal(signal);
        } else {
          state.hiddenCount += 1;
        }
      } catch (err) {
        state.scannedCount += 1;
        state.errorCount += 1;
        const msg = err?.message || String(err);
        state.failedCooldowns[cooldownKey(pair)] = now() + FAILED_PAIR_COOLDOWN_MS;
        state.failedReasons[cooldownKey(pair)] = msg.slice(0, 140);
        if (isRateLimitError(msg) || isAuthKeyError(msg)) {
          state.rateLimitHits += 1;
          state.rateLimitPauseUntil = now() + RATE_LIMIT_COOLDOWN_MS;
          stoppedByRateLimit = true;
          pauseScanner();
          notify(isAuthKeyError(msg) ? 'API key/auth error. Scanner paused. Check or regenerate Twelve Data API key.' : 'Twelve Data rate/credit limit hit. Scanner auto-paused for 5 minutes.');
          break;
        }
      }
      renderScanProgress();
      if (stoppedByRateLimit) break;
      await sleep(delay);
    }
    if (stoppedByRateLimit) break;
  }

  state.scanning = false;
  state.lastScanTime = new Date();
  state.stats.signals += state.activeSignals.length;
  chooseBestSignal();
  if (state.autoScan && !stoppedByRateLimit) state.nextScanAt = now() + Number($('scanIntervalSelect').value || 300) * 1000;
  render();
  notify(`Scan complete. ${state.activeSignals.length} visible, ${state.hiddenCount} hidden, ${state.errorCount} skipped/API failed. ${isFreePlanSafeMode() ? 'Safe Mode kept requests under the selected limit.' : ''}`);
}


function isRateLimitError(message) {
  return /rate|limit|credit|credits|minute|too many|429|exceed|quota/i.test(String(message || ''));
}
function isAuthKeyError(message) {
  return /apikey|api key|invalid key|invalid apikey|missing twelve data api key|unauthorized|forbidden/i.test(String(message || ''));
}
async function waitForApiCredit() {
  if (selectedDataSource() !== 'twelve' || !isFreePlanSafeMode()) return;
  if (rateLimitBlockedMs() > 0) {
    throw new Error(`RATE_LIMIT_COOLDOWN: wait ${secondsLeft(rateLimitBlockedMs())}s`);
  }
  const maxCalls = selectedMaxApiCalls();
  pruneApiWindow();
  while (state.requestTimestamps.length >= maxCalls) {
    const waitMs = Math.max(1000, state.requestTimestamps[0] + 61000 - now());
    state.rateLimitPauseUntil = now() + waitMs;
    renderScanProgress();
    await sleep(waitMs);
    state.rateLimitPauseUntil = null;
    pruneApiWindow();
  }
  state.requestTimestamps.push(now());
  renderScanProgress();
}

async function fetchCandlesForPair(pair) {
  const source = selectedDataSource();
  if (source === 'quotex_locked') {
    throw new Error('Quotex official API mode requires official authorized endpoint/key.');
  }
  if (source === 'mock') return makeMockCandles(pair.symbol);

  await waitForApiCredit();
  // Secure proxy call: the Twelve Data API key stays on the server/Vercel env.
  const url = `/api/twelvedata?symbol=${encodeURIComponent(pair.symbol)}&interval=1min&outputsize=90`;
  const res = await fetch(url);
  let data;
  try { data = await res.json(); } catch (_) { throw new Error('Invalid data response.'); }
  if (!res.ok || data.status === 'error' || data.code) throw new Error(data.message || `Data provider error (${res.status}).`);
  if (!Array.isArray(data.values) || data.values.length < 35) throw new Error('Not enough candle data.');
  return data.values.map((v) => ({
    time: v.datetime,
    open: Number(v.open),
    high: Number(v.high),
    low: Number(v.low),
    close: Number(v.close),
    volume: Number(v.volume || 0)
  })).filter((c) => Number.isFinite(c.close) && Number.isFinite(c.open)).reverse();
}

function makeMockCandles(symbol) {
  let price = 1.1;
  if (symbol.includes('JPY')) price = 155;
  if (symbol.includes('BTC')) price = 65000;
  if (symbol.includes('ETH')) price = 3500;
  if (symbol.includes('SOL')) price = 155;
  if (symbol.includes('BNB')) price = 610;
  if (symbol.includes('XAU')) price = 2350;
  if (symbol.includes('XAG')) price = 30;
  if (['US100', 'US30', 'SPX500', 'UK100', 'GER40'].includes(symbol)) price = symbol === 'US30' ? 39000 : symbol === 'SPX500' ? 5500 : 17500;
  const direction = Math.random() > 0.5 ? 1 : -1;
  const out = [];
  for (let i = 0; i < 90; i++) {
    const scale = price > 1000 ? price * 0.00075 : price * 0.0007;
    const drift = (Math.random() - 0.46 + direction * 0.04) * scale;
    const open = price;
    const close = price + drift;
    const extra = Math.abs(drift) * random(1, 3) + Math.random() * scale;
    const high = Math.max(open, close) + extra * 0.55;
    const low = Math.min(open, close) - extra * 0.55;
    out.push({ time: new Date(Date.now() - (90 - i) * 60000).toISOString().slice(0, 19).replace('T', ' '), open, high, low, close, volume: random(100, 4000) });
    price = close;
  }
  return out;
}

function ema(values, period) {
  if (!values.length) return [];
  const k = 2 / (period + 1);
  let current = values[0];
  return values.map((value) => {
    current = value * k + current * (1 - k);
    return current;
  });
}

function rsi(values, period = 14) {
  if (values.length <= period + 1) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = 1; i <= period; i += 1) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  let avgGain = gains / period;
  let avgLoss = losses / period;
  for (let i = period + 1; i < values.length; i += 1) {
    const diff = values[i] - values[i - 1];
    avgGain = (avgGain * (period - 1) + Math.max(diff, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-diff, 0)) / period;
  }
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

function analyzeCandles(candles, pair, allowWaitVisible) {
  if (!Array.isArray(candles) || candles.length < 35) throw new Error('Insufficient candles for EMA/RSI.');

  const closes = candles.map((c) => c.close);
  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2];
  const ema9 = ema(closes, 9).at(-1);
  const ema21 = ema(closes, 21).at(-1);
  const rsiNow = rsi(closes, 14);
  const rsiPrev = rsi(closes.slice(0, -1), 14);
  const candleRange = Math.max(0.00000001, last.high - last.low);
  const body = last.close - last.open;
  const bodyPct = Math.abs(body) / candleRange * 100;
  const pressure = body / candleRange;
  const ranges = candles.slice(-20).map((c) => Math.max(0.00000001, c.high - c.low));
  const avgRange = ranges.reduce((a, b) => a + b, 0) / ranges.length;
  const prevRange = Math.max(0.00000001, prev.high - prev.low);
  const momentum = (last.close - prev.close) / avgRange;
  const trendSpread = (ema9 - ema21) / avgRange;
  const candleAge = new Date().getSeconds();
  const expiry = selectedExpirySeconds();
  const timing = selectedTiming();
  const timingDelay = timing[1];
  const timingKind = timing[2];
  const threshold = selectedThreshold();

  const bullishTrend = ema9 > ema21;
  const bearishTrend = ema9 < ema21;
  const rsiRecovering = rsiNow > 50 || (rsiNow > rsiPrev && rsiNow > 45);
  const rsiFalling = rsiNow < 50 || (rsiNow < rsiPrev && rsiNow < 55);
  const bullishPressure = pressure > 0.08;
  const bearishPressure = pressure < -0.08;
  const overextended = candleRange > avgRange * 1.8 || bodyPct > 86 || prevRange > avgRange * 2.15;
  const lateEntry = timingKind === 'CURRENT' && candleAge > 42;
  const sideways = Math.abs(trendSpread) < 0.11 && Math.abs(momentum) < 0.18;

  let baseDirection = 'WAIT';
  if (bullishTrend && rsiRecovering && bullishPressure) baseDirection = 'UP';
  if (bearishTrend && rsiFalling && bearishPressure) baseDirection = 'DOWN';

  const trendScore = clamp(Math.round(50 + trendSpread * 24), 0, 100);
  const pressureScore = clamp(Math.round(50 + pressure * 80), 0, 100);
  const momentumScore = clamp(Math.round(50 + momentum * 18), 0, 100);
  let confidence = 45;
  confidence += Math.abs(trendScore - 50) * 0.72;
  confidence += Math.abs(rsiNow - 50) * 0.7;
  confidence += Math.abs(pressureScore - 50) * 0.55;
  confidence += Math.abs(momentumScore - 50) * 0.35;
  if ((baseDirection === 'UP' && rsiNow > rsiPrev) || (baseDirection === 'DOWN' && rsiNow < rsiPrev)) confidence += 5;
  if (timingKind === 'NEXT') confidence -= 2;
  if (timingKind === 'FUTURE') confidence -= 4;
  if (overextended) confidence -= 18;
  if (lateEntry) confidence -= 16;
  if (sideways) confidence -= 10;
  confidence = clamp(Math.round(confidence), 35, 94);

  let direction = baseDirection;
  const reasons = [];
  const blockers = [];
  if (direction === 'UP') {
    reasons.push('EMA 9 > EMA 21', 'RSI recovery/above 50', 'Bullish candle pressure');
  } else if (direction === 'DOWN') {
    reasons.push('EMA 9 < EMA 21', 'RSI falling/below 50', 'Bearish candle pressure');
  } else {
    blockers.push('EMA/RSI/candle do not agree');
  }
  if (lateEntry) blockers.push('Late entry blocked');
  if (overextended) blockers.push('Overextended candle');
  if (sideways) blockers.push('Sideways market');
  if (confidence < threshold) blockers.push(`Confidence below ${threshold}%`);

  if (timingKind === 'CURRENT') reasons.push('Current candle timing');
  if (timingKind === 'NEXT') reasons.push('Prepare for next candle');
  if (timingKind === 'FUTURE') reasons.push('Future Timing Bias');
  if (pair.otc) reasons.push('OTC mirror uses standard market data');

  if (lateEntry || overextended || sideways || confidence < threshold || direction === 'WAIT') direction = 'WAIT';

  const entryWindow = direction === 'WAIT' ? 0 : computeEntryWindow(timingKind, timingDelay, candleAge);
  const status = direction === 'WAIT'
    ? (lateEntry ? 'LATE ENTRY BLOCKED' : overextended ? 'OVEREXTENDED CANDLE' : sideways ? 'SIDEWAYS / WAIT' : confidence < threshold ? 'LOW CONFIDENCE' : 'WAIT FOR CONFIRMATION')
    : (timingKind === 'CURRENT' ? 'FRESH ENTRY' : timingKind === 'NEXT' ? 'PREPARE FOR NEXT CANDLE' : 'FUTURE TIMING BIAS');

  const visibleReasons = direction === 'WAIT' ? [...blockers, ...reasons].slice(0, 5) : reasons.slice(0, 5);
  const explain = makeExplanation(direction, pair, confidence, timingKind, entryWindow, visibleReasons);
  const id = `${pair.label}-${pair.symbol}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    label: pair.label,
    symbol: pair.symbol,
    market: pair.market,
    group: pair.group,
    isOtc: !!pair.otc,
    direction,
    confidence,
    price: last.close,
    time: last.time,
    source: selectedDataSource() === 'twelve' ? 'Real Twelve Data' : 'Mock Demo Data',
    expiry,
    expiryLabel: selectedExpiryLabel(),
    timingLabel: selectedTimingLabel(),
    timingKind,
    timingDelay,
    entryWindow,
    candleAge,
    status,
    reasons: visibleReasons,
    blockers,
    trendScore,
    rsi: Math.round(rsiNow),
    rsiPrev: Math.round(rsiPrev),
    bodyPct: Math.round(bodyPct),
    pressureScore,
    momentumScore,
    overextended,
    lateEntry,
    sideways,
    scoreRank: rankSignal(confidence, candleAge, overextended, bullishTrend || bearishTrend, timingKind),
    expiresAt: now() + Math.max(10, Math.min(expiry, 120)) * 1000,
    candles,
    explain,
    allowWaitVisible
  };
}

function computeEntryWindow(kind, delay, candleAge) {
  if (kind === 'CURRENT') return Math.max(3, Math.min(15, 22 - Math.floor(candleAge / 3)));
  if (kind === 'NEXT') return Math.max(4, 60 - candleAge);
  return Math.max(5, delay);
}

function rankSignal(confidence, candleAge, overextended, aligned, kind) {
  let score = confidence;
  score += Math.max(0, 20 - candleAge) * 0.35;
  if (kind === 'CURRENT') score += 4;
  if (kind === 'NEXT') score += 2;
  if (overextended) score -= 25;
  if (aligned) score += 4;
  return Math.round(score);
}

function makeExplanation(direction, pair, confidence, timingKind, entryWindow, reasons) {
  if (direction === 'UP') {
    return `${pair.label} UP signal detected with ${confidence}% confidence. ${timingKind === 'CURRENT' ? `Entry is valid for about ${entryWindow}s only.` : timingKind === 'NEXT' ? 'Prepare for the next candle open; do not chase the current candle.' : 'This is a future timing bias; wait for the selected timing window.'}`;
  }
  if (direction === 'DOWN') {
    return `${pair.label} DOWN signal detected with ${confidence}% confidence. ${timingKind === 'CURRENT' ? `Entry is valid for about ${entryWindow}s only.` : timingKind === 'NEXT' ? 'Prepare for the next candle open; do not chase the current candle.' : 'This is a future timing bias; wait for the selected timing window.'}`;
  }
  return `WAIT. Hidden from Active Signals Board because: ${reasons.join(', ') || 'no clean signal'}.`;
}

function registerActiveSignal(signal) {
  if (!(signal.direction === 'UP' || signal.direction === 'DOWN')) return;
  if (signal.confidence < selectedThreshold()) return;
  const filtered = state.activeSignals.filter((s) => s.label !== signal.label);
  filtered.push(signal);
  state.activeSignals = filtered.filter((s) => s.expiresAt > now()).sort((a, b) => b.scoreRank - a.scoreRank).slice(0, 60);
}

function expireOldSignals() {
  const before = state.activeSignals.length;
  state.activeSignals = state.activeSignals.filter((s) => s.expiresAt > now());
  return before - state.activeSignals.length;
}

function chooseBestSignal() {
  expireOldSignals();
  if (!state.activeSignals.length) return;
  const best = getBestActiveSignal();
  setMainSignal(best, false);
  triggerBestSignalAlarm(best, false);
}

function getBestActiveSignal() {
  return [...state.activeSignals].sort((a, b) => b.scoreRank - a.scoreRank || b.confidence - a.confidence)[0];
}

function setMainSignal(signal, startManual) {
  state.currentSignal = signal;
  state.candles = signal.candles || [];
  state.entryLeft = signal.entryWindow || 0;
  state.expiryLeft = signal.expiry || 0;
  if (startManual) addPendingJournal(signal);
  drawChart(state.candles, signal);
  render();
}

function useBestSignal() {
  if (!state.activeSignals.length) return notify('No active UP/DOWN signal visible right now.');
  const best = getBestActiveSignal();
  setMainSignal(best, true);
  notify(`Use Best Signal: ${best.label} ${best.direction}. Place manually only.`);
}

function useSignalById(id) {
  const signal = state.activeSignals.find((s) => s.id === id);
  if (!signal) return notify('Signal expired or removed.');
  if (signal.expiresAt <= now()) {
    expireOldSignals();
    render();
    return notify('Signal expired. Wait for a fresh scan.');
  }
  setMainSignal(signal, true);
  notify(`Loaded ${signal.label} ${signal.direction}. Place ${signal.direction} manually.`);
}


function makeTestAlarmSignal() {
  return {
    id: `TEST-${Date.now()}`,
    label: 'EUR/USD TEST',
    symbol: 'EUR/USD',
    direction: 'UP',
    confidence: 82,
    expiryLabel: selectedExpiryLabel(),
    timingLabel: selectedTimingLabel(),
    status: 'BEST SIGNAL TEST',
    reasons: ['Alarm test', 'Sound enabled', 'Visual flash']
  };
}

function toggleBestAlarm() {
  state.bestAlarmEnabled = !state.bestAlarmEnabled;
  renderAlarmStatus();
  notify(state.bestAlarmEnabled ? 'Best Signal Alarm enabled.' : 'Best Signal Alarm disabled.');
}

function renderAlarmStatus() {
  const btn = $('bestAlarmBtn');
  const status = $('alarmStatus');
  if (!btn || !status) return;
  btn.textContent = state.bestAlarmEnabled ? 'Alarm ON' : 'Alarm OFF';
  btn.className = state.bestAlarmEnabled ? 'btn green' : 'btn gray';
  const threshold = Number($('alarmThresholdSelect')?.value || state.alarmThreshold || 70);
  state.alarmThreshold = threshold;
  status.textContent = state.bestAlarmEnabled
    ? `ON · alerts when best signal is ${threshold}%+ confidence`
    : 'OFF · no sound/flash alerts';
}

function triggerBestSignalAlarm(signal, force) {
  if (!signal || !(signal.direction === 'UP' || signal.direction === 'DOWN')) return;
  const minConf = Number($('alarmThresholdSelect')?.value || state.alarmThreshold || 70);
  if (!force && (!state.bestAlarmEnabled || signal.confidence < minConf)) return;

  const alarmKey = `${signal.label}|${signal.direction}|${signal.expiryLabel}|${signal.timingLabel}`;
  const enoughCooldown = now() - state.lastAlarmAt > 60000;
  if (!force && state.lastAlarmKey === alarmKey && !enoughCooldown) return;

  state.lastAlarmKey = alarmKey;
  state.lastAlarmAt = now();
  playAlarmTone(signal.direction);
  showAlarmBanner(signal, force);
  flashBestSignal(signal.direction);
  if (navigator.vibrate) navigator.vibrate([180, 90, 180, 90, 260]);
}

function playAlarmTone(direction) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!alarmAudioContext) alarmAudioContext = new Ctx();
    const ctx = alarmAudioContext;
    if (ctx.state === 'suspended') ctx.resume();
    const base = direction === 'UP' ? 880 : 520;
    [0, 0.18, 0.36].forEach((offset, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = index === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(base + index * 90, ctx.currentTime + offset);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + offset + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.16);
    });
  } catch (err) {
    console.warn('Alarm tone blocked/unavailable:', err);
  }
}

function showAlarmBanner(signal, force) {
  const banner = $('alarmBanner');
  if (!banner) return;
  $('alarmTitle').textContent = force ? 'ALARM TEST' : 'BEST SIGNAL NOW';
  $('alarmMessage').textContent = `${signal.label} ${signal.direction} · ${signal.confidence}% · ${signal.expiryLabel} · ${signal.timingLabel}`;
  banner.className = `alarm-banner show ${signal.direction.toLowerCase()}`;
  clearTimeout(showAlarmBanner._timer);
  showAlarmBanner._timer = setTimeout(() => {
    banner.className = 'alarm-banner';
  }, 6500);
}

function flashBestSignal(direction) {
  document.body.classList.remove('alarm-flash-up', 'alarm-flash-down');
  const cls = direction === 'UP' ? 'alarm-flash-up' : 'alarm-flash-down';
  document.body.classList.add(cls);
  const card = $('mainSignalCard');
  if (card) {
    card.classList.remove('best-alarm-pulse');
    void card.offsetWidth;
    card.classList.add('best-alarm-pulse');
  }
  clearTimeout(flashBestSignal._timer);
  flashBestSignal._timer = setTimeout(() => document.body.classList.remove(cls), 1800);
}

function addPendingJournal(signal) {
  const id = `J-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  currentJournalId = id;
  state.journal.unshift({
    id,
    no: state.journal.length + 1,
    time: new Date().toLocaleTimeString(),
    pair: signal.label,
    signal: signal.direction,
    expiry: signal.expiryLabel,
    timing: signal.timingLabel,
    confidence: signal.confidence,
    result: 'PENDING',
    reason: signal.reasons.join(' · '),
    notes: 'Manual entry pending',
    counted: false
  });
  state.journal = state.journal.slice(0, 80);
}

function markResult(result) {
  if (!state.currentSignal && result !== 'SKIPPED') return notify('No current signal loaded. Use a signal first.');
  let row = currentJournalId ? state.journal.find((j) => j.id === currentJournalId) : null;
  if (!row) {
    const signal = state.currentSignal || { label: selectedPair().label, direction: 'WAIT', expiryLabel: selectedExpiryLabel(), timingLabel: selectedTimingLabel(), confidence: 0, reasons: ['Manual mark'] };
    addPendingJournal(signal);
    row = state.journal.find((j) => j.id === currentJournalId);
  }
  if (row.counted) return notify('This journal row is already marked. Use Undo Last if needed.');

  row.result = result;
  row.counted = true;
  row.notes = result === 'WIN' ? 'Result marked WIN' : result === 'LOSS' ? 'Result marked LOSS' : 'Skipped / no trade';
  state.history.push({ type: 'RESULT', result, journalId: row.id });

  if (result === 'WIN') {
    state.stats.wins += 1;
    state.stats.streak = state.stats.streak > 0 ? state.stats.streak + 1 : 1;
  } else if (result === 'LOSS') {
    state.stats.losses += 1;
    state.stats.streak = state.stats.streak < 0 ? state.stats.streak - 1 : -1;
  } else {
    state.stats.skipped += 1;
  }
  currentJournalId = null;
  applyRiskRules();
  render();
  notify(`${result} marked. Challenge and Risk Guard updated.`);
}

function undoLast() {
  const last = state.history.pop();
  if (!last) return notify('Nothing to undo.');
  const row = state.journal.find((j) => j.id === last.journalId);
  if (!row) return notify('Last journal row not found.');
  if (last.result === 'WIN') state.stats.wins = Math.max(0, state.stats.wins - 1);
  if (last.result === 'LOSS') state.stats.losses = Math.max(0, state.stats.losses - 1);
  if (last.result === 'SKIPPED') state.stats.skipped = Math.max(0, state.stats.skipped - 1);
  row.result = 'PENDING';
  row.counted = false;
  row.notes = 'Undo applied; mark again if needed';
  recomputeStreak();
  state.riskPaused = false;
  currentJournalId = row.id;
  render();
  notify('Last result undone.');
}

function recomputeStreak() {
  const counted = [...state.journal].reverse().filter((j) => j.counted && (j.result === 'WIN' || j.result === 'LOSS'));
  let streak = 0;
  for (let i = counted.length - 1; i >= 0; i -= 1) {
    const result = counted[i].result;
    if (result === 'WIN') {
      if (streak < 0) break;
      streak = streak > 0 ? streak + 1 : 1;
    } else if (result === 'LOSS') {
      if (streak > 0) break;
      streak = streak < 0 ? streak - 1 : -1;
    }
  }
  state.stats.streak = streak;
}

function applyRiskRules() {
  const total = state.stats.wins + state.stats.losses + state.stats.skipped;
  if (state.stats.streak <= -2 || state.stats.losses >= 3 || total >= 12) {
    state.riskPaused = true;
    pauseScanner();
  }
}

function quality() {
  const done = state.stats.wins + state.stats.losses;
  if (state.riskPaused) return 'STOP TRADING';
  if (done < 3) return 'WARMING UP';
  const rate = Math.round((state.stats.wins / done) * 100);
  if (rate >= 75) return 'EXCELLENT';
  if (rate >= 60) return 'GOOD';
  if (rate >= 50) return 'RISKY';
  return 'STOP TRADING';
}

function notify(message) {
  const el = $('mainExplain');
  if (el && !state.currentSignal) el.textContent = message;
  console.log(`[QUPOTEX] ${message}`);
}

function tick() {
  expireOldSignals();
  if (state.currentSignal) {
    state.entryLeft = Math.max(0, state.entryLeft - 1);
    state.expiryLeft = Math.max(0, state.expiryLeft - 1);
    if (state.currentSignal.expiresAt <= now() && state.expiryLeft === 0) {
      state.currentSignal.status = 'EXPIRED';
    }
  }
  if (state.autoScan && state.nextScanAt && !state.scanning) {
    const left = state.nextScanAt - now();
    if (left <= 0) state.nextScanAt = now() + Number($('scanIntervalSelect').value || 30) * 1000;
  }
  renderCountdownsOnly();
  renderActiveBoard();
}

function render() {
  renderSummary();
  renderMainSignal();
  renderActiveBoard();
  renderScanProgress();
  renderChallenge();
  renderRisk();
  renderJournal();
  renderAlarmStatus();
  if (!state.candles.length) drawChart(makeMockCandles('EUR/USD').slice(-34), null);
}

function renderSummary() {
  const done = state.stats.wins + state.stats.losses;
  const total = done + state.stats.skipped;
  const winRate = done ? `${Math.round((state.stats.wins / done) * 100)}%` : '—';
  const items = [
    ['Visible Signals', state.activeSignals.length, 'cyan'],
    ['Hidden', state.hiddenCount, 'amber'],
    ['API Failed', state.errorCount, 'red'],
    ['Wins', state.stats.wins, 'green'],
    ['Losses', state.stats.losses, 'red'],
    ['Win Rate', winRate, 'blue']
  ];
  $('summaryStats').innerHTML = items.map(([label, value, color]) => `<div class="stat glass"><span class="${color}">${label}</span><strong>${value}</strong></div>`).join('');
}

function renderMainSignal() {
  const signal = state.currentSignal;
  const tone = signal?.direction === 'UP' ? 'up' : signal?.direction === 'DOWN' ? 'down' : 'wait';
  $('mainSignalCard').className = `signal-card glass ${tone}`;
  $('mainPair').textContent = signal ? signal.label : 'Waiting for scan';
  $('mainSubline').textContent = signal ? `${signal.source} · ${signal.symbol}${signal.isOtc ? ' · OTC Mirror' : ''}` : 'Start session, choose data source, then scan all pairs.';
  $('mainPrice').textContent = signal ? formatPrice(signal.symbol, signal.price) : '—';
  $('mainDirection').textContent = signal ? signal.direction : 'WAIT';
  $('mainDirection').className = `signal-word ${tone}`;
  $('scoreRing').style.setProperty('--score', `${signal?.confidence || 0}%`);
  $('mainConfidence').textContent = `${signal?.confidence || 0}%`;
  $('mainAction').textContent = signal ? (signal.direction === 'UP' ? 'PLACE UP MANUALLY' : signal.direction === 'DOWN' ? 'PLACE DOWN MANUALLY' : 'DO NOT ENTER NOW') : 'NO ACTIVE SIGNAL YET';
  $('mainAction').className = `main-action ${tone}`;
  $('mainExpiry').textContent = signal ? signal.expiryLabel : selectedExpiryLabel();
  $('mainTiming').textContent = signal ? signal.timingLabel : selectedTimingLabel();
  $('mainEntry').textContent = signal ? `${state.entryLeft}s` : '—';
  $('mainCandleAge').textContent = signal ? `${signal.candleAge}s` : '—';
  $('mainMarketType').textContent = signal ? signal.market : '—';
  $('mainStatus').textContent = signal ? signal.status : 'WAITING';
  $('mainExplain').textContent = signal ? signal.explain : 'No signal generated yet.';
  $('mainChips').innerHTML = signal ? signal.reasons.map((r) => `<span class="chip">${escapeHtml(r)}</span>`).join('') : '';
}

function renderActiveBoard() {
  const board = $('activeBoard');
  const signals = state.activeSignals.filter((s) => s.expiresAt > now()).sort((a, b) => b.scoreRank - a.scoreRank || b.confidence - a.confidence);
  state.activeSignals = signals;
  $('visibleCount').textContent = String(signals.length);
  if (!signals.length) {
    board.innerHTML = '<div class="empty-board compact-empty">No clean UP/DOWN signals right now. WAIT/no-signal pairs are hidden automatically.</div>';
    return;
  }
  const bestId = signals[0]?.id;
  board.innerHTML = signals.map((s) => {
    const tone = s.direction.toLowerCase();
    const secondsLeft = Math.max(0, Math.ceil((s.expiresAt - now()) / 1000));
    const bestBadge = s.id === bestId ? '<span class="best-badge compact-best">BEST</span>' : '';
    const reason = escapeHtml(s.reasons.slice(0, 2).join(' · '));
    return `<article class="active-card compact-card ${tone}" title="${escapeHtml(s.explain)}">
      <div class="compact-card-top">
        <div class="compact-pair-wrap"><div class="pair-name">${escapeHtml(s.label)}</div><div class="pair-meta">${escapeHtml(s.market)} · ${escapeHtml(s.symbol)}</div></div>
        <div class="dir-pill ${tone}">${s.direction}</div>
      </div>
      <div class="compact-line">${bestBadge}<span>Conf <b>${s.confidence}%</b></span><span>Age <b>${s.candleAge}s</b></span><span>Exp <b>${secondsLeft}s</b></span></div>
      <div class="compact-line muted-line"><span>${escapeHtml(shortTiming(s.timingLabel))}</span><span>${escapeHtml(s.expiryLabel)}</span><span>Entry ${s.entryWindow}s</span></div>
      <div class="compact-reason">${reason}</div>
      <button class="use-signal compact-use" data-use-id="${escapeHtml(s.id)}">USE</button>
    </article>`;
  }).join('');
  board.querySelectorAll('[data-use-id]').forEach((button) => button.addEventListener('click', () => useSignalById(button.getAttribute('data-use-id'))));
}

function shortTiming(label) {
  return label.replace('Current candle ', 'Current ').replace('After ', '+');
}

function renderScanProgress() {
  $('hiddenCount').textContent = String(state.hiddenCount);
  $('apiErrorCount').textContent = String(state.errorCount);
  $('lastScanTime').textContent = state.lastScanTime ? state.lastScanTime.toLocaleTimeString() : 'Never';
  const next = state.nextScanAt ? Math.max(0, Math.ceil((state.nextScanAt - now()) / 1000)) : null;
  $('nextScanCountdown').textContent = next === null ? '—' : `${next}s`;
  const progress = state.totalToScan ? Math.round((state.scannedCount / state.totalToScan) * 100) : 0;
  $('scanProgressText').textContent = state.scanning ? `Scanning ${state.scannedCount} / ${state.totalToScan}` : 'Idle';
  $('scanProgressFill').style.width = `${progress}%`;
  $('autoScanBtn').textContent = state.autoScan ? 'Auto Scan ON' : 'Auto Scan OFF';
  $('autoScanBtn').className = state.autoScan ? 'btn green' : 'btn cyan';
  renderSafeModeStatus();
}

function renderSafeModeStatus() {
  const panel = $('safeModeStatus');
  if (!panel) return;
  const safe = isFreePlanSafeMode();
  const windowCount = currentApiWindowCount();
  const maxCalls = selectedMaxApiCalls();
  const wait = rateLimitBlockedMs();
  const safeText = safe ? `ON · ${windowCount}/${maxCalls} API calls used in current 60s window` : `OFF · advanced/full scan can consume many credits`;
  $('safeModeStatusText').textContent = safeText;
  $('safeModeStatusText').className = safe ? 'green' : 'amber';
  $('safeUnsupportedCount').textContent = String(state.unsupportedFilteredCount || 0);
  $('safeCooldownCount').textContent = String(state.cooldownFilteredCount || 0);
  $('safeRateLimitText').textContent = wait > 0 ? `Paused ${secondsLeft(wait)}s` : (safe ? 'Protected' : 'Not limited');
  $('safeRateLimitText').className = wait > 0 ? 'red' : safe ? 'green' : 'amber';
  const freeMode = $('freePlanModeSelect')?.value || 'safe8';
  $('batchSizeSelect').disabled = freeMode !== 'off';
  if (freeMode !== 'off') $('batchSizeSelect').value = '1';
}

function renderCountdownsOnly() {
  if (state.currentSignal) {
    $('mainEntry').textContent = `${state.entryLeft}s`;
  }
  renderScanProgress();
  renderRisk();
}

function renderChallenge() {
  const done = state.stats.wins + state.stats.losses;
  const total = done + state.stats.skipped;
  const winRate = done ? `${Math.round((state.stats.wins / done) * 100)}%` : '—';
  $('challengeFill').style.width = `${Math.min(100, (total / 12) * 100)}%`;
  $('challengeStep').textContent = `Trade ${Math.min(12, total + 1)} of 12`;
  $('riskStatus').textContent = state.riskPaused ? 'Trading Paused' : 'Risk Guard Active';
  $('sessionQuality').textContent = quality();
  $('wins').textContent = String(state.stats.wins);
  $('losses').textContent = String(state.stats.losses);
  $('skipped').textContent = String(state.stats.skipped);
  $('winRate').textContent = winRate;
  $('streak').textContent = String(state.stats.streak);
  $('streak').className = state.stats.streak > 0 ? 'green' : state.stats.streak < 0 ? 'red' : '';
  $('sessionState').textContent = state.session ? 'Running' : 'Paused';
  $('sessionState').className = state.session ? 'green' : 'muted';
}

function renderRisk() {
  const total = state.stats.wins + state.stats.losses + state.stats.skipped;
  $('riskPanel').className = `risk-panel glass ${state.riskPaused ? 'danger' : ''}`;
  $('riskPanelStatus').textContent = state.riskPaused ? 'Paused' : 'Active';
  $('riskText').textContent = state.riskPaused ? 'Trading paused. Stop after risk limit. Review last signals; do not revenge trade.' : 'Risk Guard active. No martingale, no recovery doubling, no forced entry.';
  $('scannerState').textContent = state.autoScan ? 'On' : state.scanning ? 'Scanning' : 'Off';
  $('scannerState').className = state.autoScan ? 'cyan' : 'muted';
  $('lossStreak').textContent = state.stats.streak < 0 ? String(Math.abs(state.stats.streak)) : '0';
  $('lossStreak').className = state.stats.streak < 0 ? 'red' : 'green';
  $('totalSignals').textContent = String(state.stats.signals + state.activeSignals.length);
  $('pendingTrade').textContent = state.journal.some((j) => j.result === 'PENDING') ? 'Yes' : 'No';
  $('markWinBtn').disabled = state.riskPaused && !state.journal.some((j) => j.result === 'PENDING');
  $('markLossBtn').disabled = state.riskPaused && !state.journal.some((j) => j.result === 'PENDING');
}

function renderJournal() {
  $('journalCount').textContent = `${state.journal.length} records`;
  if (!state.journal.length) {
    $('journalBody').innerHTML = '<tr><td colspan="10" class="muted">No journal records yet.</td></tr>';
    return;
  }
  $('journalBody').innerHTML = state.journal.map((j, i) => {
    const resultClass = j.result.toLowerCase();
    return `<tr>
      <td>${i + 1}</td><td>${escapeHtml(j.time)}</td><td>${escapeHtml(j.pair)}</td><td class="${j.signal === 'UP' ? 'green' : j.signal === 'DOWN' ? 'red' : 'amber'}">${escapeHtml(j.signal)}</td>
      <td>${escapeHtml(j.expiry)}</td><td>${escapeHtml(j.timing)}</td><td>${j.confidence}%</td><td><span class="result ${resultClass}">${escapeHtml(j.result)}</span></td>
      <td>${escapeHtml(j.reason)}</td><td>${escapeHtml(j.notes)}</td>
    </tr>`;
  }).join('');
}

function drawChart(candles, signal) {
  const chart = $('miniChart');
  const latest = (candles || []).slice(-36);
  chart.innerHTML = '<div class="line top">Resistance</div><div class="line mid">Signal line</div><div class="line bottom">Support</div>';
  if (!latest.length) return;
  const max = Math.max(...latest.map((c) => c.high));
  const min = Math.min(...latest.map((c) => c.low));
  const span = Math.max(0.00000001, max - min);
  latest.forEach((c) => {
    const h = clamp(((c.high - c.low) / span) * 100, 8, 96);
    const bar = document.createElement('i');
    bar.className = `bar ${c.close >= c.open ? 'up' : 'down'}`;
    bar.style.height = `${h}%`;
    bar.title = `${c.time} O:${c.open} C:${c.close}`;
    chart.appendChild(bar);
  });
  if (signal && (signal.direction === 'UP' || signal.direction === 'DOWN')) {
    const arrow = document.createElement('div');
    arrow.className = `chart-arrow ${signal.direction.toLowerCase()}`;
    arrow.textContent = signal.direction === 'UP' ? '↗ UP' : '↘ DOWN';
    chart.appendChild(arrow);
  }
}

function formatPrice(symbol, price) {
  if (!Number.isFinite(Number(price))) return '—';
  if (symbol.includes('JPY')) return Number(price).toFixed(3);
  if (symbol.includes('BTC') || symbol.includes('ETH') || symbol.includes('XAU') || symbol.includes('XAG') || ['US100', 'US30', 'SPX500', 'UK100', 'GER40'].includes(symbol)) return Number(price).toFixed(2);
  return Number(price).toFixed(5);
}

function init() {
  populateControls();
  bindEvents();
  loadKeyStatus();
  clockTimer = setInterval(tick, 1000);
  render();
}

window.addEventListener('DOMContentLoaded', init);

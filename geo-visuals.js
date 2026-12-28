// ===== Interactive 360° Planet Viewer (Canvas 3D Sphere) & 62-Country Interactive Map (SVG Atlas) =====
// 100% offline & CSP-safe — zero external map tiles or CDN scripts required!

// Real approximate [lat, lon] coordinates for ALL 62 countries in WORLD_COUNTRIES
const COUNTRY_COORDS = {
  // Africa
  'Nigeria': [9.08, 7.40], 'Egypt': [30.04, 31.24], 'South Africa': [-25.75, 28.19], 'Kenya': [-1.29, 36.82],
  'Ethiopia': [9.03, 38.74], 'Morocco': [34.02, -6.84], 'Ghana': [5.56, -0.19], 'DR Congo': [-4.32, 15.31],
  'Tanzania': [-6.16, 35.75], 'Senegal': [14.72, -17.47], 'Rwanda': [-1.94, 30.06], 'Algeria': [36.75, 3.06],
  'Tunisia': [36.81, 10.18], 'Cameroon': [3.85, 11.50],
  // Americas
  'United States': [38.90, -77.04], 'Canada': [45.42, -75.70], 'Mexico': [19.43, -99.13], 'Brazil': [-15.79, -47.88],
  'Argentina': [-34.60, -58.38], 'Colombia': [4.71, -74.07], 'Peru': [-12.05, -77.04], 'Chile': [-33.45, -70.67],
  'Jamaica': [18.00, -76.79], 'Cuba': [23.11, -82.37], 'Costa Rica': [9.93, -84.08], 'Ecuador': [-0.18, -78.47],
  'Panama': [8.98, -79.52],
  // Asia
  'China': [39.90, 116.40], 'India': [28.61, 77.21], 'Japan': [35.68, 139.69], 'South Korea': [37.57, 126.98],
  'Indonesia': [-6.21, 106.85], 'Thailand': [13.76, 100.50], 'Vietnam': [21.03, 105.85], 'Singapore': [1.35, 103.82],
  'Malaysia': [3.14, 101.69], 'Philippines': [14.60, 120.98], 'UAE': [24.45, 54.38], 'Saudi Arabia': [24.71, 46.68],
  'Turkey': [39.93, 32.86], 'Pakistan': [33.68, 73.05], 'Israel': [31.77, 35.21], 'Jordan': [31.95, 35.93],
  // Europe
  'United Kingdom': [51.51, -0.13], 'France': [48.86, 2.35], 'Germany': [52.52, 13.40], 'Italy': [41.90, 12.50],
  'Spain': [40.42, -3.70], 'Portugal': [38.72, -9.14], 'Netherlands': [52.37, 4.90], 'Switzerland': [46.95, 7.45],
  'Belgium': [50.85, 4.35], 'Sweden': [59.33, 18.07], 'Norway': [59.91, 10.75], 'Greece': [37.98, 23.73],
  'Poland': [52.23, 21.01], 'Ireland': [53.35, -6.26], 'Ukraine': [50.45, 30.52],
  // Oceania
  'Australia': [-35.28, 149.13], 'New Zealand': [-41.29, 174.78], 'Fiji': [-18.14, 178.44], 'Papua New Guinea': [-9.44, 147.18],
};

// Planet surface palettes & rendering config for 360° Canvas 3D Sphere
const PLANET_360_STYLE = {
  'The Sun': { base: [248, 168, 32], hi: [255, 240, 145], dark: [195, 75, 10], mode: 'sun', glow: 'rgba(251,191,36,0.55)', ring: false },
  'Mercury': { base: [148, 148, 152], hi: [198, 198, 202], dark: [78, 78, 84], mode: 'crater', glow: 'rgba(148,163,184,0.2)', ring: false },
  'Venus': { base: [222, 182, 108], hi: [248, 224, 168], dark: [152, 104, 48], mode: 'swirl', glow: 'rgba(234,179,8,0.35)', ring: false },
  'Earth': { base: [34, 108, 198], hi: [56, 158, 92], dark: [16, 48, 118], mode: 'earth', glow: 'rgba(56,189,248,0.45)', ring: false },
  'Mars': { base: [196, 86, 52], hi: [232, 134, 92], dark: [108, 42, 26], mode: 'mars', glow: 'rgba(220,38,38,0.32)', ring: false },
  'Jupiter': { base: [204, 158, 108], hi: [242, 226, 196], dark: [138, 82, 50], mode: 'bands', glow: 'rgba(217,119,6,0.28)', ring: false, spot: true },
  'Saturn': { base: [218, 194, 132], hi: [244, 232, 184], dark: [148, 122, 68], mode: 'bands', glow: 'rgba(202,138,4,0.28)', ring: true, ringTilt: 0.34, ringCol: 'rgba(235,216,164,0.78)' },
  'Uranus': { base: [118, 208, 222], hi: [184, 240, 248], dark: [52, 128, 148], mode: 'ice', glow: 'rgba(6,182,212,0.35)', ring: true, ringTilt: 1.35, ringCol: 'rgba(186,230,253,0.42)' },
  'Neptune': { base: [42, 86, 212], hi: [110, 158, 250], dark: [18, 34, 112], mode: 'bands', glow: 'rgba(59,130,246,0.42)', ring: false },
};

function _pNoise(lon, lat, seed) {
  return (
    Math.sin(lon * 3.1 + seed) * Math.cos(lat * 2.7 - seed * 0.6) * 0.5 +
    Math.sin(lon * 6.3 - lat * 4.2 + seed * 1.3) * 0.3 +
    Math.cos(lon * 11.7 + lat * 8.9 - seed * 0.4) * 0.2
  );
}

let _p360Raf = null;

function openPlanet360Modal(planetName) {
  const existing = document.getElementById('planet-360-modal');
  if (existing) existing.remove();
  if (_p360Raf) { cancelAnimationFrame(_p360Raf); _p360Raf = null; }

  const meta = (typeof SOLAR_SYSTEM_ITEMS !== 'undefined' ? SOLAR_SYSTEM_ITEMS : []).find(x => x.name === planetName) || { name: planetName, type: 'Planet', icon: '🪐', dist: '', size: '', moons: '', year: '', fact: '' };
  const st = PLANET_360_STYLE[planetName] || PLANET_360_STYLE['Earth'];

  const m = document.createElement('div');
  m.id = 'planet-360-modal';
  m.className = 'vm-backdrop';
  m.innerHTML = `<div class="vm-card p360-modal" role="dialog" aria-label="360 degree view of ${esc(meta.name)}">
    <div class="vm-head">
      <h2>${meta.icon} ${esc(meta.name)} — 360° Interactive View</h2>
      <button class="icon-btn mini-say" id="p360-close" aria-label="Close">✕</button>
    </div>
    <p class="vm-sub">${esc(meta.type)} · ${esc(meta.dist)} · ${esc(meta.size)} · Orbit: ${esc(meta.year)} · <b>Drag to spin 360° · Scroll or use buttons to zoom!</b></p>
    <div class="p360-stage">
      <canvas id="p360-canvas" width="440" height="440"></canvas>
    </div>
    <div class="p360-controls">
      <button type="button" class="btn" id="p360-zout">➖ Zoom Out</button>
      <input id="p360-zoom" type="range" min="0.6" max="2.4" step="0.05" value="1.0" aria-label="Zoom level" />
      <button type="button" class="btn" id="p360-zin">➕ Zoom In</button>
      <button type="button" class="btn primary" id="p360-spin">⏸ Pause Spin</button>
      <button type="button" class="btn" id="p360-reset">↺ Reset</button>
    </div>
    <div class="caption" style="text-align:center;margin-top:6px" id="p360-readout">Rotation: 0° · Tilt: 10° · Zoom: 1.00×</div>
  </div>`;
  document.body.appendChild(m);

  const canvas = m.querySelector('#p360-canvas');
  const ctx = canvas.getContext('2d');
  const zSlider = m.querySelector('#p360-zoom');
  const readout = m.querySelector('#p360-readout');
  const spinBtn = m.querySelector('#p360-spin');

  let yaw = 0, pitch = 0.18, zoom = 1.0, autoSpin = true, dragging = false, lx = 0, ly = 0;

  const close = () => {
    if (_p360Raf) { cancelAnimationFrame(_p360Raf); _p360Raf = null; }
    m.remove();
  };
  m.querySelector('#p360-close').onclick = close;
  m.onclick = e => { if (e.target === m) close(); };

  const setZoom = v => {
    zoom = Math.max(0.6, Math.min(2.4, Number(v) || 1));
    zSlider.value = zoom.toFixed(2);
  };
  m.querySelector('#p360-zin').onclick = () => setZoom(zoom + 0.2);
  m.querySelector('#p360-zout').onclick = () => setZoom(zoom - 0.2);
  zSlider.oninput = () => setZoom(zSlider.value);
  m.querySelector('#p360-reset').onclick = () => { yaw = 0; pitch = 0.18; setZoom(1.0); };
  spinBtn.onclick = () => { autoSpin = !autoSpin; spinBtn.textContent = autoSpin ? '⏸ Pause Spin' : '▶ Auto-Spin'; };

  canvas.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; ly = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch {} });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    yaw += (e.clientX - lx) * 0.012;
    pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - ly) * 0.01));
    lx = e.clientX; ly = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('wheel', e => { e.preventDefault(); setZoom(zoom + (e.deltaY < 0 ? 0.12 : -0.12)); }, { passive: false });

  function drawRing(cx, cy, R, half) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(st.ringTilt > 1 ? 1.38 : -0.24);
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.95, R * (st.ringTilt > 1 ? 0.22 : 0.42), 0, half === 'back' ? Math.PI : 0, half === 'back' ? Math.PI * 2 : Math.PI);
    ctx.strokeStyle = st.ringCol;
    ctx.lineWidth = Math.max(4, R * (st.ringTilt > 1 ? 0.08 : 0.34));
    ctx.stroke();
    ctx.restore();
  }

  function renderFrame() {
    if (!document.body.contains(m)) { _p360Raf = null; return; }
    if (autoSpin && !dragging) yaw += 0.008;

    const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;
    const R = Math.min(155, 118 * zoom);
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, W, H);

    // Subtle crisp starfield
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    for (let s = 0; s < 55; s++) {
      const sx = ((s * 97.3) % W), sy = ((s * 53.7) % H);
      ctx.fillRect(sx, sy, (s % 3 === 0 ? 2 : 1.2), (s % 3 === 0 ? 2 : 1.2));
    }

    // Atmosphere / Corona glow
    const gr = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.38);
    gr.addColorStop(0, st.glow);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.38, 0, Math.PI * 2); ctx.fill();

    if (st.ring) drawRing(cx, cy, R, 'back');

    // Render 3D sphere using fast pixel buffer (smooth 60fps at step=2)
    const step = 3;
    const cY = Math.cos(yaw), sY = Math.sin(yaw);
    const cP = Math.cos(pitch), sP = Math.sin(pitch);
    const seed = planetName.charCodeAt(0) * 1.7 + planetName.length;
    const lx0 = -0.55, ly0 = -0.35, lz0 = 0.75;

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    for (let py = -R; py <= R; py += step) {
      const ny = py / R;
      for (let px = -R; px <= R; px += step) {
        const nx = px / R;
        const rr = nx * nx + ny * ny;
        if (rr > 1) continue;
        const nz = Math.sqrt(1 - rr);
        // Apply pitch then yaw
        const ry = ny * cP - nz * sP;
        const rz0 = ny * sP + nz * cP;
        const rx = nx * cY + rz0 * sY;
        const rz = -nx * sY + rz0 * cY;
        const lon = Math.atan2(rx, rz);
        const lat = Math.asin(Math.max(-1, Math.min(1, ry)));

        let r, g, b;
        const n = _pNoise(lon, lat, seed);
        if (st.mode === 'earth') {
          if (Math.abs(lat) > 1.24 + n * 0.08) { r = 240; g = 247; b = 255; } // Polar ice
          else if (n > 0.16) { const t = Math.min(1, (n - 0.16) * 2.2); r = 42 + t * 112; g = 132 + t * 34; b = 64 + t * 20; } // Continents
          else { r = 22 + (n + 0.6) * 32; g = 88 + (n + 0.6) * 48; b = 188 + (n + 0.6) * 35; } // Oceans
          const cloud = _pNoise(lon * 1.4 + yaw * 0.4, lat * 1.3, seed + 9);
          if (cloud > 0.42) { r = Math.min(255, r + 95); g = Math.min(255, g + 95); b = Math.min(255, b + 95); }
        } else if (st.mode === 'bands') {
          const band = Math.sin(lat * 10 + n * 1.6) * 0.5 + 0.5;
          r = st.dark[0] + (st.hi[0] - st.dark[0]) * band;
          g = st.dark[1] + (st.hi[1] - st.dark[1]) * band;
          b = st.dark[2] + (st.hi[2] - st.dark[2]) * band;
          if (st.spot) {
            const dx = (lon - 0.4), dy = (lat + 0.34);
            if (dx * dx * 2.8 + dy * dy * 12 < 0.12) { r = 196; g = 82; b = 52; } // Great Red Spot
          }
        } else if (st.mode === 'sun') {
          const t = n * 0.5 + 0.5;
          r = st.base[0] + (st.hi[0] - st.base[0]) * t;
          g = st.base[1] + (st.hi[1] - st.base[1]) * t;
          b = st.base[2] + (st.hi[2] - st.base[2]) * t;
        } else {
          const t = Math.max(0, Math.min(1, n * 0.5 + 0.5));
          r = st.dark[0] + (st.hi[0] - st.dark[0]) * t;
          g = st.dark[1] + (st.hi[1] - st.dark[1]) * t;
          b = st.dark[2] + (st.hi[2] - st.dark[2]) * t;
          if (st.mode === 'mars' && Math.abs(lat) > 1.32) { r = 242; g = 238; b = 234; }
        }

        const shade = st.mode === 'sun' ? (0.85 + nz * 0.25) : Math.max(0.14, (nx * lx0 + ny * ly0 + nz * lz0) * 0.92 + 0.22);
        ctx.fillStyle = `rgb(${Math.round(Math.min(255, r * shade))},${Math.round(Math.min(255, g * shade))},${Math.round(Math.min(255, b * shade))})`;
        ctx.fillRect(cx + px, cy + py, step + 0.5, step + 0.5);
      }
    }
    ctx.restore();

    if (st.ring) drawRing(cx, cy, R, 'front');

    const deg = (((Math.round(yaw * 180 / Math.PI) % 360) + 360) % 360);
    const tiltDeg = Math.round(pitch * 180 / Math.PI);
    readout.textContent = `Rotation: ${deg}° · Tilt: ${tiltDeg}° · Zoom: ${zoom.toFixed(2)}×`;
    _p360Raf = requestAnimationFrame(renderFrame);
  }
  renderFrame();
}

// Convert [lat, lon] → equirectangular SVG coordinates (viewBox 0 0 1000 500)
function _llToXY(lat, lon) {
  return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
}

// Stylized offline SVG continent silhouettes (equirectangular 1000×500)
const WORLD_CONTINENTS_SVG = `
  <path d="M55 95 L130 62 L210 58 L268 74 L298 110 L262 145 L242 185 L220 208 L206 238 L175 210 L132 175 L82 145 Z" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/>
  <path d="M242 238 L292 248 L338 286 L345 338 L314 398 L280 442 L262 418 L265 362 L238 308 Z" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/>
  <path d="M308 56 L362 40 L396 64 L356 88 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <path d="M462 72 L532 58 L595 72 L590 124 L536 146 L488 138 L466 112 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>
  <path d="M464 152 L534 150 L586 186 L608 242 L572 318 L544 366 L516 346 L496 278 L452 222 Z" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/>
  <path d="M582 68 L748 56 L878 88 L902 148 L848 214 L782 252 L732 232 L680 250 L632 214 L588 158 Z" fill="#c4b5fd" stroke="#7c3aed" stroke-width="1.5"/>
  <path d="M778 274 L848 282 L884 316 L868 358 L806 364 L768 326 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
  <path d="M902 368 L926 362 L932 396 L906 408 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <path d="M180 468 L820 468 L855 496 L145 496 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
`;

function openCountryMapModal(countryName) {
  const existing = document.getElementById('country-map-modal');
  if (existing) existing.remove();

  const list = (typeof WORLD_COUNTRIES !== 'undefined' ? WORLD_COUNTRIES : []);
  let selected = list.find(c => c.country === countryName) || list[0];
  if (!selected) return;
  let showAllPins = false;
  let zoom = 2.1;

  const m = document.createElement('div');
  m.id = 'country-map-modal';
  m.className = 'vm-backdrop';
  document.body.appendChild(m);

  function renderMap() {
    const [cx, cy] = _llToXY(...(COUNTRY_COORDS[selected.country] || [20, 0]));
    const [lat, lon] = COUNTRY_COORDS[selected.country] || [0, 0];
    const vw = 1000 / zoom, vh = 500 / zoom;
    const vx = Math.max(0, Math.min(1000 - vw, cx - vw / 2));
    const vy = Math.max(0, Math.min(500 - vh, cy - vh / 2));
    const hemiNS = lat >= 0 ? 'Northern Hemisphere' : 'Southern Hemisphere';
    const hemiEW = lon >= 0 ? 'Eastern Hemisphere' : 'Western Hemisphere';

    const pins = (showAllPins ? list : [selected]).map(c => {
      const [px, py] = _llToXY(...(COUNTRY_COORDS[c.country] || [0, 0]));
      const active = c.country === selected.country;
      const r = active ? Math.max(4.5, 11 / zoom) : Math.max(2.6, 5.5 / zoom);
      return `<g class="cm-pin ${active ? 'active' : ''}" data-cm-country="${esc(c.country)}" style="cursor:pointer">
        ${active ? `<circle cx="${px}" cy="${py}" r="${r * 2.4}" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="${Math.max(0.8, 2 / zoom)}"/>` : ''}
        <circle cx="${px}" cy="${py}" r="${r}" fill="${active ? '#dc2626' : '#1d4ed8'}" stroke="#fff" stroke-width="${Math.max(0.6, 1.5 / zoom)}"/>
        ${active ? `<text x="${px}" y="${py - r * 1.9}" text-anchor="middle" font-size="${Math.max(9, 22 / zoom)}" font-weight="800" fill="#0f172a" stroke="#fff" stroke-width="${Math.max(1.2, 4 / zoom)}" paint-order="stroke">${esc(c.country)} (${esc(c.capital.split(' (')[0])})</text>` : ''}
      </g>`;
    }).join('');

    m.innerHTML = `<div class="vm-card cmap-modal" role="dialog" aria-label="Interactive Map of ${esc(selected.country)}">
      <div class="vm-head">
        <h2>🗺️ Interactive Map — ${esc(selected.country)}</h2>
        <button class="icon-btn mini-say" id="cm-close" aria-label="Close">✕</button>
      </div>
      <div class="caption" style="margin-bottom:8px">
        <b>Capital:</b> ${esc(selected.capital)} · <b>Economic Hub:</b> ${esc(selected.ecoCity)} · <b>Landmark:</b> ${esc(selected.landmark)} · <code>${lat.toFixed(2)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}</code> (${hemiNS} · ${hemiEW})
      </div>
      <div class="cmap-wrap">
        <svg id="cm-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" width="100%" style="background:#bae6fd;border-radius:14px;border:2px solid #0284c7;display:block">
          <line x1="0" y1="250" x2="1000" y2="250" stroke="#0369a1" stroke-dasharray="6,6" stroke-width="1" opacity="0.6"/>
          <line x1="500" y1="0" x2="500" y2="500" stroke="#0369a1" stroke-dasharray="6,6" stroke-width="1" opacity="0.6"/>
          ${WORLD_CONTINENTS_SVG}
          ${pins}
        </svg>
      </div>
      <div class="p360-controls" style="margin-top:8px">
        <button type="button" class="btn" id="cm-zout">➖ Zoom Out</button>
        <button type="button" class="btn" id="cm-zin">➕ Zoom In</button>
        <button type="button" class="btn" id="cm-world">🌍 World View</button>
        <button type="button" class="btn" id="cm-all">${showAllPins ? '📍 Selected Only' : '📌 Show All 62 Pins'}</button>
        <select id="cm-pick" class="ui-lang-sel" style="padding:6px 10px">${list.map(c => `<option value="${esc(c.country)}" ${c.country === selected.country ? 'selected' : ''}>${esc(c.country)} — ${esc(c.region)}</option>`).join('')}</select>
      </div>
    </div>`;

    m.querySelector('#cm-close').onclick = () => m.remove();
    m.onclick = e => { if (e.target === m) m.remove(); };
    m.querySelector('#cm-zin').onclick = () => { zoom = Math.min(6, zoom * 1.45); renderMap(); };
    m.querySelector('#cm-zout').onclick = () => { zoom = Math.max(1, zoom / 1.45); renderMap(); };
    m.querySelector('#cm-world').onclick = () => { zoom = 1; showAllPins = true; renderMap(); };
    m.querySelector('#cm-all').onclick = () => { showAllPins = !showAllPins; renderMap(); };
    m.querySelector('#cm-pick').onchange = e => {
      const next = list.find(x => x.country === e.target.value);
      if (next) { selected = next; zoom = 2.4; renderMap(); }
    };
    m.querySelectorAll('[data-cm-country]').forEach(el => {
      el.onclick = () => {
        const next = list.find(x => x.country === el.dataset.cmCountry);
        if (next) { selected = next; zoom = Math.max(2.2, zoom); renderMap(); }
      };
    });
  }
  renderMap();
}

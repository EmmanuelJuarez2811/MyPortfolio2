const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-up': '<path d="M12 20V5m-6 6 6-6 6 6"/>',
  'arrow-down': '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  'arrow-left': '<path d="M20 12H5m6-6-6 6 6 6"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  moon: '<path d="M19.7 15.6A8.2 8.2 0 0 1 8.4 4.3 8.2 8.2 0 1 0 19.7 15.6Z"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 4.5-4.5 3.5 3 4.7-5 5.3 5"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3Z"/>',
  expand: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 8 4 4-4 4m7 0h5"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m2-15a3 3 0 0 1 0 6m4 9v-2a5 5 0 0 0-3.3-4.7"/>',
  brackets: '<path d="M8 3H4v18h4m8-18h4v18h-4M9 12h6m-3-3v6"/>',
  pin: '<path d="M19 10c0 4.8-7 9-7 9s-7-4.2-7-9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  cross: '<path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="4"/>',
};

export function icon(name, classes = '') {
  return `<svg class="icon ${classes}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
}

export function monogram(classes = '') {
  return `<svg class="monogram ${classes}" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="43" height="43" rx="9"/><path d="M12 12v20h10m4-20h6v15a5 5 0 0 1-5 5h-1"/><circle cx="32" cy="6.5" r="1.25"/></svg>`;
}

function surfacePoint(u, v) {
  const wave = 0.34 * Math.cos(3 * u + 0.55 * Math.sin(2 * v));
  const rim = 1.64 + wave + (0.62 + 0.1 * Math.cos(3 * u)) * Math.cos(v);
  const x = rim * Math.cos(u);
  const y = rim * Math.sin(u);
  const z = 0.55 * Math.sin(v) + 0.42 * Math.sin(3 * u + 0.52);
  const rotation = -0.35;
  const horizontal = x * Math.cos(rotation) - y * Math.sin(rotation);
  const depth = y * Math.cos(rotation) + x * Math.sin(rotation);
  const perspective = 1 + depth * 0.077;
  return [
    270 + 98 * horizontal * perspective,
    188 + 92 * (depth * 0.44 - z * 0.89) * perspective + horizontal * -11,
  ];
}

function curve(samples, getPoint) {
  const coordinates = Array.from({ length: samples + 1 }, (_, index) => {
    return getPoint(index / samples * Math.PI * 2).map(value => value.toFixed(1)).join(' ');
  });
  return `M${coordinates.join('L')}Z`;
}

export function heroWireframe() {
  const longitudinal = Array.from({ length: 16 }, (_, index) => {
    const v = index / 16 * Math.PI * 2;
    const prominent = index === 1 || index === 7 || index === 13;
    return `<path d="${curve(128, u => surfacePoint(u, v))}" opacity="${prominent ? '.91' : '.37'}" stroke-width="${prominent ? '1.35' : '.75'}"/>`;
  }).join('');
  const latitude = Array.from({ length: 48 }, (_, index) => {
    const u = index / 48 * Math.PI * 2;
    return `<path d="${curve(24, v => surfacePoint(u, v))}" opacity="${index % 4 === 0 ? '.50' : '.24'}" stroke-width=".72"/>`;
  }).join('');
  return `<svg class="field-wire" viewBox="0 0 540 376" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="field-ink" x1="0" y1="1" x2=".86" y2="0" gradientUnits="objectBoundingBox">
        <stop stop-color="#519840"/><stop offset=".51" stop-color="#aaf448"/><stop offset="1" stop-color="#e4ff98"/>
      </linearGradient>
    </defs>
    <g class="field-guides" fill="none" stroke="#b0f364">
      <ellipse cx="270" cy="195" rx="242" ry="112" transform="rotate(-16 270 195)" stroke-dasharray="2 6" opacity=".22"/>
      <ellipse cx="270" cy="198" rx="209" ry="75" transform="rotate(-16 270 198)" opacity=".13"/>
      <path d="m46 271 449-137m-338-31 228 181" stroke-dasharray="2 5" opacity=".23"/>
      <path d="M75 97h12m-6-6v12m356 165h12m-6-6v12m18-175h8m-4-4v8" opacity=".6"/>
      <path d="M36 242h16m-8-8v16m427-69h14m-7-7v14" opacity=".25"/>
      <circle cx="87" cy="260" r="3" fill="#c5ff69"/><circle cx="453" cy="148" r="3.3" fill="#c5ff69"/>
    </g>
    <g class="field-object" fill="none" stroke="url(#field-ink)">${latitude}${longitudinal}</g>
  </svg>`;
}

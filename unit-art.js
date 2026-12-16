// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// A sketch may add one looping motion after it is drawn: give an element a class that lib/units.css animates (swap-a,
// hop, orbit, ride, spin, tilt, breathe, ...), or add your own .seen .unit-art .NAME rule and keyframes in a <style> in index.html.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // IPv4: an address split into network and host bits, with a bracket for each part.
    reset(Tx(230, 60, '192.168.10.', 26) + Tx(400, 60, '10', 26, 'a') + P('M230 80H400', '') + P('M405 80H440', 'a') +
      Tx(250, 110, 'network', 20) + Tx(405, 110, 'host', 20, 'a') + P('M470 130L520 100L570 130', 'a') + C(470, 130, 6) + C(570, 130, 6) + C(520, 100, 6)),
    // Transport: two hosts, segments travelling between them, one lost.
    reset(P('M240 120H560', 'a') + C(240, 120, 14) + C(560, 120, 14) + Tx(300, 70, 'SYN · ACK', 24) + P('M300 100L380 100', '') + P('M420 140L500 140', '') + Tx(400, 170, 'TCP / UDP', 22, 'a')),
  ];
})();

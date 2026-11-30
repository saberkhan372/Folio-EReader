(() => {
  const byId = id => document.getElementById(id);
  // [width px, height px, pixels per inch]
  const screens = {
    '6': [1072, 1448, 300],
    '6-212': [758, 1024, 212],
    '6.8': [1236, 1648, 300],
    '7': [1264, 1680, 300]
  };
  const books = {western: [168, 259], manga: [112, 174]};
  // Illustrative panel layout as fractions of the page: x, y, width, height.
  const layouts = [[.05, .04, .90, .41], [.05, .51, .43, .25], [.52, .51, .43, .25], [.05, .80, .90, .16]];
  const LETTERING_PT = 8;

  const setAttrs = (el, attrs) => { for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); };
  const setRect = (id, x, y, width, height) => setAttrs(byId(id), {x, y, width, height});
  const drawPanels = (groupId, x, y, w, h) => {
    byId(groupId).querySelectorAll('rect').forEach((r, i) => {
      const [px, py, pw, ph] = layouts[i];
      setAttrs(r, {x: x + px * w, y: y + py * h, width: pw * w, height: ph * h});
    });
  };

  function render() {
    const [wpx, hpx, ppi] = screens[byId('screen').value];
    let dw = wpx * 25.4 / ppi, dh = hpx * 25.4 / ppi;
    const [pw, ph] = books[byId('book').value];
    const half = byId('mode').value === 'half';
    if (half) [dw, dh] = [dh, dw];
    const sourceH = half ? ph / 2 : ph;
    const scale = Math.min(dw / pw, dh / sourceH);
    const aw = pw * scale, ah = sourceH * scale;
    const letterPt = LETTERING_PT * scale;
    const letterPx = letterPt / 72 * ppi;

    byId('percent').textContent = Math.round(scale * 100) + '%';
    byId('lettering').textContent = letterPt.toFixed(1) + ' pt';
    byId('pixels').textContent = '≈ ' + Math.round(letterPx) + ' px';
    byId('fitted').textContent = aw.toFixed(1) + ' × ' + ah.toFixed(1) + ' mm';
    byId('scale-note').textContent = scale > 1
      ? 'Larger than print. Above 100%, the resolution of the source scan, not the screen, limits sharpness.'
      : '';

    const factor = .89, base = 245;
    // Print page, with the same panel layout and the shown half highlighted.
    const px = 78 - pw * factor / 2, py = base - ph * factor;
    setRect('paper', px, py, pw * factor, ph * factor);
    drawPanels('paper-panels', px, py, pw * factor, ph * factor);
    const band = byId('half-band');
    band.style.display = half ? '' : 'none';
    setRect('half-band', px, py, pw * factor, ph * factor / 2);

    // Display: glass, fitted artwork, and only the part of the page that is visible.
    const gx = 240 - dw * factor / 2, gy = base - dh * factor;
    const ax = 240 - aw * factor / 2, ay = gy + (dh - ah) * factor / 2;
    setRect('glass', gx, gy, dw * factor, dh * factor);
    setRect('art', ax, ay, aw * factor, ah * factor);
    setRect('art-clip-rect', ax, ay, aw * factor, ah * factor);
    // In half-page mode the full page is twice the visible height; the clip shows its top half.
    drawPanels('panels', ax, ay, aw * factor, (half ? 2 : 1) * ah * factor);
  }

  byId('scale-form').addEventListener('change', render);
  render();
})();

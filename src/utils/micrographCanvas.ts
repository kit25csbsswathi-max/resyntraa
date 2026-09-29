import { ReferenceResidue } from '../types';

/**
 * Procedural Scientific Micrograph Generator
 * Renders authentic botanical microstructures with SEM detector characteristics,
 * calibration scale bars, and metadata banners.
 */

export function renderProceduralMicrograph(
  canvas: HTMLCanvasElement,
  residue: ReferenceResidue,
  mode: 'raw' | 'processed' | 'segmented' | 'orientation' = 'raw'
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Background base tone (SEM vacuum chamber dark slate)
  ctx.fillStyle = '#141820';
  ctx.fillRect(0, 0, w, h);

  // Set seed based on residue id
  let seed = 0;
  for (let i = 0; i < residue.id.length; i++) {
    seed = (seed * 31 + residue.id.charCodeAt(i)) >>> 0;
  }
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const id = residue.id;

  // Draw specific botanical microstructure
  if (id === 'pineapple-leaf') {
    // Highly aligned longitudinal parallel fibers
    drawPineappleFibers(ctx, w, h, random, mode);
  } else if (id === 'coconut-husk') {
    // Porous thick coir fibers with central lumens and stegmata
    drawCoconutCoir(ctx, w, h, random, mode);
  } else if (id === 'banana-stem') {
    // Helical xylem spirals and open honeycomb aerenchyma
    drawBananaVessels(ctx, w, h, random, mode);
  } else if (id === 'garlic-skin') {
    // Polygonal paper-like epidermal cells
    drawGarlicEpidermis(ctx, w, h, random, mode);
  } else if (id === 'guava-seed-coat') {
    // Dense rock-like sclereid stone cells with pit canals
    drawGuavaStoneCells(ctx, w, h, random, mode);
  } else if (id === 'moringa-pod') {
    // Spongy open honeycomb endocarp
    drawMoringaHoneycomb(ctx, w, h, random, mode);
  } else if (id === 'pomegranate-peel') {
    // Clustered stone cells in parenchymal matrix
    drawPomegranateMesocarp(ctx, w, h, random, mode);
  } else if (id === 'mango-peel') {
    // Pebbled collenchyma with stomata
    drawMangoCollenchyma(ctx, w, h, random, mode);
  } else if (id === 'betel-leaf') {
    // Reticulate venation and glandular cells
    drawBetelVenation(ctx, w, h, random, mode);
  } else {
    // Dragon fruit mucilaginous cellular hydrogel
    drawDragonFruitMesh(ctx, w, h, random, mode);
  }

  // Add realistic SEM detector noise
  if (mode === 'raw') {
    addSEMNoise(ctx, w, h, random);
  }

  // Draw SEM metadata telemetry banner at the bottom
  drawSEMBanner(ctx, w, h, residue);
}

function drawPineappleFibers(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  const fiberCount = 65;
  for (let i = 0; i < fiberCount; i++) {
    const xBase = (i / fiberCount) * w + (rnd() - 0.5) * 8;
    const fiberWidth = 6 + rnd() * 14;

    ctx.save();
    if (mode === 'segmented') {
      ctx.strokeStyle = `hsl(185, 80%, ${35 + rnd() * 30}%)`;
      ctx.fillStyle = `hsla(185, 70%, 25%, 0.3)`;
    } else if (mode === 'orientation') {
      ctx.strokeStyle = `hsl(140, 90%, 50%)`; // Vertical orientation color coded green
      ctx.fillStyle = `hsla(140, 80%, 40%, 0.2)`;
    } else {
      const shade = Math.floor(70 + rnd() * 120);
      ctx.strokeStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx.fillStyle = `rgb(${shade - 25}, ${shade - 25}, ${shade - 25})`;
    }

    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(xBase, 0);

    const cp1x = xBase + (rnd() - 0.5) * 12;
    const cp2x = xBase + (rnd() - 0.5) * 12;
    const endx = xBase + (rnd() - 0.5) * 8;

    ctx.bezierCurveTo(cp1x, h * 0.33, cp2x, h * 0.66, endx, h);
    ctx.stroke();

    // Internal fibril striations
    for (let s = 0; s < 4; s++) {
      ctx.beginPath();
      const sx = xBase + (s - 2) * (fiberWidth / 5);
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx + (rnd() - 0.5) * 4, h);
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawCoconutCoir(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Thick wavy fibers with central circular lumens
  for (let c = 0; c < 18; c++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const r = 24 + rnd() * 45;

    ctx.save();
    if (mode === 'segmented') {
      ctx.fillStyle = '#06b6d4';
      ctx.strokeStyle = '#38bdf8';
    } else if (mode === 'orientation') {
      ctx.fillStyle = `hsl(${Math.floor(rnd() * 360)}, 75%, 50%)`;
      ctx.strokeStyle = '#fff';
    } else {
      const grad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
      grad.addColorStop(0, '#10141c'); // Hollow lumen
      grad.addColorStop(0.35, '#2a3444');
      grad.addColorStop(0.85, '#7b8ba1'); // Thick secondary cell wall
      grad.addColorStop(1, '#1b2230');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#94a3b8';
    }

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * (0.7 + rnd() * 0.4), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Micro-pores (pit canals)
    ctx.fillStyle = mode === 'segmented' ? '#f43f5e' : '#0f172a';
    for (let p = 0; p < 8; p++) {
      const pa = rnd() * Math.PI * 2;
      const pd = r * (0.4 + rnd() * 0.4);
      ctx.beginPath();
      ctx.arc(cx + Math.cos(pa) * pd, cy + Math.sin(pa) * pd, 2 + rnd() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawBananaVessels(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Honeycomb aerenchyma cells
  const cellSize = 38;
  const cols = Math.ceil(w / cellSize) + 1;
  const rows = Math.ceil(h / cellSize) + 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellSize + ((r % 2) * cellSize) / 2 + (rnd() - 0.5) * 6;
      const y = r * cellSize * 0.85 + (rnd() - 0.5) * 6;

      ctx.save();
      if (mode === 'segmented') {
        ctx.strokeStyle = '#22d3ee';
        ctx.fillStyle = rnd() > 0.6 ? 'rgba(34, 211, 238, 0.15)' : 'transparent';
      } else {
        const val = Math.floor(40 + rnd() * 60);
        ctx.strokeStyle = `rgb(${val + 40}, ${val + 40}, ${val + 50})`;
        ctx.fillStyle = `rgb(${val}, ${val}, ${val + 10})`;
      }
      ctx.lineWidth = 2.5;

      // Hexagonal pore cell
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const angle = (s * Math.PI) / 3;
        const px = x + Math.cos(angle) * (cellSize * 0.52);
        const py = y + Math.sin(angle) * (cellSize * 0.52);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Draw 2 prominent helical spiral annular xylem vessels
  for (let v = 0; v < 2; v++) {
    const vx = w * (0.3 + v * 0.45);
    ctx.save();
    ctx.strokeStyle = mode === 'segmented' ? '#f59e0b' : '#cbd5e1';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let y = 0; y < h - 40; y += 4) {
      const coil = Math.sin(y * 0.12) * 22;
      if (y === 0) ctx.moveTo(vx + coil, y);
      else ctx.lineTo(vx + coil, y);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function drawGuavaStoneCells(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Dense rock-like polygonal brachysclereids
  const count = 42;
  for (let i = 0; i < count; i++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const radius = 28 + rnd() * 32;

    ctx.save();
    if (mode === 'segmented') {
      ctx.strokeStyle = '#e11d48';
      ctx.fillStyle = 'rgba(225, 29, 72, 0.25)';
    } else {
      ctx.strokeStyle = '#94a3b8';
      ctx.fillStyle = '#2d3748';
    }

    ctx.lineWidth = 3;
    ctx.beginPath();
    const vertices = 7 + Math.floor(rnd() * 4);
    for (let v = 0; v < vertices; v++) {
      const angle = (v / vertices) * Math.PI * 2;
      const dist = radius * (0.75 + rnd() * 0.35);
      const vx = cx + Math.cos(angle) * dist;
      const vy = cy + Math.sin(angle) * dist;
      if (v === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Branching pit canals radiating from center
    ctx.strokeStyle = mode === 'segmented' ? '#fbbf24' : '#1e293b';
    ctx.lineWidth = 1;
    for (let p = 0; p < 12; p++) {
      const pa = rnd() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(pa) * (radius * 0.8), cy + Math.sin(pa) * (radius * 0.8));
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawGarlicEpidermis(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Polygonal undulating pavement cells
  const cols = 10;
  const rows = 12;
  const dx = w / cols;
  const dy = (h - 40) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * dx + (rnd() - 0.5) * 8;
      const y = r * dy + (rnd() - 0.5) * 8;

      ctx.save();
      if (mode === 'segmented') {
        ctx.strokeStyle = '#10b981';
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(16, 185, 129, 0.15)' : 'transparent';
      } else {
        const val = Math.floor(65 + rnd() * 45);
        ctx.strokeStyle = `rgb(${val + 40}, ${val + 40}, ${val + 45})`;
        ctx.fillStyle = `rgb(${val}, ${val}, ${val + 5})`;
      }

      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x + dx / 2, y + dy / 2, dx * 0.48, dy * 0.45, (rnd() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawMoringaHoneycomb(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Spongy open cellular endocarp with large void chambers
  for (let i = 0; i < 60; i++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const rx = 20 + rnd() * 40;
    const ry = 15 + rnd() * 35;

    ctx.save();
    if (mode === 'segmented') {
      ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.strokeStyle = '#06b6d4';
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#64748b';
    }
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawPomegranateMesocarp(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Stone cell clusters in parenchyma
  for (let i = 0; i < 35; i++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const r = 16 + rnd() * 26;

    ctx.save();
    if (mode === 'segmented') {
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#fbbf24';
    } else {
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#94a3b8';
    }
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawMangoCollenchyma(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  for (let i = 0; i < 50; i++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const r = 14 + rnd() * 20;

    ctx.save();
    ctx.strokeStyle = mode === 'segmented' ? '#38bdf8' : '#64748b';
    ctx.fillStyle = mode === 'segmented' ? 'rgba(56, 189, 248, 0.2)' : '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawBetelVenation(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Reticulate venation branching network
  ctx.save();
  ctx.strokeStyle = mode === 'segmented' ? '#22c55e' : '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, h * 0.9);
  ctx.bezierCurveTo(w * 0.4, h * 0.5, w * 0.6, h * 0.3, w * 0.9, 0);
  ctx.stroke();

  // Lateral veins
  for (let i = 1; i <= 7; i++) {
    const my = h * (0.12 * i);
    const mx = w * (0.1 + 0.1 * i);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx - 80 - rnd() * 40, my - 30);
    ctx.moveTo(mx, my);
    ctx.lineTo(mx + 80 + rnd() * 40, my - 30);
    ctx.stroke();
  }
  ctx.restore();
}

function drawDragonFruitMesh(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  mode: string
) {
  // Gel-like cellular web
  for (let i = 0; i < 40; i++) {
    const cx = rnd() * w;
    const cy = rnd() * (h - 60);
    const r = 25 + rnd() * 35;

    ctx.save();
    ctx.strokeStyle = mode === 'segmented' ? '#ec4899' : '#475569';
    ctx.fillStyle = mode === 'segmented' ? 'rgba(236, 72, 153, 0.15)' : '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function addSEMNoise(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number
) {
  const imgData = ctx.getImageData(0, 0, w, h - 38);
  const data = imgData.data;
  const len = data.length;

  for (let i = 0; i < len; i += 4) {
    const noise = (rnd() - 0.5) * 18;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);
}

function drawSEMBanner(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  residue: ReferenceResidue
) {
  const bannerH = 38;
  const bannerY = h - bannerH;

  // Banner background
  ctx.fillStyle = '#080b11';
  ctx.fillRect(0, bannerY, w, bannerH);

  // Divider top line
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, bannerY);
  ctx.lineTo(w, bannerY);
  ctx.stroke();

  // Calibration scale bar on left
  const barLenPx = 70;
  const barX = 14;
  const barY = bannerY + 16;

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(barX, barY);
  ctx.lineTo(barX + barLenPx, barY);
  // End ticks
  ctx.moveTo(barX, barY - 4);
  ctx.lineTo(barX, barY + 4);
  ctx.moveTo(barX + barLenPx, barY - 4);
  ctx.lineTo(barX + barLenPx, barY + 4);
  ctx.stroke();

  // Scale text
  ctx.fillStyle = '#f1f5f9';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText(`${residue.scaleBarUm} µm`, barX + barLenPx + 8, barY + 3);

  // Telemetry metadata right aligned
  const metaText = `${residue.detectorInfo} · MAG ${residue.magnification}`;
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  ctx.fillText(metaText, w - 14, barY + 3);
  ctx.textAlign = 'left';
}

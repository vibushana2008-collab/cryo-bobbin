/**
 * Renders the Cryo Bobbin frozen storage vault environment:
 * icy perimeter walls, frozen cryo pipes, metallic bobbin machines,
 * frost-covered tiled floor, and cold atmospheric lighting.
 */
export class FrozenVault {
  /**
   * @param {number} width
   * @param {number} height
   */
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.wallThickness = 56;
    this.time = 0;

    // Playable interior bounds
    this.bounds = {
      left: this.wallThickness + 12,
      right: width - this.wallThickness - 12,
      top: this.wallThickness + 44,
      bottom: height - this.wallThickness - 8,
    };

    // Metallic bobbin machines arranged in the vault
    this.machines = [
      { x: 190, y: 205, w: 120, h: 74, speed: 1.4, phase: 0.2, label: 'B-01' },
      { x: 650, y: 205, w: 120, h: 74, speed: -1.1, phase: 1.4, label: 'B-02' },
      { x: 190, y: 385, w: 120, h: 74, speed: 0.9, phase: 2.7, label: 'B-03' },
      { x: 650, y: 385, w: 120, h: 74, speed: -1.6, phase: 3.9, label: 'B-04' },
    ];

    // Drifting cold mist / frost motes
    this.motes = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 97.3) % width,
      y: (i * 53.7) % height,
      r: 0.8 + (i % 4) * 0.55,
      vx: 8 + (i % 5) * 3,
      vy: 4 + (i % 3) * 2.5,
      alpha: 0.15 + (i % 6) * 0.06,
    }));

    // Static frost patches on the floor
    this.frostPatches = [
      { x: 135, y: 150, rx: 95, ry: 48 },
      { x: 830, y: 155, rx: 88, ry: 42 },
      { x: 140, y: 490, rx: 105, ry: 50 },
      { x: 820, y: 485, rx: 100, ry: 46 },
      { x: 480, y: 325, rx: 120, ry: 58 },
      { x: 480, y: 140, rx: 80, ry: 32 },
    ];

    // Static icicle clusters along the top inner wall
    this.icicles = Array.from({ length: 34 }, (_, i) => ({
      x: this.wallThickness + 16 + i * 25,
      len: 8 + ((i * 19) % 22),
      w: 5 + ((i * 7) % 6),
    }));

    // Brittle frost fractures across floor and walls
    this.floorFractures = [
      [{ x: 118, y: 125 }, { x: 155, y: 162 }, { x: 192, y: 170 }, { x: 220, y: 202 }],
      [{ x: 155, y: 162 }, { x: 138, y: 204 }, { x: 112, y: 228 }],
      [{ x: 760, y: 138 }, { x: 795, y: 176 }, { x: 836, y: 190 }, { x: 858, y: 235 }],
      [{ x: 795, y: 176 }, { x: 774, y: 218 }],
      [{ x: 124, y: 455 }, { x: 168, y: 482 }, { x: 214, y: 472 }, { x: 256, y: 505 }],
      [{ x: 710, y: 478 }, { x: 758, y: 492 }, { x: 805, y: 468 }, { x: 846, y: 498 }],
      [{ x: 432, y: 310 }, { x: 468, y: 332 }, { x: 512, y: 318 }, { x: 540, y: 348 }],
    ];
    this.wallFractures = [
      [{ x: 18, y: 118 }, { x: 44, y: 134 }, { x: 56, y: 156 }],
      [{ x: 942, y: 270 }, { x: 916, y: 288 }, { x: 904, y: 312 }],
      [{ x: 288, y: 12 }, { x: 304, y: 40 }, { x: 320, y: 56 }],
      [{ x: 660, y: 588 }, { x: 642, y: 562 }, { x: 626, y: 544 }],
    ];

    // Moving frost fractures that shift position across the vault floor
    this.movingFractures = [
      {
        baseX: 390, baseY: 265, ampX: 90, ampY: 18, speed: 0.75, phase: 0,
        offsets: [{ x: -38, y: -12 }, { x: -10, y: 6 }, { x: 18, y: -8 }, { x: 42, y: 14 }],
        points: [],
      },
      {
        baseX: 570, baseY: 365, ampX: 85, ampY: 22, speed: -0.9, phase: 1.6,
        offsets: [{ x: -34, y: 14 }, { x: -6, y: -10 }, { x: 22, y: 8 }, { x: 40, y: -12 }],
        points: [],
      },
    ];
    this._updateMovingFractures();
  }

  _updateMovingFractures() {
    for (const mf of this.movingFractures) {
      const cx = mf.baseX + Math.sin(this.time * mf.speed + mf.phase) * mf.ampX;
      const cy = mf.baseY + Math.cos(this.time * mf.speed * 0.8 + mf.phase) * mf.ampY;
      mf.points = mf.offsets.map((o) => ({ x: cx + o.x, y: cy + o.y }));
    }
  }

  getAllFloorFractures() {
    return this.floorFractures.concat(this.movingFractures.map((mf) => mf.points));
  }

  /**
   * @param {number} dt
   */
  update(dt) {
    this.time += dt;
    this._updateMovingFractures();

    for (const m of this.motes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x > this.width + 10) m.x = -10;
      if (m.y > this.height + 10) m.y = -10;
    }
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   */
  render(ctx) {
    this._drawFloor(ctx);
    this._drawIcyWalls(ctx);
    this._drawFrostFractures(ctx);
    this._drawVaultDoor(ctx);
    this._drawFrozenPipes(ctx);
    this._drawMachines(ctx);
    this._drawIcicles(ctx);
    this._drawColdAtmosphere(ctx);
  }

  _drawFloor(ctx) {
    const wt = this.wallThickness;

    // Base cold slate floor
    const floorGrad = ctx.createLinearGradient(0, wt, 0, this.height - wt);
    floorGrad.addColorStop(0, '#162433');
    floorGrad.addColorStop(0.5, '#1d2f42');
    floorGrad.addColorStop(1, '#13202e');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(wt, wt, this.width - wt * 2, this.height - wt * 2);

    // Steel floor tiles
    const tileW = 64;
    const tileH = 54;
    ctx.lineWidth = 1;
    for (let y = wt; y < this.height - wt; y += tileH) {
      for (let x = wt; x < this.width - wt; x += tileW) {
        ctx.strokeStyle = 'rgba(130, 190, 230, 0.11)';
        ctx.strokeRect(x, y, tileW, tileH);

        // Subtle highlight bevel
        ctx.strokeStyle = 'rgba(210, 240, 255, 0.04)';
        ctx.beginPath();
        ctx.moveTo(x + 2, y + tileH - 2);
        ctx.lineTo(x + 2, y + 2);
        ctx.lineTo(x + tileW - 2, y + 2);
        ctx.stroke();
      }
    }

    // Frost-covered floor patches
    for (const p of this.frostPatches) {
      const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.rx);
      grad.addColorStop(0, 'rgba(215, 242, 255, 0.24)');
      grad.addColorStop(0.55, 'rgba(155, 215, 245, 0.10)');
      grad.addColorStop(1, 'rgba(120, 190, 230, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center aisle guide markings
    ctx.save();
    ctx.strokeStyle = 'rgba(120, 200, 240, 0.25)';
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.width / 2, wt + 42);
    ctx.lineTo(this.width / 2, this.height - wt - 12);
    ctx.stroke();
    ctx.restore();
  }

  _drawIcyWalls(ctx) {
    const wt = this.wallThickness;

    // Outer reinforced concrete / ice shell
    const wallGrad = ctx.createLinearGradient(0, 0, 0, this.height);
    wallGrad.addColorStop(0, '#2a4158');
    wallGrad.addColorStop(0.5, '#1b2e42');
    wallGrad.addColorStop(1, '#101d2b');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, this.width, wt);
    ctx.fillRect(0, this.height - wt, this.width, wt);
    ctx.fillRect(0, 0, wt, this.height);
    ctx.fillRect(this.width - wt, 0, wt, this.height);

    // Top inner vertical wall face (gives subtle depth)
    const faceGrad = ctx.createLinearGradient(0, wt, 0, wt + 34);
    faceGrad.addColorStop(0, '#3a5875');
    faceGrad.addColorStop(0.6, '#233b52');
    faceGrad.addColorStop(1, '#162738');
    ctx.fillStyle = faceGrad;
    ctx.fillRect(wt, wt, this.width - wt * 2, 34);

    // Icy rim highlight along inner perimeter
    ctx.strokeStyle = 'rgba(195, 236, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(wt, wt, this.width - wt * 2, this.height - wt * 2);

    // Riveted wall panels along top and bottom walls
    ctx.fillStyle = 'rgba(200, 235, 255, 0.35)';
    for (let x = wt + 24; x < this.width - wt; x += 72) {
      ctx.beginPath();
      ctx.arc(x, 22, 2.2, 0, Math.PI * 2);
      ctx.arc(x, this.height - 22, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Side wall ice frost crust
    ctx.fillStyle = 'rgba(190, 232, 255, 0.16)';
    ctx.fillRect(wt, wt + 34, 10, this.height - wt * 2 - 34);
    ctx.fillRect(this.width - wt - 10, wt + 34, 10, this.height - wt * 2 - 34);
  }

  _drawFrostFractures(ctx) {
    const strokeCrack = (pts, alpha) => {
      if (pts.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Dark underside bevel
      ctx.strokeStyle = `rgba(5, 15, 28, ${alpha * 0.7})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(pts[0].x + 1, pts[0].y + 1);
      for (let i = 1; i < pts.length; i += 1) {
        ctx.lineTo(pts[i].x + 1, pts[i].y + 1);
      }
      ctx.stroke();

      // Crisp pale frost crack
      ctx.strokeStyle = `rgba(215, 245, 255, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i += 1) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
      ctx.restore();
    };

    for (const crack of this.floorFractures) strokeCrack(crack, 0.42);
    for (const crack of this.wallFractures) strokeCrack(crack, 0.58);
    for (const mf of this.movingFractures) strokeCrack(mf.points, 0.85);
  }

  _drawVaultDoor(ctx) {
    const doorW = 112;
    const doorH = 74;
    const dx = this.width / 2 - doorW / 2;
    const dy = 16;

    // Frame
    ctx.fillStyle = '#0f1b27';
    ctx.fillRect(dx - 8, dy - 4, doorW + 16, doorH + 8);
    ctx.strokeStyle = '#6ca2c7';
    ctx.lineWidth = 2;
    ctx.strokeRect(dx - 8, dy - 4, doorW + 16, doorH + 8);

    // Heavy steel door leaf
    const doorGrad = ctx.createLinearGradient(dx, dy, dx + doorW, dy + doorH);
    doorGrad.addColorStop(0, '#4a647c');
    doorGrad.addColorStop(0.5, '#30465a');
    doorGrad.addColorStop(1, '#223344');
    ctx.fillStyle = doorGrad;
    ctx.fillRect(dx, dy, doorW, doorH);

    // Circular vault locking wheel
    const cx = this.width / 2;
    const cy = dy + doorH / 2 + 4;
    ctx.strokeStyle = '#9fd3f0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 4, cy + Math.sin(a) * 4);
      ctx.lineTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
      ctx.stroke();
    }

    // Small status light above door
    const pulse = 0.7 + Math.sin(this.time * 2.5) * 0.3;
    ctx.fillStyle = `rgba(92, 225, 255, ${pulse})`;
    ctx.beginPath();
    ctx.arc(cx, dy + 8, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawFrozenPipes(ctx) {
    const drawPipe = (x1, y1, x2, y2, thickness) => {
      const isHorizontal = Math.abs(y2 - y1) < 1;
      ctx.save();

      // Pipe shadow
      ctx.strokeStyle = 'rgba(0, 8, 18, 0.5)';
      ctx.lineWidth = thickness + 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1 + 3, y1 + 4);
      ctx.lineTo(x2 + 3, y2 + 4);
      ctx.stroke();

      // Metallic pipe body
      const grad = isHorizontal
        ? ctx.createLinearGradient(0, y1 - thickness / 2, 0, y1 + thickness / 2)
        : ctx.createLinearGradient(x1 - thickness / 2, 0, x1 + thickness / 2, 0);
      grad.addColorStop(0, '#4d6f8c');
      grad.addColorStop(0.35, '#9ed0ec');
      grad.addColorStop(0.7, '#345169');
      grad.addColorStop(1, '#1d3142');
      ctx.strokeStyle = grad;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Frost crust on top/left edge
      ctx.strokeStyle = 'rgba(225, 246, 255, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (isHorizontal) {
        ctx.moveTo(x1, y1 - thickness / 2 + 2);
        ctx.lineTo(x2, y2 - thickness / 2 + 2);
      } else {
        ctx.moveTo(x1 - thickness / 2 + 2, y1);
        ctx.lineTo(x2 - thickness / 2 + 2, y2);
      }
      ctx.stroke();

      // Pipe flanges
      ctx.fillStyle = '#5a7f9e';
      const count = isHorizontal ? Math.floor(Math.abs(x2 - x1) / 110) : Math.floor(Math.abs(y2 - y1) / 110);
      for (let i = 1; i < count; i += 1) {
        const t = i / count;
        const fx = x1 + (x2 - x1) * t;
        const fy = y1 + (y2 - y1) * t;
        if (isHorizontal) {
          ctx.fillRect(fx - 4, fy - thickness / 2 - 4, 8, thickness + 8);
        } else {
          ctx.fillRect(fx - thickness / 2 - 4, fy - 4, thickness + 8, 8);
        }
      }

      ctx.restore();
    };

    // Upper horizontal cryo feed pipes (flanking the vault door)
    drawPipe(22, 38, this.width / 2 - 74, 38, 16);
    drawPipe(this.width / 2 + 74, 38, this.width - 22, 38, 16);

    // Side vertical cryo manifolds
    drawPipe(30, 42, 30, this.height - 32, 16);
    drawPipe(this.width - 30, 42, this.width - 30, this.height - 32, 16);

    // Bottom return pipe
    drawPipe(34, this.height - 28, this.width - 34, this.height - 28, 14);

    // Valve wheels on the left and right manifolds
    this._drawValve(ctx, 30, 240, '#e07a5f');
    this._drawValve(ctx, this.width - 30, 390, '#72c2e8');
  }

  _drawValve(ctx, x, y, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x, y + 10);
    ctx.stroke();
    ctx.restore();
  }

  _drawMachines(ctx) {
    for (const m of this.machines) {
      ctx.save();

      // Floor drop shadow
      ctx.fillStyle = 'rgba(2, 10, 20, 0.55)';
      ctx.beginPath();
      ctx.roundRect(m.x + 8, m.y + 10, m.w, m.h, 8);
      ctx.fill();

      // Metallic chassis
      const bodyGrad = ctx.createLinearGradient(m.x, m.y, m.x, m.y + m.h);
      bodyGrad.addColorStop(0, '#5a738a');
      bodyGrad.addColorStop(0.5, '#33485c');
      bodyGrad.addColorStop(1, '#1f2e3d');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(m.x, m.y, m.w, m.h, 8);
      ctx.fill();

      ctx.strokeStyle = 'rgba(180, 224, 248, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Frost cap on top edge
      ctx.fillStyle = 'rgba(220, 245, 255, 0.35)';
      ctx.fillRect(m.x + 8, m.y + 2, m.w - 16, 4);

      // Rotating bobbin spool in the center
      const sx = m.x + m.w * 0.42;
      const sy = m.y + m.h / 2;
      const sr = 20;
      const angle = this.time * m.speed + m.phase;

      // Spool well
      ctx.fillStyle = '#0f1a26';
      ctx.beginPath();
      ctx.arc(sx, sy, sr + 5, 0, Math.PI * 2);
      ctx.fill();

      // Glowing cryo filament wound around bobbin
      ctx.fillStyle = '#4fc3f7';
      ctx.beginPath();
      ctx.arc(sx, sy, sr - 1, 0, Math.PI * 2);
      ctx.fill();

      // Metallic spool flange & spokes
      ctx.strokeStyle = '#cfe8f7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, sr - 5, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 3; i += 1) {
        const a = angle + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(a) * 4, sy + Math.sin(a) * 4);
        ctx.lineTo(sx + Math.cos(a) * (sr - 5), sy + Math.sin(a) * (sr - 5));
        ctx.stroke();
      }

      // Control panel & blinking LEDs on right side
      const px = m.x + m.w - 34;
      const py = m.y + 14;
      ctx.fillStyle = '#142230';
      ctx.fillRect(px, py, 24, m.h - 28);

      const ledPulse = 0.55 + Math.sin(this.time * 3.5 + m.phase) * 0.45;
      ctx.fillStyle = `rgba(100, 235, 255, ${ledPulse})`;
      ctx.beginPath();
      ctx.arc(px + 12, py + 12, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#5eead4';
      ctx.beginPath();
      ctx.arc(px + 12, py + 24, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Machine label
      ctx.fillStyle = 'rgba(210, 235, 250, 0.75)';
      ctx.font = 'bold 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(m.label, m.x + 8, m.y + m.h - 8);

      ctx.restore();
    }
  }

  _drawIcicles(ctx) {
    const baseY = this.wallThickness + 2;
    ctx.fillStyle = 'rgba(205, 240, 255, 0.72)';
    for (const ic of this.icicles) {
      // Skip directly across the vault door opening
      if (ic.x > this.width / 2 - 58 && ic.x < this.width / 2 + 58) continue;

      ctx.beginPath();
      ctx.moveTo(ic.x - ic.w / 2, baseY);
      ctx.lineTo(ic.x + ic.w / 2, baseY);
      ctx.lineTo(ic.x, baseY + ic.len);
      ctx.closePath();
      ctx.fill();
    }
  }

  _drawColdAtmosphere(ctx) {
    // Overhead cool light pools
    const lights = [
      { x: 250, y: 240, r: 220 },
      { x: 710, y: 240, r: 220 },
      { x: 480, y: 310, r: 260 },
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const l of lights) {
      const grad = ctx.createRadialGradient(l.x, l.y, 12, l.x, l.y, l.r);
      grad.addColorStop(0, 'rgba(130, 215, 255, 0.14)');
      grad.addColorStop(0.55, 'rgba(70, 150, 210, 0.06)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Drifting cold frost motes
    for (const m of this.motes) {
      ctx.fillStyle = `rgba(215, 245, 255, ${m.alpha})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle cold vignette around the vault edges
    const vig = ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      this.height * 0.34,
      this.width / 2,
      this.height / 2,
      this.width * 0.68
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(4, 14, 26, 0.58)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.width, this.height);
  }
}

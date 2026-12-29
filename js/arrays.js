/**
 * Defines multiple frost-vault bobbin arrays containing rotating spools,
 * thread guides, winding points, connecting mechanisms, and color barriers.
 */

export const BARRIER_COLORS = {
  cyan: { name: 'Cryo Cyan', hex: '#4fc3f7', glow: 'rgba(79, 195, 247, 0.45)' },
  amber: { name: 'Thermal Amber', hex: '#f6ad55', glow: 'rgba(246, 173, 85, 0.45)' },
  violet: { name: 'Ion Violet', hex: '#b794f4', glow: 'rgba(183, 148, 244, 0.45)' },
};

export function createPrograms() {
  return [
    {
      id: 'PRG-01',
      name: 'ALPHA LOOP',
      spools: [
        { id: 'S1', x: 250, y: 242, color: 'cyan', capacity: 100, used: 38, target: 65, speed: 1.5, tension: 0.46 },
        { id: 'S2', x: 710, y: 242, color: 'amber', capacity: 100, used: 52, target: 70, speed: -1.2, tension: 0.62 },
      ],
      guides: [
        { id: 'G1', x: 385, y: 242 },
        { id: 'G2', x: 575, y: 242 },
        { id: 'G3', x: 480, y: 345 },
      ],
      windPoints: [
        { id: 'W1', x: 480, y: 185, color: 'cyan' },
        { id: 'W2', x: 480, y: 425, color: 'amber' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'amber' },
        { from: 'G2', to: 'G3', color: 'amber' },
        { from: 'G3', to: 'W2', color: 'amber' },
      ],
      barriers: [
        { id: 'BR-1', x: 425, y: 145, w: 110, h: 12, color: 'cyan', threshold: 60 },
        { id: 'BR-2', x: 425, y: 470, w: 110, h: 12, color: 'amber', threshold: 65 },
      ],
    },
    {
      id: 'PRG-02',
      name: 'CROSS MANIFOLD',
      spools: [
        { id: 'S1', x: 250, y: 242, color: 'cyan', capacity: 100, used: 45, target: 75, speed: 1.8, tension: 0.54 },
        { id: 'S2', x: 710, y: 422, color: 'violet', capacity: 100, used: 30, target: 65, speed: -1.6, tension: 0.39 },
      ],
      guides: [
        { id: 'G1', x: 380, y: 310 },
        { id: 'G2', x: 580, y: 310 },
        { id: 'G3', x: 480, y: 240 },
        { id: 'G4', x: 480, y: 390 },
      ],
      windPoints: [
        { id: 'W1', x: 580, y: 205, color: 'cyan' },
        { id: 'W2', x: 380, y: 425, color: 'violet' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'G3', color: 'cyan' },
        { from: 'G3', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'violet' },
        { from: 'G2', to: 'G4', color: 'violet' },
        { from: 'G4', to: 'W2', color: 'violet' },
      ],
      barriers: [
        { id: 'BR-1', x: 350, y: 155, w: 96, h: 12, color: 'cyan', threshold: 70 },
        { id: 'BR-2', x: 514, y: 468, w: 96, h: 12, color: 'violet', threshold: 60 },
      ],
    },
    {
      id: 'PRG-03',
      name: 'TRIPLE LOCK',
      spools: [
        { id: 'S1', x: 250, y: 242, color: 'cyan', capacity: 100, used: 25, target: 60, speed: 1.4, tension: 0.34 },
        { id: 'S2', x: 710, y: 242, color: 'amber', capacity: 100, used: 40, target: 70, speed: -1.3, tension: 0.50 },
        { id: 'S3', x: 250, y: 422, color: 'violet', capacity: 100, used: 60, target: 80, speed: 2.0, tension: 0.72 },
      ],
      guides: [
        { id: 'G1', x: 390, y: 220 },
        { id: 'G2', x: 570, y: 220 },
        { id: 'G3', x: 390, y: 400 },
        { id: 'G4', x: 480, y: 315 },
      ],
      windPoints: [
        { id: 'W1', x: 480, y: 175, color: 'cyan' },
        { id: 'W2', x: 640, y: 385, color: 'amber' },
        { id: 'W3', x: 480, y: 455, color: 'violet' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'amber' },
        { from: 'G2', to: 'G4', color: 'amber' },
        { from: 'G4', to: 'W2', color: 'amber' },
        { from: 'S3', to: 'G3', color: 'violet' },
        { from: 'G3', to: 'W3', color: 'violet' },
      ],
      barriers: [
        { id: 'BR-1', x: 345, y: 145, w: 80, h: 12, color: 'cyan', threshold: 55 },
        { id: 'BR-2', x: 535, y: 145, w: 80, h: 12, color: 'amber', threshold: 65 },
        { id: 'BR-3', x: 430, y: 485, w: 100, h: 12, color: 'violet', threshold: 75 },
      ],
    },
  ];
}

export class BobbinArraySystem {
  constructor() {
    this.programs = createPrograms();
    this.activeIndex = 0;
    this.selectedSpoolIndex = 0;
    this.time = 0;
    this.draggingSpoolIndex = -1;
    this.lastDragAngle = 0;
    this.windPulses = [];
  }

  get activeProgram() {
    return this.programs[this.activeIndex];
  }

  get selectedSpool() {
    const p = this.activeProgram;
    return p.spools[this.selectedSpoolIndex] || p.spools[0];
  }

  selectProgram(index) {
    if (index < 0 || index >= this.programs.length) return;
    this.activeIndex = index;
    this.selectedSpoolIndex = 0;
  }

  selectSpool(index) {
    const p = this.activeProgram;
    if (index < 0 || index >= p.spools.length) return;
    this.selectedSpoolIndex = index;
  }

  cycleSpool() {
    const p = this.activeProgram;
    this.selectedSpoolIndex = (this.selectedSpoolIndex + 1) % p.spools.length;
  }

  adjustSelected(delta) {
    const s = this.selectedSpool;
    s.used = Math.max(0, Math.min(s.capacity, s.used + delta));
    s.tension = Math.max(0.08, Math.min(0.98, s.used / s.capacity));
  }

  resetActiveProgram() {
    const fresh = createPrograms();
    this.programs[this.activeIndex] = fresh[this.activeIndex];
    this.selectedSpoolIndex = 0;
  }

  rotateSelected(delta) {
    const s = this.selectedSpool;
    s.angle = (s.angle || 0) + delta * 0.12;
    this.adjustSelected(delta);
  }

  windSelectedPoint() {
    const p = this.activeProgram;
    const s = this.selectedSpool;
    const wp = p.windPoints.find((w) => w.color === s.color);
    if (!wp) return false;
    this.adjustSelected(10);
    s.angle = (s.angle || 0) + 1.1;
    this.windPulses.push({ x: wp.x, y: wp.y, color: s.color, life: 0.45 });
    return true;
  }

  startDrag(x, y) {
    const p = this.activeProgram;
    for (let i = 0; i < p.spools.length; i += 1) {
      const s = p.spools[i];
      if (Math.hypot(x - s.x, y - s.y) <= 34) {
        this.selectedSpoolIndex = i;
        this.draggingSpoolIndex = i;
        this.lastDragAngle = Math.atan2(y - s.y, x - s.x);
        return true;
      }
    }
    return false;
  }

  updateDrag(x, y) {
    if (this.draggingSpoolIndex === -1) return false;
    const s = this.activeProgram.spools[this.draggingSpoolIndex];
    if (!s) return false;
    const currentAngle = Math.atan2(y - s.y, x - s.x);
    let delta = currentAngle - this.lastDragAngle;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    this.lastDragAngle = currentAngle;

    s.angle = (s.angle || 0) + delta;
    this.adjustSelected(delta * 14);
    return true;
  }

  endDrag() {
    this.draggingSpoolIndex = -1;
  }

  handleClick(x, y) {
    const p = this.activeProgram;
    // Check spools first
    for (let i = 0; i < p.spools.length; i += 1) {
      const s = p.spools[i];
      if (Math.hypot(x - s.x, y - s.y) <= 32) {
        this.selectedSpoolIndex = i;
        return true;
      }
    }
    // Check winding points to wind thread onto the selected spool
    for (const wp of p.windPoints) {
      if (Math.hypot(x - wp.x, y - wp.y) <= 22) {
        const s = this.selectedSpool;
        if (s.color === wp.color) {
          this.adjustSelected(10);
          s.angle = (s.angle || 0) + 1.1;
          this.windPulses.push({ x: wp.x, y: wp.y, color: wp.color, life: 0.45 });
          return true;
        }
      }
    }
    return false;
  }

  isBarrierSynced(barrier) {
    const p = this.activeProgram;
    const spool = p.spools.find((s) => s.color === barrier.color);
    return Boolean(spool && spool.used >= barrier.threshold);
  }

  update(dt) {
    this.time += dt;
    for (let i = this.windPulses.length - 1; i >= 0; i -= 1) {
      this.windPulses[i].life -= dt;
      if (this.windPulses[i].life <= 0) {
        this.windPulses.splice(i, 1);
      }
    }
  }

  _findNode(id) {
    const p = this.activeProgram;
    return (
      p.spools.find((s) => s.id === id) ||
      p.guides.find((g) => g.id === id) ||
      p.windPoints.find((w) => w.id === id)
    );
  }

  render(ctx) {
    const p = this.activeProgram;

    // 1. Connecting thread mechanisms
    for (const link of p.links) {
      const a = this._findNode(link.from);
      const b = this._findNode(link.to);
      if (!a || !b) continue;

      const palette = BARRIER_COLORS[link.color] || BARRIER_COLORS.cyan;
      const spool = p.spools.find((s) => s.color === link.color);
      const tension = spool ? spool.tension : 0.5;

      ctx.save();
      ctx.strokeStyle = palette.glow;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.strokeStyle = palette.hex;
      ctx.lineWidth = 1.5 + tension * 1.8;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -this.time * (22 + tension * 48);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Color-coded barriers
    for (const br of p.barriers) {
      const palette = BARRIER_COLORS[br.color] || BARRIER_COLORS.cyan;
      const synced = this.isBarrierSynced(br);

      ctx.save();
      ctx.fillStyle = synced ? 'rgba(94, 234, 212, 0.28)' : palette.glow;
      ctx.strokeStyle = synced ? '#5eead4' : palette.hex;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(br.x, br.y, br.w, br.h, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e6f4ff';
      ctx.font = 'bold 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        synced ? `${br.id} OPEN` : `${br.id} ${br.threshold}%`,
        br.x + br.w / 2,
        br.y - 5
      );
      ctx.restore();
    }

    // 3. Thread guides (pulleys)
    for (const g of p.guides) {
      ctx.save();
      ctx.fillStyle = '#1b2b3b';
      ctx.strokeStyle = '#9cc9e8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#d7f0ff';
      ctx.beginPath();
      ctx.arc(g.x, g.y, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(200, 230, 250, 0.75)';
      ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(g.id, g.x, g.y + 22);
      ctx.restore();
    }

    // 4. Winding points (anchor nodes)
    for (const w of p.windPoints) {
      const palette = BARRIER_COLORS[w.color] || BARRIER_COLORS.cyan;
      const pulse = 1 + Math.sin(this.time * 4) * 0.12;
      ctx.save();
      ctx.strokeStyle = palette.hex;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w.x, w.y, 14 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#0f1c29';
      ctx.beginPath();
      ctx.arc(w.x, w.y, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.hex;
      ctx.beginPath();
      ctx.arc(w.x, w.y, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e6f4ff';
      ctx.font = 'bold 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(w.id, w.x, w.y + 25);
      ctx.restore();
    }

    // 4b. Winding pulse rings
    for (const pulse of this.windPulses) {
      const palette = BARRIER_COLORS[pulse.color] || BARRIER_COLORS.cyan;
      const t = 1 - pulse.life / 0.45;
      ctx.save();
      ctx.strokeStyle = palette.hex;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, 12 + t * 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Rotating spools (with selection ring & capacity arc)
    p.spools.forEach((s, idx) => {
      const palette = BARRIER_COLORS[s.color] || BARRIER_COLORS.cyan;
      const isSelected = idx === this.selectedSpoolIndex;
      const angle = (s.angle || 0) + this.time * s.speed * 0.35;
      const ratio = s.used / s.capacity;

      ctx.save();

      if (isSelected) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 31, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Capacity arc
      ctx.strokeStyle = palette.hex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 26, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2);
      ctx.stroke();

      // Rotating spool hub
      ctx.fillStyle = '#0e1a26';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.hex;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#e6f4ff';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        const a = angle + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.moveTo(s.x + Math.cos(a) * 3, s.y + Math.sin(a) * 3);
        ctx.lineTo(s.x + Math.cos(a) * 16, s.y + Math.sin(a) * 16);
        ctx.stroke();
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${s.id} ${Math.round(s.used)}%`, s.x, s.y + 42);
      ctx.restore();
    });
  }
}

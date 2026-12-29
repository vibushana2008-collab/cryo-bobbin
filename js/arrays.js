/**
 * Defines multiple frost-vault bobbin arrays containing rotating spools,
 * thread guides, winding points, connecting mechanisms, and color barriers.
 */

export const BARRIER_COLORS = {
  cyan: { name: 'Cryo Cyan', hex: '#4fc3f7', glow: 'rgba(79, 195, 247, 0.45)', rule: 'Optimal 35–78%' },
  amber: { name: 'Thermal Amber', hex: '#f6ad55', glow: 'rgba(246, 173, 85, 0.45)', rule: 'Steady 50–78%' },
  red: { name: 'Lockdown Red', hex: '#f87171', glow: 'rgba(248, 113, 113, 0.45)', rule: 'Pattern + 35–78%' },
};

export function createPrograms() {
  return [
    {
      id: 'TUT-00',
      name: 'TUTORIAL ROOM',
      isTutorial: true,
      spools: [
        { id: 'S1', x: 270, y: 310, color: 'cyan', capacity: 100, used: 20, target: 45, speed: 1.2, tension: 0.28 },
      ],
      guides: [
        { id: 'G1', x: 480, y: 310 },
      ],
      windPoints: [
        { id: 'W1', x: 690, y: 310, color: 'cyan' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'W1', color: 'cyan' },
      ],
      barriers: [
        { id: 'BR-1', x: 425, y: 225, w: 110, h: 12, color: 'cyan', threshold: 45 },
      ],
      seamPattern: [
        { spoolId: 'S1', dir: 'CW' },
      ],
    },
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
      seamPattern: [
        { spoolId: 'S1', dir: 'CW' },
        { spoolId: 'S2', dir: 'CW' },
      ],
    },
    {
      id: 'PRG-02',
      name: 'CROSS MANIFOLD',
      spools: [
        { id: 'S1', x: 250, y: 242, color: 'cyan', capacity: 100, used: 45, target: 75, speed: 1.8, tension: 0.54 },
        { id: 'S2', x: 710, y: 422, color: 'red', capacity: 100, used: 30, target: 65, speed: -1.6, tension: 0.39 },
      ],
      guides: [
        { id: 'G1', x: 380, y: 310 },
        { id: 'G2', x: 580, y: 310 },
        { id: 'G3', x: 480, y: 240 },
        { id: 'G4', x: 480, y: 390 },
      ],
      windPoints: [
        { id: 'W1', x: 580, y: 205, color: 'cyan' },
        { id: 'W2', x: 380, y: 425, color: 'red' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'G3', color: 'cyan' },
        { from: 'G3', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'red' },
        { from: 'G2', to: 'G4', color: 'red' },
        { from: 'G4', to: 'W2', color: 'red' },
      ],
      barriers: [
        { id: 'BR-1', x: 350, y: 155, w: 96, h: 12, color: 'cyan', threshold: 70 },
        { id: 'BR-2', x: 514, y: 468, w: 96, h: 12, color: 'red', threshold: 60 },
      ],
      seamPattern: [
        { spoolId: 'S2', dir: 'CCW' },
        { spoolId: 'S1', dir: 'CW' },
      ],
    },
    {
      id: 'PRG-03',
      name: 'TRIPLE LOCK',
      spools: [
        { id: 'S1', x: 250, y: 242, color: 'cyan', capacity: 100, used: 25, target: 60, speed: 1.4, tension: 0.34 },
        { id: 'S2', x: 710, y: 242, color: 'amber', capacity: 100, used: 40, target: 70, speed: -1.3, tension: 0.50 },
        { id: 'S3', x: 250, y: 422, color: 'red', capacity: 100, used: 60, target: 80, speed: 2.0, tension: 0.72 },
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
        { id: 'W3', x: 480, y: 455, color: 'red' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'amber' },
        { from: 'G2', to: 'G4', color: 'amber' },
        { from: 'G4', to: 'W2', color: 'amber' },
        { from: 'S3', to: 'G3', color: 'red' },
        { from: 'G3', to: 'W3', color: 'red' },
      ],
      barriers: [
        { id: 'BR-1', x: 345, y: 145, w: 80, h: 12, color: 'cyan', threshold: 55 },
        { id: 'BR-2', x: 535, y: 145, w: 80, h: 12, color: 'amber', threshold: 65 },
        { id: 'BR-3', x: 430, y: 485, w: 100, h: 12, color: 'red', threshold: 75 },
      ],
      seamPattern: [
        { spoolId: 'S1', dir: 'CW' },
        { spoolId: 'S3', dir: 'CCW' },
        { spoolId: 'S2', dir: 'CW' },
      ],
    },
    {
      id: 'PRG-04',
      name: 'DEEP CRYO VAULT',
      spools: [
        { id: 'S1', x: 220, y: 215, color: 'cyan', capacity: 100, used: 20, target: 65, speed: 1.7, tension: 0.30 },
        { id: 'S2', x: 740, y: 215, color: 'amber', capacity: 100, used: 35, target: 70, speed: -1.5, tension: 0.48 },
        { id: 'S3', x: 480, y: 455, color: 'red', capacity: 100, used: 30, target: 75, speed: 2.1, tension: 0.42 },
      ],
      guides: [
        { id: 'G1', x: 350, y: 215 },
        { id: 'G2', x: 610, y: 215 },
        { id: 'G3', x: 350, y: 345 },
        { id: 'G4', x: 610, y: 345 },
        { id: 'G5', x: 480, y: 280 },
      ],
      windPoints: [
        { id: 'W1', x: 480, y: 165, color: 'cyan' },
        { id: 'W2', x: 720, y: 390, color: 'amber' },
        { id: 'W3', x: 240, y: 390, color: 'red' },
        { id: 'W4', x: 480, y: 365, color: 'cyan' },
      ],
      links: [
        { from: 'S1', to: 'G1', color: 'cyan' },
        { from: 'G1', to: 'G5', color: 'cyan' },
        { from: 'G5', to: 'W1', color: 'cyan' },
        { from: 'S2', to: 'G2', color: 'amber' },
        { from: 'G2', to: 'G4', color: 'amber' },
        { from: 'G4', to: 'W2', color: 'amber' },
        { from: 'S3', to: 'G3', color: 'red' },
        { from: 'G3', to: 'W3', color: 'red' },
      ],
      barriers: [
        { id: 'BR-1', x: 320, y: 145, w: 96, h: 12, color: 'cyan', threshold: 60 },
        { id: 'BR-2', x: 544, y: 145, w: 96, h: 12, color: 'amber', threshold: 65 },
        { id: 'BR-3', x: 425, y: 498, w: 110, h: 12, color: 'red', threshold: 70 },
      ],
      seamPattern: [
        { spoolId: 'S1', dir: 'CW' },
        { spoolId: 'S2', dir: 'CCW' },
        { spoolId: 'S3', dir: 'CW' },
        { spoolId: 'S1', dir: 'CCW' },
      ],
      hazards: [
        { x: 480, y: 230, baseX: 480, ampX: 165, speed: 1.5, phase: 0, r: 14 },
        { x: 480, y: 375, baseX: 480, ampX: 190, speed: -1.9, phase: 1.4, r: 14 },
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
    this.seamStep = 0;
    this.seamWarning = '';

    // Dynamic barrier phase cycle (cyan -> amber -> red)
    this.phaseOrder = ['cyan', 'amber', 'red'];
    this.phaseDuration = 4.0;
    this.phaseTimer = 0;
    this.phaseIndex = 0;

    // Collision penalty tracking
    this.penalties = 0;
    this.collisionCooldown = 0;
    this.collisionFlashes = [];
  }

  _getSchedule() {
    const schedules = {
      'TUT-00': [
        { phase: 'cyan', duration: 5.0 },
        { phase: 'amber', duration: 3.5 },
        { phase: 'red', duration: 3.5 },
      ],
      'PRG-01': [
        { phase: 'cyan', duration: 4.0 },
        { phase: 'amber', duration: 3.5 },
        { phase: 'red', duration: 3.5 },
      ],
      'PRG-02': [
        { phase: 'cyan', duration: 3.2 },
        { phase: 'red', duration: 2.8 },
        { phase: 'amber', duration: 3.0 },
        { phase: 'red', duration: 2.5 },
      ],
      'PRG-03': [
        { phase: 'amber', duration: 2.5 },
        { phase: 'cyan', duration: 2.8 },
        { phase: 'red', duration: 2.4 },
        { phase: 'amber', duration: 2.0 },
      ],
      'PRG-04': [
        { phase: 'red', duration: 2.2 },
        { phase: 'cyan', duration: 2.4 },
        { phase: 'amber', duration: 2.0 },
        { phase: 'cyan', duration: 1.8 },
        { phase: 'red', duration: 2.2 },
      ],
    };
    return schedules[this.activeProgram.id] || schedules['PRG-01'];
  }

  getActivePhase() {
    const sched = this._getSchedule();
    return sched[this.phaseIndex % sched.length].phase;
  }

  getPhaseTimeLeft() {
    const sched = this._getSchedule();
    return Math.max(0, sched[this.phaseIndex % sched.length].duration - this.phaseTimer);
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
    this.seamStep = 0;
    this.seamWarning = '';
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

  getTensionRange() {
    return { min: 0.35, max: 0.78 };
  }

  getTensionStatus(spool) {
    const { min, max } = this.getTensionRange();
    if (spool.tension < min) return 'SLACK';
    if (spool.tension > max) return 'OVER';
    return 'OPTIMAL';
  }

  getRemaining(spool) {
    return Math.max(0, spool.capacity - spool.used);
  }

  adjustSelected(delta) {
    const s = this.selectedSpool;
    // Block further winding if the spool has no remaining thread
    if (delta > 0 && this.getRemaining(s) <= 0) return;
    s.used = Math.max(0, Math.min(s.capacity, s.used + delta));
    const targetTension = s.used / s.capacity;
    // Slight dynamic surge when winding quickly so players manage tension
    const surge = delta > 0 ? 0.06 : -0.04;
    s.tension = Math.max(0.05, Math.min(0.99, targetTension + surge));
  }

  resetActiveProgram() {
    const fresh = createPrograms();
    this.programs[this.activeIndex] = fresh[this.activeIndex];
    this.selectedSpoolIndex = 0;
    this.seamStep = 0;
    this.seamWarning = '';
    this.penalties = 0;
    this.collisionCooldown = 0;
    this.collisionFlashes = [];
  }

  _distToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }

  checkCollisions(fractures) {
    if (this.collisionCooldown > 0) return false;
    const p = this.activeProgram;

    for (const spool of p.spools) {
      const progress = Math.max(0, Math.min(1, spool.used / spool.capacity));
      if (progress <= 0.02 || progress >= 0.99) continue;

      const path = this._getSpoolPath(spool);
      const activeDist = path.totalLength * progress;
      let tipX = path.points[0].x;
      let tipY = path.points[0].y;
      for (const seg of path.segments) {
        if (activeDist <= seg.start) break;
        const t = Math.min(1, (activeDist - seg.start) / (seg.len || 1));
        tipX = seg.a.x + (seg.b.x - seg.a.x) * t;
        tipY = seg.a.y + (seg.b.y - seg.a.y) * t;
      }

      // 1. Check collision with other bobbin mechanisms (spools)
      for (const other of p.spools) {
        if (other.id === spool.id) continue;
        if (Math.hypot(tipX - other.x, tipY - other.y) <= 24) {
          this._applyPenalty(spool, tipX, tipY, `SPOOL SNAG (${other.id})! -6 THREAD`);
          return true;
        }
      }

      // 2. Check collision with dangerous frost fractures
      for (const crack of fractures) {
        for (let i = 0; i < crack.length - 1; i += 1) {
          const d = this._distToSegment(tipX, tipY, crack[i].x, crack[i].y, crack[i + 1].x, crack[i + 1].y);
          if (d <= 14) {
            this._applyPenalty(spool, tipX, tipY, 'FRACTURE HIT! -6 THREAD');
            return true;
          }
        }
      }

      // 3. Check collision with moving cryo hazards
      for (const h of p.hazards || []) {
        if (Math.hypot(tipX - h.x, tipY - h.y) <= h.r + 10) {
          this._applyPenalty(spool, tipX, tipY, 'HAZARD HIT! -6 THREAD');
          return true;
        }
      }
    }
    return false;
  }

  _applyPenalty(spool, x, y, message) {
    spool.used = Math.max(0, spool.used - 6);
    spool.tension = Math.max(0.05, Math.min(0.99, spool.used / spool.capacity));
    this.penalties += 1;
    this.collisionCooldown = 1.2;
    this.seamWarning = `${message} (Penalties: ${this.penalties})`;
    this.collisionFlashes.push({ x, y, life: 0.55 });
  }

  rotateSelected(delta) {
    const s = this.selectedSpool;
    const activePhase = this.getActivePhase();
    if (s.color !== activePhase) {
      this.seamWarning = `Wait for ${activePhase.toUpperCase()} phase (${s.color.toUpperCase()} locked)`;
      return;
    }
    s.angle = (s.angle || 0) + delta * 0.12;
    this.adjustSelected(delta);
    this._recordSeamStep(s.id, delta >= 0 ? 'CW' : 'CCW');
  }

  checkPatternMatch() {
    const p = this.activeProgram;
    const pattern = p.seamPattern || [];
    const sequenceOk = this.seamStep >= pattern.length && pattern.length > 0;
    const barriersOk = p.barriers.every((br) => this.isBarrierSynced(br));
    const matched = sequenceOk && barriersOk;

    let details = 'INCOMPLETE';
    if (matched) details = 'SEAM VERIFIED — MATCHED';
    else if (sequenceOk && !barriersOk) details = 'SEQUENCE OK — SYNC BARRIERS';
    else if (!sequenceOk && barriersOk) details = 'BARRIERS OPEN — FINISH SEQUENCE';

    return { matched, sequenceOk, barriersOk, details };
  }

  _recordSeamStep(spoolId, dir) {
    const pattern = this.activeProgram.seamPattern || [];
    if (this.seamStep >= pattern.length) return;
    const expected = pattern[this.seamStep];
    if (expected.spoolId === spoolId && expected.dir === dir) {
      this.seamStep += 1;
      this.seamWarning = '';
    } else {
      this.seamWarning = `Expected ${expected.spoolId} ${expected.dir}`;
    }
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
    return this.getBarrierStatus(barrier) === 'OPEN';
  }

  getBarrierStatus(barrier) {
    const p = this.activeProgram;
    const spool = p.spools.find((s) => s.color === barrier.color);
    if (!spool || spool.used < barrier.threshold) return 'LOCKED';
    const tStatus = this.getTensionStatus(spool);
    if (tStatus !== 'OPTIMAL') return 'BAD_SEAM';

    // Amber requires steady elevated tension (50–78%)
    if (barrier.color === 'amber' && spool.tension < 0.5) return 'BAD_SEAM';

    // Red requires its matching spool step in the seam pattern to be completed
    if (barrier.color === 'red') {
      const pattern = p.seamPattern || [];
      const reqIdx = pattern.findIndex((step) => step.spoolId === spool.id);
      if (reqIdx !== -1 && this.seamStep <= reqIdx) return 'LOCKED';
    }
    return 'OPEN';
  }

  update(dt) {
    this.time += dt;
    this.phaseTimer += dt;
    for (const h of this.activeProgram.hazards || []) {
      h.x = h.baseX + Math.sin(this.time * h.speed + h.phase) * h.ampX;
    }
    if (this.collisionCooldown > 0) {
      this.collisionCooldown = Math.max(0, this.collisionCooldown - dt);
    }
    const sched = this._getSchedule();
    const curDuration = sched[this.phaseIndex % sched.length].duration;
    if (this.phaseTimer >= curDuration) {
      this.phaseTimer -= curDuration;
      this.phaseIndex = (this.phaseIndex + 1) % sched.length;
    }
    for (let i = this.windPulses.length - 1; i >= 0; i -= 1) {
      this.windPulses[i].life -= dt;
      if (this.windPulses[i].life <= 0) {
        this.windPulses.splice(i, 1);
      }
    }
    for (let i = this.collisionFlashes.length - 1; i >= 0; i -= 1) {
      this.collisionFlashes[i].life -= dt;
      if (this.collisionFlashes[i].life <= 0) {
        this.collisionFlashes.splice(i, 1);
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

  _getSpoolPath(spool) {
    const p = this.activeProgram;
    const points = [{ x: spool.x, y: spool.y, id: spool.id }];
    let currentId = spool.id;
    const visited = new Set([currentId]);

    while (true) {
      const nextLink = p.links.find(
        (l) => l.from === currentId && l.color === spool.color && !visited.has(l.to)
      );
      if (!nextLink) break;
      const node = this._findNode(nextLink.to);
      if (!node) break;
      visited.add(node.id);
      points.push({ x: node.x, y: node.y, id: node.id });
      currentId = node.id;
    }

    let totalLength = 0;
    const segments = [];
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i];
      const b = points[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      segments.push({ a, b, len, start: totalLength, end: totalLength + len });
      totalLength += len;
    }
    return { points, segments, totalLength };
  }

  render(ctx) {
    const p = this.activeProgram;
    const energizedNodes = new Set();

    // 1. Predefined winding guide tracks & progressive wound thread
    for (const spool of p.spools) {
      const palette = BARRIER_COLORS[spool.color] || BARRIER_COLORS.cyan;
      const path = this._getSpoolPath(spool);
      if (path.points.length < 2) continue;

      // Dim predefined guide track
      ctx.save();
      ctx.strokeStyle = 'rgba(190, 225, 248, 0.2)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i += 1) {
        ctx.lineTo(path.points[i].x, path.points[i].y);
      }
      ctx.stroke();
      ctx.restore();

      // Brittle frost fractures along the selected spool's winding path
      if (spool === this.selectedSpool) {
        ctx.save();
        ctx.strokeStyle = 'rgba(215, 246, 255, 0.55)';
        ctx.lineWidth = 1.1;
        for (const seg of path.segments) {
          const midX = (seg.a.x + seg.b.x) * 0.5;
          const midY = (seg.a.y + seg.b.y) * 0.5;
          const nx = -(seg.b.y - seg.a.y) / (seg.len || 1);
          const ny = (seg.b.x - seg.a.x) / (seg.len || 1);
          ctx.beginPath();
          ctx.moveTo(midX - nx * 4, midY - ny * 4);
          ctx.lineTo(midX + nx * 12, midY + ny * 12);
          ctx.lineTo(midX + nx * 20 - ny * 6, midY + ny * 20 + nx * 6);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Active wound thread advancing along the path based on spool rotation/capacity
      const progress = Math.max(0, Math.min(1, spool.used / spool.capacity));
      const activeDist = path.totalLength * progress;
      let tipX = path.points[0].x;
      let tipY = path.points[0].y;
      energizedNodes.add(spool.id);

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const seg of path.segments) {
        if (activeDist <= seg.start) break;
        const t = Math.min(1, (activeDist - seg.start) / (seg.len || 1));
        const ex = seg.a.x + (seg.b.x - seg.a.x) * t;
        const ey = seg.a.y + (seg.b.y - seg.a.y) * t;
        tipX = ex;
        tipY = ey;
        if (t >= 1) energizedNodes.add(seg.b.id);

        // Glow stroke
        ctx.strokeStyle = palette.glow;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(seg.a.x, seg.a.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Core animated thread
        ctx.strokeStyle = palette.hex;
        ctx.lineWidth = 1.8 + spool.tension * 1.8;
        ctx.setLineDash([9, 5]);
        ctx.lineDashOffset = -this.time * (20 + spool.tension * 44);
        ctx.beginPath();
        ctx.moveTo(seg.a.x, seg.a.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      // Glowing thread tip bead
      if (progress > 0 && progress < 1) {
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = palette.hex;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. Color-coded barriers (pulsing when matching active phase)
    const activePhase = this.getActivePhase();
    for (const br of p.barriers) {
      const palette = BARRIER_COLORS[br.color] || BARRIER_COLORS.cyan;
      const status = this.getBarrierStatus(br);
      const isOpen = status === 'OPEN';
      const isBadSeam = status === 'BAD_SEAM';
      const isPhaseActive = br.color === activePhase;

      ctx.save();
      ctx.globalAlpha = isOpen || isPhaseActive ? 1 : 0.45;
      ctx.fillStyle = isOpen
        ? 'rgba(94, 234, 212, 0.28)'
        : isBadSeam
          ? 'rgba(248, 113, 113, 0.35)'
          : palette.glow;
      ctx.strokeStyle = isOpen ? '#5eead4' : isBadSeam ? '#f87171' : palette.hex;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(br.x, br.y, br.w, br.h, 4);
      ctx.fill();
      ctx.stroke();

      // Distinct visual appearance per barrier color
      if (!isOpen) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(br.x, br.y, br.w, br.h, 4);
        ctx.clip();
        if (br.color === 'amber') {
          // Diagonal hazard stripes for Amber barriers
          ctx.strokeStyle = 'rgba(255, 235, 190, 0.55)';
          ctx.lineWidth = 3;
          for (let sx = br.x - 16; sx < br.x + br.w + 16; sx += 14) {
            ctx.beginPath();
            ctx.moveTo(sx, br.y + br.h);
            ctx.lineTo(sx + 10, br.y);
            ctx.stroke();
          }
        } else if (br.color === 'red') {
          // Cross-hatched lockdown grate for Red barriers
          ctx.strokeStyle = 'rgba(255, 200, 200, 0.55)';
          ctx.lineWidth = 1.5;
          for (let sx = br.x - 12; sx < br.x + br.w + 12; sx += 10) {
            ctx.beginPath();
            ctx.moveTo(sx, br.y + br.h);
            ctx.lineTo(sx + 10, br.y);
            ctx.moveTo(sx, br.y);
            ctx.lineTo(sx + 10, br.y + br.h);
            ctx.stroke();
          }
        } else {
          // Smooth icy shimmer line for Cyan barriers
          ctx.fillStyle = 'rgba(225, 248, 255, 0.45)';
          ctx.fillRect(br.x, br.y + 2, br.w, 2.5);
        }
        ctx.restore();
      }

      ctx.fillStyle = isBadSeam ? '#fecaca' : '#e6f4ff';
      ctx.font = 'bold 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      const label = isOpen
        ? `${br.id} OPEN`
        : isBadSeam
          ? `${br.id} BAD SEAM`
          : `${br.id} ${br.threshold}%`;
      ctx.fillText(label, br.x + br.w / 2, br.y - 5);
      ctx.restore();
    }

    // 3. Thread guides (pulleys)
    for (const g of p.guides) {
      const lit = energizedNodes.has(g.id);
      ctx.save();
      ctx.fillStyle = lit ? '#22415c' : '#1b2b3b';
      ctx.strokeStyle = lit ? '#7cd4ff' : '#9cc9e8';
      ctx.lineWidth = lit ? 2.6 : 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = lit ? '#ffffff' : '#d7f0ff';
      ctx.beginPath();
      ctx.arc(g.x, g.y, lit ? 4 : 3, 0, Math.PI * 2);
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

    // 4c. Collision penalty flash rings
    for (const flash of this.collisionFlashes) {
      const t = 1 - flash.life / 0.55;
      ctx.save();
      ctx.strokeStyle = '#f87171';
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(flash.x, flash.y, 8 + t * 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4d. Moving cryo hazards (if present in program)
    for (const h of p.hazards || []) {
      ctx.save();
      ctx.fillStyle = 'rgba(248, 113, 113, 0.25)';
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i += 1) {
        const a = this.time * 4 + (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(h.x, h.y);
        ctx.lineTo(h.x + Math.cos(a) * (h.r - 3), h.y + Math.sin(a) * (h.r - 3));
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Rotating spools (with selection ring & capacity arc)
    p.spools.forEach((s, idx) => {
      const palette = BARRIER_COLORS[s.color] || BARRIER_COLORS.cyan;
      const isSelected = idx === this.selectedSpoolIndex;
      const angle = (s.angle || 0) + this.time * s.speed * 0.35;
      const ratio = s.used / s.capacity;

      const remaining = Math.round(this.getRemaining(s));
      const remRatio = remaining / s.capacity;

      ctx.save();

      if (isSelected) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 31, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Remaining thread capacity arc (decreases as thread is wound)
      ctx.strokeStyle = remaining === 0 ? '#f87171' : palette.hex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 26, -Math.PI / 2, -Math.PI / 2 + remRatio * Math.PI * 2);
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

      ctx.fillStyle = remaining === 0 ? '#fca5a5' : remaining <= 20 ? '#fcd34d' : '#ffffff';
      ctx.font = 'bold 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        remaining === 0 ? `${s.id} EMPTY` : remaining <= 20 ? `${s.id} LOW (${remaining})` : `${s.id} ${remaining} LEFT`,
        s.x,
        s.y + 42
      );
      ctx.restore();
    });

    // 6. Pattern match verification & Level Victory banner on canvas
    const match = this.checkPatternMatch();
    const spoolsHaveThread = p.spools.every((s) => this.getRemaining(s) > 0);
    const levelVictory = match.matched && this.penalties === 0 && spoolsHaveThread;
    if (p.isTutorial && !match.matched) {
      const s = p.spools[0];
      const stepRotate = Math.abs(s.angle || 0) > 0.2;
      const stepWind = s.used >= 30;
      const stepTension = this.getTensionStatus(s) === 'OPTIMAL';
      const stepConnect = this.isBarrierSynced(p.barriers[0]);

      ctx.save();
      ctx.fillStyle = 'rgba(11, 24, 38, 0.9)';
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(150, 382, 660, 102, 8);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = 'bold 12px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = '#7cd4ff';
      ctx.fillText('TUTORIAL CHECKLIST (Wait for CYAN phase to wind):', 172, 405);

      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace';
      const rows = [
        [stepRotate, '1. Rotate bobbin: Hold E / Q, scroll wheel, or drag S1'],
        [stepWind, '2. Wind thread: Advance thread from S1 along G1 toward W1'],
        [stepTension, '3. Control tension: Keep gauge in OPTIMAL (35%–78%) band'],
        [stepConnect, '4. Connect winding point: Click W1 or press Space (45%+ opens BR-1)'],
      ];
      rows.forEach(([done, label], i) => {
        ctx.fillStyle = done ? '#5eead4' : '#cfe8f7';
        ctx.fillText(`${done ? '✓' : '○'} ${label}`, 172, 427 + i * 16);
      });
      ctx.restore();
    }
    if (match.matched) {
      ctx.save();
      ctx.fillStyle = 'rgba(13, 35, 38, 0.86)';
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(300, 98, 360, 34, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#5eead4';
      ctx.font = 'bold 13px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      const bannerText = levelVictory
        ? `★ ${p.id} LEVEL CLEARED — NO FRACTURES & THREAD SAVED`
        : `✓ ${p.id} ${match.details}`;
      ctx.fillText(bannerText, 480, 120);
      ctx.restore();
    }
  }
}

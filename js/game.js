import { InputHandler } from './input.js';
import { FrozenVault } from './vault.js';
import { BobbinArraySystem, BARRIER_COLORS } from './arrays.js';
import { SoundFX } from './audio.js';

export const GAME_CONFIG = {
  width: 960,
  height: 600,
  maxDeltaSeconds: 0.05,
};

export class Game {
  /**
   * @param {HTMLCanvasElement} canvas
   */
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = GAME_CONFIG.width;
    this.height = GAME_CONFIG.height;

    this.input = new InputHandler(canvas, this.width, this.height);
    this.vault = new FrozenVault(this.width, this.height);
    this.arrays = new BobbinArraySystem();
    this.sfx = new SoundFX();
    this.lastPhase = this.arrays.getActivePhase();
    this.gameState = 'playing'; // 'playing' | 'victory' | 'gameover'
    this.ui = this._bindUI();

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.arrays.rotateSelected(e.deltaY < 0 ? 5 : -5);
      this._syncUI();
    }, { passive: false });

    this.rafId = null;
    this.lastTime = 0;
    this.fps = 0;
    this.isRunning = false;

    this.state = {
      player: {
        x: this.width / 2,
        y: this.height / 2,
        radius: 18,
        speed: 280,
      },
      clicks: [],
    };

    this._configureCanvas();
  }

  _configureCanvas() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  init() {
    this.state.player.x = this.width / 2;
    this.state.player.y = this.height / 2;
    this.state.clicks = [];
    this._syncUI();
    window.addEventListener('resize', () => this._configureCanvas());
  }

  _bindUI() {
    const ui = {
      programBadge: document.getElementById('programBadge'),
      programButtons: document.getElementById('programButtons'),
      spoolList: document.getElementById('spoolList'),
      windBtn: document.getElementById('windBtn'),
      unwindBtn: document.getElementById('unwindBtn'),
      resetBtn: document.getElementById('resetBtn'),
      tensionState: document.getElementById('tensionState'),
      tensionValue: document.getElementById('tensionValue'),
      tensionFill: document.getElementById('tensionFill'),
      spoolSelectedLabel: document.getElementById('spoolSelectedLabel'),
      capacityValue: document.getElementById('capacityValue'),
      capacityFill: document.getElementById('capacityFill'),
      barrierList: document.getElementById('barrierList'),
      seamPatternList: document.getElementById('seamPatternList'),
      seamStatus: document.getElementById('seamStatus'),
      levelProgress: document.getElementById('levelProgress'),
      activeBarrierPhase: document.getElementById('activeBarrierPhase'),
      seamPercentValue: document.getElementById('seamPercentValue'),
      seamPercentFill: document.getElementById('seamPercentFill'),
      fractureWarningBox: document.getElementById('fractureWarningBox'),
      statusOverlay: document.getElementById('statusOverlay'),
      overlayTitle: document.getElementById('overlayTitle'),
      overlayMessage: document.getElementById('overlayMessage'),
      overlayRestartBtn: document.getElementById('overlayRestartBtn'),
      overlayNextBtn: document.getElementById('overlayNextBtn'),
    };

    ui.overlayRestartBtn.addEventListener('click', () => this._restartLevel());
    ui.overlayNextBtn.addEventListener('click', () => {
      const next = (this.arrays.activeIndex + 1) % this.arrays.programs.length;
      this.arrays.selectProgram(next);
      this.gameState = 'playing';
      ui.statusOverlay.classList.add('hidden');
      this._syncUI();
    });

    ui.programButtons.innerHTML = '';
    this.arrays.programs.forEach((prog, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = prog.id;
      btn.title = prog.name;
      btn.addEventListener('click', () => {
        this.arrays.selectProgram(idx);
        this._syncUI();
      });
      ui.programButtons.appendChild(btn);
    });

    ui.windBtn.addEventListener('click', () => {
      this.arrays.adjustSelected(8);
      this._syncUI();
    });
    ui.unwindBtn.addEventListener('click', () => {
      this.arrays.adjustSelected(-8);
      this._syncUI();
    });
    ui.resetBtn.addEventListener('click', () => {
      this.arrays.resetActiveProgram();
      this._syncUI();
    });

    return ui;
  }

  _syncUI() {
    const { ui } = this;
    const prog = this.arrays.activeProgram;
    const spool = this.arrays.selectedSpool;

    ui.programBadge.textContent = prog.id;
    Array.from(ui.programButtons.children).forEach((btn, idx) => {
      btn.classList.toggle('active', idx === this.arrays.activeIndex);
    });

    ui.spoolList.innerHTML = '';
    prog.spools.forEach((s, idx) => {
      const palette = BARRIER_COLORS[s.color] || BARRIER_COLORS.cyan;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spool-btn' + (idx === this.arrays.selectedSpoolIndex ? ' active' : '');
      const rem = Math.round(this.arrays.getRemaining(s));
      btn.innerHTML = `<span><span class="swatch" style="background:${palette.hex}"></span>${s.id}</span><span>${rem} left</span>`;
      btn.addEventListener('click', () => {
        this.arrays.selectSpool(idx);
        this._syncUI();
      });
      ui.spoolList.appendChild(btn);
    });

    const pct = Math.round(spool.tension * 100);
    const tStatus = this.arrays.getTensionStatus(spool);
    ui.tensionValue.textContent = `${pct}%`;
    ui.tensionFill.style.width = `${pct}%`;
    ui.tensionState.textContent =
      tStatus === 'SLACK' ? 'SLACK (TOO LOW)' : tStatus === 'OVER' ? 'OVER-TENSION' : 'OPTIMAL (35-78%)';
    ui.tensionFill.style.background =
      tStatus === 'OPTIMAL'
        ? 'linear-gradient(90deg, #4fc3f7, #5eead4)'
        : tStatus === 'OVER'
          ? '#f87171'
          : '#f6ad55';

    const remaining = Math.round(this.arrays.getRemaining(spool));
    ui.spoolSelectedLabel.textContent = `${spool.id} (${spool.color.toUpperCase()})`;
    ui.capacityValue.textContent =
      remaining === 0 ? `EMPTY (0 / ${spool.capacity})` : `${remaining} / ${spool.capacity} LEFT`;
    ui.capacityFill.style.width = `${(remaining / spool.capacity) * 100}%`;
    ui.capacityFill.style.background =
      remaining === 0 ? '#f87171' : (BARRIER_COLORS[spool.color] || BARRIER_COLORS.cyan).hex;

    ui.barrierList.innerHTML = '';
    for (const br of prog.barriers) {
      const palette = BARRIER_COLORS[br.color] || BARRIER_COLORS.cyan;
      const status = this.arrays.getBarrierStatus(br);
      const text =
        status === 'OPEN'
          ? 'OPEN'
          : status === 'BAD_SEAM'
            ? 'BAD SEAM'
            : `LOCK ${br.threshold}%`;
      const cls = status === 'OPEN' ? 'status-open' : 'status-locked';
      const li = document.createElement('li');
      li.className = 'barrier-item';
      li.innerHTML = `<span><span class="swatch" style="background:${palette.hex}"></span>${br.id} <small style="color:#82a7c4">${palette.rule}</small></span><span class="${cls}">${text}</span>`;
      ui.barrierList.appendChild(li);
    }

    const pattern = prog.seamPattern || [];
    ui.seamPatternList.innerHTML = '';
    pattern.forEach((step, idx) => {
      const done = idx < this.arrays.seamStep;
      const current = idx === this.arrays.seamStep;
      const arrow = step.dir === 'CW' ? '↻ CW' : '↺ CCW';
      const li = document.createElement('li');
      li.className = 'barrier-item';
      li.innerHTML = `<span>${idx + 1}. ${step.spoolId} ${arrow}</span><span class="${done ? 'status-open' : 'status-locked'}">${done ? 'DONE' : current ? 'NEXT' : 'WAIT'}</span>`;
      ui.seamPatternList.appendChild(li);
    });
    const match = this.arrays.checkPatternMatch();
    const phaseKey = this.arrays.getActivePhase();
    const phasePalette = BARRIER_COLORS[phaseKey] || BARRIER_COLORS.cyan;
    const phase = phaseKey.toUpperCase();
    const timeLeft = this.arrays.getPhaseTimeLeft().toFixed(1);
    ui.programBadge.textContent = `${prog.id} • ${phase} ${timeLeft}s`;

    // Level progress & active barrier color
    ui.levelProgress.textContent = `LEVEL ${this.arrays.activeIndex + 1} / ${this.arrays.programs.length} (${prog.id})`;
    ui.activeBarrierPhase.innerHTML = `<span class="swatch" style="background:${phasePalette.hex}"></span>${phase} ${timeLeft}s`;

    // Seam completion percentage
    const totalSteps = Math.max(1, pattern.length + prog.barriers.length);
    const doneBarriers = prog.barriers.filter((br) => this.arrays.isBarrierSynced(br)).length;
    const completionPct = Math.round(((Math.min(this.arrays.seamStep, pattern.length) + doneBarriers) / totalSteps) * 100);
    ui.seamPercentValue.textContent = `${completionPct}%`;
    ui.seamPercentFill.style.width = `${completionPct}%`;
    ui.seamPercentFill.style.background = completionPct === 100 ? '#5eead4' : '#4fc3f7';

    // Frost fracture warning indicator
    if (this.arrays.penalties > 0) {
      ui.fractureWarningBox.innerHTML = `<span style="color:#f87171">⚠ ${this.arrays.penalties} HIT(S) — WATCH CRACKS</span>`;
    } else {
      ui.fractureWarningBox.innerHTML = '<span class="status-open">CLEAR — NO FRACTURE HIT</span>';
    }
    if (match.matched) {
      const noHits = this.arrays.penalties === 0;
      const threadLeft = prog.spools.every((s) => this.arrays.getRemaining(s) > 0);
      if (noHits && threadLeft) {
        ui.seamStatus.innerHTML = '<span class="status-open">★ LEVEL VICTORY!</span>';
      } else {
        ui.seamStatus.innerHTML = `<span class="status-locked">MATCHED — ${!noHits ? 'FRACTURE HIT' : 'EMPTY SPOOL'}</span>`;
      }
    } else if (this.arrays.seamWarning) {
      ui.seamStatus.innerHTML = `<span class="status-locked">${this.arrays.seamWarning}</span>`;
    } else {
      ui.seamStatus.textContent = match.details;
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame((now) => this._loop(now));
  }

  stop() {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _loop(now) {
    if (!this.isRunning) return;

    const rawDt = (now - this.lastTime) / 1000;
    this.lastTime = now;

    const dt = Math.min(rawDt, GAME_CONFIG.maxDeltaSeconds);
    if (rawDt > 0) {
      this.fps = Math.round(1 / rawDt);
    }

    this.update(dt);
    this.render();
    this.input.endFrame();

    this.rafId = requestAnimationFrame((next) => this._loop(next));
  }

  _restartLevel() {
    this.state.player.x = this.width / 2;
    this.state.player.y = this.height / 2;
    this.state.clicks = [];
    this.arrays.resetActiveProgram();
    this.gameState = 'playing';
    this.ui.statusOverlay.classList.add('hidden');
    this._syncUI();
  }

  _showEndOverlay(mode, title, message) {
    if (this.gameState === mode) return;
    this.gameState = mode;
    const card = this.ui.statusOverlay.querySelector('.overlay-card');
    card.classList.toggle('gameover', mode === 'gameover');
    this.ui.overlayTitle.textContent = title;
    this.ui.overlayMessage.textContent = message;
    this.ui.overlayNextBtn.style.display = mode === 'victory' ? '' : 'none';
    this.ui.statusOverlay.classList.remove('hidden');
    if (mode === 'victory') this.sfx.playVictory();
    else this.sfx.playGameOver();
  }

  update(dt) {
    const { player } = this.state;
    let dx = 0;
    let dy = 0;

    if (this.input.isKeyDown('ArrowLeft') || this.input.isKeyDown('KeyA')) dx -= 1;
    if (this.input.isKeyDown('ArrowRight') || this.input.isKeyDown('KeyD')) dx += 1;
    if (this.input.isKeyDown('ArrowUp') || this.input.isKeyDown('KeyW')) dy -= 1;
    if (this.input.isKeyDown('ArrowDown') || this.input.isKeyDown('KeyS')) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const length = Math.hypot(dx, dy);
      player.x += (dx / length) * player.speed * dt;
      player.y += (dy / length) * player.speed * dt;
    }

    this.vault.update(dt);
    this.arrays.update(dt);

    // Phase transition sound effect
    const currentPhase = this.arrays.getActivePhase();
    if (currentPhase !== this.lastPhase) {
      this.lastPhase = currentPhase;
      this.sfx.playBarrierSwitch();
    }

    if (this.gameState === 'playing' && this.arrays.checkCollisions(this.vault.getAllFloorFractures())) {
      this.sfx.playPenalty();
      this._syncUI();
    }

    // Check Victory / Game Over conditions
    if (this.gameState === 'playing') {
      const prog = this.arrays.activeProgram;
      const match = this.arrays.checkPatternMatch();
      const emptySpool = prog.spools.find((s) => this.arrays.getRemaining(s) <= 0);
      if (match.matched) {
        this._showEndOverlay('victory', '★ LEVEL CLEARED', `${prog.id} (${prog.name}) verified with optimal tension and remaining thread.`);
      } else if (emptySpool) {
        this._showEndOverlay('gameover', 'VAULT FAILURE', `Essential spool ${emptySpool.id} ran empty before completing the seam pattern.`);
      } else if (this.arrays.penalties >= 3) {
        this._showEndOverlay('gameover', 'VAULT FAILURE', 'Critical frost fracture / hazard damage (3 hits).');
      }
    }
    const phaseKey = this.arrays.getActivePhase();
    const phasePalette = BARRIER_COLORS[phaseKey] || BARRIER_COLORS.cyan;
    const phase = phaseKey.toUpperCase();
    const timeLeft = this.arrays.getPhaseTimeLeft().toFixed(1);
    this.ui.programBadge.textContent = `${this.arrays.activeProgram.id} • ${phase} ${timeLeft}s`;
    this.ui.activeBarrierPhase.innerHTML = `<span class="swatch" style="background:${phasePalette.hex}"></span>${phase} ${timeLeft}s`;

    // Direct bobbin selection with 1 / 2 / 3
    if (this.input.wasKeyPressed('Digit1')) { this.arrays.selectSpool(0); this._syncUI(); }
    if (this.input.wasKeyPressed('Digit2')) { this.arrays.selectSpool(1); this._syncUI(); }
    if (this.input.wasKeyPressed('Digit3')) { this.arrays.selectSpool(2); this._syncUI(); }

    // Continuous bobbin rotation & winding with Q / E
    if (this.input.isKeyDown('KeyE')) {
      this.arrays.rotateSelected(42 * dt);
      this._syncUI();
    }
    if (this.input.isKeyDown('KeyQ')) {
      this.arrays.rotateSelected(-42 * dt);
      this._syncUI();
    }

    // Wind pulse on matching winding point with Space
    if (this.input.wasKeyPressed('Space')) {
      if (this.arrays.windSelectedPoint()) {
        this._syncUI();
      }
    }

    if (this.input.wasKeyPressed('Tab')) {
      this.arrays.cycleSpool();
      this._syncUI();
    }

    // Mouse drag rotation on individual spools
    if (this.input.isMouseDown(0)) {
      if (this.arrays.updateDrag(this.input.mouse.x, this.input.mouse.y)) {
        this._syncUI();
      }
    } else {
      this.arrays.endDrag();
    }

    player.x = Math.max(this.vault.bounds.left + player.radius, Math.min(this.vault.bounds.right - player.radius, player.x));
    player.y = Math.max(this.vault.bounds.top + player.radius, Math.min(this.vault.bounds.bottom - player.radius, player.y));

    if (this.input.wasMousePressed(0)) {
      if (this.arrays.startDrag(this.input.mouse.x, this.input.mouse.y)) {
        this._syncUI();
      } else if (this.arrays.handleClick(this.input.mouse.x, this.input.mouse.y)) {
        this._syncUI();
      }
      this.state.clicks.push({
        x: this.input.mouse.x,
        y: this.input.mouse.y,
        life: 0.6,
      });
    }

    if (this.input.wasKeyPressed('KeyR')) {
      this._restartLevel();
    }

    for (let i = this.state.clicks.length - 1; i >= 0; i -= 1) {
      this.state.clicks[i].life -= dt;
      if (this.state.clicks[i].life <= 0) {
        this.state.clicks.splice(i, 1);
      }
    }
  }

  render() {
    const { ctx } = this;

    // Render frozen storage vault environment & active bobbin array
    this.vault.render(ctx);
    this.arrays.render(ctx);

    // Mouse click ripples
    for (const click of this.state.clicks) {
      const progress = 1 - click.life / 0.6;
      ctx.strokeStyle = `rgba(88, 166, 255, ${1 - progress})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(click.x, click.y, 6 + progress * 28, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Player marker
    const { player } = this.state;
    ctx.fillStyle = '#58a6ff';
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fill();

    // HUD
    ctx.fillStyle = '#c9d1d9';
    ctx.font = '14px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`FPS: ${this.fps}`, 16, 26);
    ctx.fillText(
      `Mouse: (${Math.round(this.input.mouse.x)}, ${Math.round(this.input.mouse.y)})`,
      16,
      46
    );
    ctx.fillText('Move: WASD / Arrows  |  Click: Ripple  |  Reset: R', 16, this.height - 16);
  }
}

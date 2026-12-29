import { InputHandler } from './input.js';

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
    window.addEventListener('resize', () => this._configureCanvas());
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

    player.x = Math.max(player.radius, Math.min(this.width - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(this.height - player.radius, player.y));

    if (this.input.wasMousePressed(0)) {
      this.state.clicks.push({
        x: this.input.mouse.x,
        y: this.input.mouse.y,
        life: 0.6,
      });
    }

    if (this.input.wasKeyPressed('KeyR')) {
      this.state.player.x = this.width / 2;
      this.state.player.y = this.height / 2;
      this.state.clicks = [];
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

    // Clear background
    ctx.fillStyle = '#161b22';
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle grid
    ctx.strokeStyle = 'rgba(240, 246, 252, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    ctx.beginPath();
    for (let x = gridSize; x < this.width; x += gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
    }
    for (let y = gridSize; y < this.height; y += gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
    }
    ctx.stroke();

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

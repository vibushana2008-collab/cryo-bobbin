/**
 * Keyboard and mouse input handler bound to the game canvas and window.
 */
export class InputHandler {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {number} logicalWidth
   * @param {number} logicalHeight
   */
  constructor(canvas, logicalWidth, logicalHeight) {
    this.canvas = canvas;
    this.logicalWidth = logicalWidth;
    this.logicalHeight = logicalHeight;

    // Keyboard state
    this.keysDown = new Set();
    this.keysPressed = new Set();

    // Mouse state (in logical canvas coordinates)
    this.mouse = {
      x: logicalWidth / 2,
      y: logicalHeight / 2,
      isInside: false,
      buttonsDown: new Set(),
      buttonsPressed: new Set(),
    };

    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (!this.keysDown.has(e.code)) {
        this.keysPressed.add(e.code);
      }
      this.keysDown.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keysDown.clear();
      this.mouse.buttonsDown.clear();
    });

    this.canvas.addEventListener('mousemove', (e) => {
      this._updateMousePosition(e);
      this.mouse.isInside = true;
    });

    this.canvas.addEventListener('mouseenter', (e) => {
      this._updateMousePosition(e);
      this.mouse.isInside = true;
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.mouse.isInside = false;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      this._updateMousePosition(e);
      this.canvas.focus();
      if (!this.mouse.buttonsDown.has(e.button)) {
        this.mouse.buttonsPressed.add(e.button);
      }
      this.mouse.buttonsDown.add(e.button);
    });

    window.addEventListener('mouseup', (e) => {
      this.mouse.buttonsDown.delete(e.button);
    });

    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }

  _updateMousePosition(e) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const scaleX = this.logicalWidth / rect.width;
    const scaleY = this.logicalHeight / rect.height;

    this.mouse.x = Math.max(0, Math.min(this.logicalWidth, (e.clientX - rect.left) * scaleX));
    this.mouse.y = Math.max(0, Math.min(this.logicalHeight, (e.clientY - rect.top) * scaleY));
  }

  /**
   * Returns true while the given KeyboardEvent.code is held down.
   * @param {string} code
   */
  isKeyDown(code) {
    return this.keysDown.has(code);
  }

  /**
   * Returns true only on the frame the given KeyboardEvent.code was pressed.
   * @param {string} code
   */
  wasKeyPressed(code) {
    return this.keysPressed.has(code);
  }

  /**
   * Returns true while the given mouse button (0=left, 1=middle, 2=right) is held.
   * @param {number} button
   */
  isMouseDown(button = 0) {
    return this.mouse.buttonsDown.has(button);
  }

  /**
   * Returns true only on the frame the given mouse button was pressed.
   * @param {number} button
   */
  wasMousePressed(button = 0) {
    return this.mouse.buttonsPressed.has(button);
  }

  /**
   * Clears single-frame edge-triggered states. Call at the end of each update tick.
   */
  endFrame() {
    this.keysPressed.clear();
    this.mouse.buttonsPressed.clear();
  }
}

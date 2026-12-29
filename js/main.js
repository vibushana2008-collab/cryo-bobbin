import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Could not find #gameCanvas element.');
  }

  const game = new Game(canvas);
  game.init();
  game.start();
});

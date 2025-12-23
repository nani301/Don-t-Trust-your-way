import Phaser from 'phaser';
import config from './game/config';
import GameScene from './game/scenes/GameScene';
import MenuScene from './game/scenes/MenuScene';
import BootScene from './game/scenes/BootScene';
import DeathScene from './game/scenes/DeathScene';

class Game extends Phaser.Game {
  constructor() {
    super(config);
    
    // Add scenes
    this.scene.add('Boot', BootScene);
    this.scene.add('Menu', MenuScene);
    this.scene.add('Game', GameScene);
    this.scene.add('Death', DeathScene);
    
    // Start initial scene
    this.scene.start('Boot');
  }
}

window.game = new Game();

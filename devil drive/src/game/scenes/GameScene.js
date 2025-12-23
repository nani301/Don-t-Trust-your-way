import Phaser from 'phaser';
import Car from '../entities/Car';
import TrapSystem from '../mechanics/TrapSystem';
import LevelManager from '../levels/LevelManager';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    create() {
        // Background (Placeholder, LevelManager handles bounds)
        this.add.tileSprite(0, 0, 4000, 4000, 'road').setOrigin(0, 0);

        // Systems
        this.trapSystem = new TrapSystem(this);

        // Player
        this.car = new Car(this, 0, 0, 'car'); // Position set by level

        // Camera
        this.cameras.main.startFollow(this.car, true, 0.1, 0.1);
        this.cameras.main.setZoom(1.5);

        // Levels
        this.levelManager = new LevelManager(this);
        this.levelManager.loadLevel(1);

        // HUD
        this.add.text(20, 20, 'LEVEL 1', {
            fontFamily: 'Inter',
            fontSize: '24px',
            color: '#ffffff'
        }).setScrollFactor(0);
    }

    update(time, delta) {
        if (this.car) this.car.update(delta);
        if (this.trapSystem) this.trapSystem.update(time, delta);
    }
}

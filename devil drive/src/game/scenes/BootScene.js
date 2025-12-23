import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // In a real game, we'd load images here.
        // For now, we'll generate textures procedurally so the game works immediately.

        // Create a simple car texture
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // Car body
        graphics.fillStyle(0xff0055, 1); // Devil Red
        graphics.fillRect(0, 0, 32, 48);

        // Windshield
        graphics.fillStyle(0x000000, 1);
        graphics.fillRect(4, 8, 24, 10);

        // Roof
        graphics.fillStyle(0xcc0044, 1);
        graphics.fillRect(4, 20, 24, 16);

        // Generate texture
        graphics.generateTexture('car', 32, 48);

        // Create Road Texture
        const roadGfx = this.make.graphics({ x: 0, y: 0, add: false });
        roadGfx.fillStyle(0x333333, 1);
        roadGfx.fillRect(0, 0, 200, 600);
        roadGfx.fillStyle(0xffffff, 1);
        roadGfx.fillRect(98, 0, 4, 600); // Center line
        roadGfx.generateTexture('road', 200, 600);
    }

    create() {
        this.scene.start('Menu');
    }
}

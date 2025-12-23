import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super('Menu');
    }

    create() {
        const { width, height } = this.scale;

        this.add.text(width / 2, height * 0.3, 'DEVIL DRIVE 😈', {
            fontFamily: 'Inter',
            fontSize: '48px',
            color: '#ff0055',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.4, 'Trust Nothing.', {
            fontFamily: 'Inter',
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);

        const playButton = this.add.text(width / 2, height * 0.6, 'TAP TO START', {
            fontFamily: 'Inter',
            fontSize: '32px',
            color: '#00ff88',
            backgroundColor: '#004422',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        playButton.on('pointerdown', () => {
            this.scene.start('Game');
        });

        // Add simple tweens
        this.tweens.add({
            targets: playButton,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 800,
            yoyo: true,
            repeat: -1
        });
    }
}

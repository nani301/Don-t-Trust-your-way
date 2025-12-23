import Phaser from 'phaser';

export default class DeathScene extends Phaser.Scene {
    constructor() {
        super('Death');
    }

    init(data) {
        this.reason = data.reason || 'YOU DIED';
    }

    create() {
        const { width, height } = this.scale;

        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.8);

        this.add.text(width / 2, height * 0.4, this.reason, {
            fontFamily: 'Inter',
            fontSize: '48px',
            color: '#ff0055',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const retryButton = this.add.text(width / 2, height * 0.6, 'TRY AGAIN ↻', {
            fontFamily: 'Inter',
            fontSize: '32px',
            color: '#ffffff'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        retryButton.on('pointerdown', () => {
            this.scene.start('Game');
        });
    }
}

import Phaser from 'phaser';

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#1a1a1a', // Dark background for premium feel
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: '100%',
        height: '100%'
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: false, // Set to true for debugging physics
            gravity: { y: 0 } // Top-down driving, no Y gravity
        }
    },
    pixelArt: false, // Smooth modern look
    antialias: true
};

export default config;

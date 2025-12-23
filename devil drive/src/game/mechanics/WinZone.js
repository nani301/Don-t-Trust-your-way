import Phaser from 'phaser';

export default class WinZone {
    constructor(x, y, width = 200, height = 50) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.active = true;
        this.isTrap = false; // If true, it moves or kills you
    }

    init(scene) {
        this.scene = scene;

        // Visuals: Checkered flag pattern
        this.graphics = scene.add.graphics({ x: this.x, y: this.y });
        this.drawCheckers();

        // Physics body for overlap detection
        this.zone = scene.add.zone(this.x, this.y, this.width, this.height);
        scene.physics.add.existing(this.zone);
        this.zone.body.setAllowGravity(false);
        this.zone.body.setImmovable(true);

        // Add overlap with car
        scene.physics.add.overlap(scene.car, this.zone, this.onWin, null, this);
    }

    drawCheckers() {
        this.graphics.clear();
        const cellSize = 10;
        const cols = this.width / cellSize;
        const rows = this.height / cellSize;

        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                const color = (i + j) % 2 === 0 ? 0xffffff : 0x000000;
                this.graphics.fillStyle(color, 1);
                this.graphics.fillRect(i * cellSize - this.width / 2, j * cellSize - this.height / 2, cellSize, cellSize);
            }
        }
    }

    onWin() {
        if (!this.active) return;

        if (this.isTrap) {
            // Run away!
            this.runAway();
        } else {
            console.log('WINNER!');
            this.active = false;
            // Level Complete
            // Since LevelManager isn't hooked up yet, just restart for now
            this.scene.cameras.main.fade(500, 0, 0, 0);
            this.scene.time.delayedCall(500, () => {
                this.scene.scene.start('Menu');
            });
        }
    }

    runAway() {
        // Logic for moving finish line trap
        this.isTrap = false; // Only run once for comedy
        this.scene.tweens.add({
            targets: [this.graphics, this.zone],
            y: this.y - 300,
            duration: 1000,
            ease: 'Power2',
            onComplete: () => {
                this.y -= 300; // Update logical position
            }
        });
        // Play "Sike!" sound or visual
    }
}

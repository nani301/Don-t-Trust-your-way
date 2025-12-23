import Phaser from 'phaser';

export default class FakeTrafficLight {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.triggered = false;
        this.active = false;
        this.state = 'RED'; // RED, GREEN, TRAP
    }

    init(scene) {
        this.scene = scene;

        // Create visual representation
        this.container = scene.add.container(this.x, this.y);

        // Light box
        const box = scene.add.rectangle(0, 0, 60, 150, 0x333333).setOrigin(0.5);

        // Lights with glow
        this.redLight = scene.add.circle(0, -40, 20, 0xff0000);
        this.yellowLight = scene.add.circle(0, 0, 20, 0x555500); // Dim yellow
        this.greenLight = scene.add.circle(0, 40, 20, 0x005500); // Dim green

        this.container.add([box, this.redLight, this.yellowLight, this.greenLight]);

        // Collision zone (trigger zone)
        // For this trap, we want it to trigger when the player approaches
        this.triggerZone = new Phaser.Geom.Rectangle(this.x - 200, this.y - 300, 400, 300);
    }

    checkTrigger(car) {
        // Distance check to start the sequence
        const dist = Phaser.Math.Distance.Between(car.x, car.y, this.x, this.y);
        if (!this.triggered && dist < 400) {
            return true; // Start the cycle
        }
        return false;
    }

    trigger(car) {
        // Start sequence: Red -> Green -> DEATH
        console.log('Trap Triggered: Traffic Light');
        this.active = true;

        // 1. Wait a moment on RED
        this.scene.time.delayedCall(1000, () => {
            // 2. Turn GREEN (safe?)
            this.setLight('GREEN');

            // 3. If player passes the light while green, something bad happens
            // Actually, let's make the light turn red INSTANTLY as they cross
            this.scene.events.on('update', this.checkCrossing, this);
        });
    }

    setLight(color) {
        // Reset dims
        this.redLight.setFillStyle(0x550000);
        this.yellowLight.setFillStyle(0x555500);
        this.greenLight.setFillStyle(0x005500);

        if (color === 'RED') this.redLight.setFillStyle(0xff0000);
        if (color === 'YELLOW') this.yellowLight.setFillStyle(0xffff00);
        if (color === 'GREEN') this.greenLight.setFillStyle(0x00ff00);

        this.state = color;
    }

    checkCrossing() {
        if (!this.active || this.state !== 'GREEN') return;

        const car = this.scene.car;
        // If car passes the Y line of the light
        if (car.y < this.y) {
            this.springTrap();
        }
    }

    springTrap() {
        this.active = false;
        this.setLight('RED');
        this.scene.events.off('update', this.checkCrossing, this);

        // Kill player
        const car = this.scene.car;

        // Visual: Spikes or just instant explode
        this.scene.cameras.main.shake(200, 0.05);

        // Show text: "NEVER TRUST A GREEN LIGHT"
        this.scene.scene.start('Death', { reason: "TRUST ISSUE #1:\nGREEN MEANS STOP" });
    }

    update(time, delta) {
        // 
    }

    reset() {
        this.triggered = false;
        this.active = false;
        this.setLight('RED');
    }
}

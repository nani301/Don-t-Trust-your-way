import Phaser from 'phaser';

export default class Car extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Physics Properties
        this.setCollideWorldBounds(true);
        this.setDrag(0.95);
        this.setDamping(true);
        this.setMaxVelocity(400);

        // Car Stats
        this.acceleration = 600;
        this.turnSpeed = 3;
        this.driftFactor = 0.9; // 1 = no drift, 0 = ice

        // Input state
        this.cursors = scene.input.keyboard.createCursorKeys();
    }

    update(delta) {
        if (!this.body) return;

        // Acceleration
        if (this.cursors.up.isDown) {
            this.scene.physics.velocityFromRotation(
                this.rotation - Math.PI / 2,
                this.acceleration,
                this.body.acceleration
            );
        } else if (this.cursors.down.isDown) {
            this.scene.physics.velocityFromRotation(
                this.rotation - Math.PI / 2,
                -this.acceleration / 2,
                this.body.acceleration
            );
        } else {
            this.body.setAcceleration(0);
        }

        // Steering
        if (this.body.speed > 10) {
            const steering = this.turnSpeed * (this.body.speed / this.body.maxVelocity.x);
            if (this.cursors.left.isDown) {
                this.setAngularVelocity(-this.turnSpeed * 60);
            } else if (this.cursors.right.isDown) {
                this.setAngularVelocity(this.turnSpeed * 60);
            } else {
                this.setAngularVelocity(0);
            }
        } else {
            this.setAngularVelocity(0);
        }

        // Drift / Slip (Side friction)
        // We strictly follow velocity, but allow some slide by not perfectly aligning velocity to rotation immediately
        // For simple arcade physics, basic velocityFromRotation + drag handles most of it.
    }
}

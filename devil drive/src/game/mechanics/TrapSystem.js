export default class TrapSystem {
    constructor(scene) {
        this.scene = scene;
        this.traps = [];
        this.active = true;
    }

    addTrap(trap) {
        this.traps.push(trap);
        trap.init(this.scene);
    }

    update(time, delta) {
        if (!this.active) return;

        this.traps.forEach(trap => {
            if (!trap.triggered && trap.checkTrigger(this.scene.car)) {
                trap.trigger(this.scene.car);
                trap.triggered = true;
            }
            if (trap.active) {
                trap.update(time, delta);
            }
        });
    }

    reset() {
        this.traps.forEach(trap => trap.reset());
    }
}

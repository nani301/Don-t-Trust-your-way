import { LEVELS } from './levelData';
import FakeTrafficLight from '../mechanics/traps/FakeTrafficLight';
import WinZone from '../mechanics/WinZone';

export default class LevelManager {
    constructor(scene) {
        this.scene = scene;
        this.currentLevelIndex = 0;
        this.winZone = null;
    }

    loadLevel(index) {
        const data = LEVELS.find(l => l.id === index);
        if (!data) return false;

        this.currentLevelIndex = index;
        console.log(`Loading Level ${index}: ${data.name}`);

        // Reset world bounds
        this.scene.physics.world.setBounds(0, 0, data.width, data.height);
        this.scene.cameras.main.setBounds(0, 0, data.width, data.height);

        // Setup Player
        this.scene.car.setPosition(data.playerStart.x, data.playerStart.y);
        this.scene.car.setVelocity(0, 0);
        this.scene.car.setRotation(-Math.PI / 2); // Face up
        this.scene.car.setAngularVelocity(0);

        // Reset Trap System
        this.scene.trapSystem.reset();
        // In a real implementation we'd destroy old trap objects here
        this.scene.trapSystem.traps = [];

        // Spawn Traps
        data.traps.forEach(t => {
            if (t.type === 'FakeTrafficLight') {
                const trap = new FakeTrafficLight(t.x, t.y);
                this.scene.trapSystem.addTrap(trap);
            }
        });

        // Spawn WinZone
        if (this.winZone) {
            // Destroy old winzone visuals if they exist
            this.winZone.graphics.destroy();
            this.winZone.zone.destroy();
        }

        this.winZone = new WinZone(data.finish.x, data.finish.y);
        if (data.finish.isTrap) {
            this.winZone.isTrap = true;
        }
        this.winZone.init(this.scene);

        // Update background size
        // ideally we resize the tileSprite, but for now fixed is fine

        return true;
    }
}

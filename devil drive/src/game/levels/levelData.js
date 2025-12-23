export const LEVELS = [
    {
        id: 1,
        name: "Green Means Stop",
        width: 1600,
        height: 2000,
        playerStart: { x: 400, y: 1800 },
        finish: { x: 400, y: 200 },
        traps: [
            { type: 'FakeTrafficLight', x: 400, y: 1000 }
        ]
    },
    {
        id: 2,
        name: "Moving Target",
        width: 1600,
        height: 2000,
        playerStart: { x: 400, y: 1800 },
        finish: { x: 400, y: 400, isTrap: true }, // Moving finish line
        traps: []
    }
];

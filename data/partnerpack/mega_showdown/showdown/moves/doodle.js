{
    num: 10001,
    accuracy: true,
    basePower: 0,
    category: "Status",
    name: "Doodle",
    pp: 15,
    priority: 0,
    flags: { protect: 1, reflectable: 1, mirror: 1, bypasssub: 1 },
    onTry(source, target) {
        if (target.status !== 'slp') {
            return false;
        }
    },
    onHit(target, source, move) {
        const success = this.boost({ accuracy: -1, evasion: -1 }, target, source);
        if (!success && !target.hasAbility('mirrorarmor')) {
            delete move.selfSwitch;
        }
    },
    selfSwitch: true,
    secondary: null,
    target: "normal",
    type: "Normal"
}
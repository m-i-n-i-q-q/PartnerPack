{
    num: 10002,
    accuracy: true,
    basePower: 0,
    category: "Status",
    name: "Spacing Out",
    pp: 10,
    priority: 3,
    flags: { snatch: 1 },
    stallingMove: true,
    volatileStatus: 'endure',
    onPrepareHit: function(pokemon) {
        return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
    },
    onHit: function(pokemon) {
        pokemon.addVolatile('stall');
        pokemon.addVolatile('laserfocus');
    },
    condition: {
        duration: 1,
        onStart: function(target) {
            this.add('-singleturn', target, 'move: Endure');
        },
        onDamagePriority: -10,
        onDamage: function(damage, target, source, effect) {
            if (effect && effect.effectType === 'Move' && damage >= target.hp) {
                this.add('-activate', target, 'move: Endure');
                return target.hp - 1;
            }
        }
    },
    secondary: null,
    target: "self",
    type: "Psychic"
}

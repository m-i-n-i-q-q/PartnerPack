{
    num: 10003,
    accuracy: 100,
    basePower: 130,
    category: "Special",
    name: "Psyduck Wave",
    pp: 10,
    priority: 0,
    flags: { protect: 1, mirror: 1 },
    onAfterMove: function(pokemon) {
        this.boost({ spa: -2 }, pokemon, pokemon);
        if (pokemon.volatiles['lockedmove'] && pokemon.volatiles['lockedmove'].duration === 1) {
            pokemon.removeVolatile('lockedmove');
        }
    },
    volatileStatus: 'lockedmove',
    secondary: null,
    target: "normal",
    type: "Psychic"
}

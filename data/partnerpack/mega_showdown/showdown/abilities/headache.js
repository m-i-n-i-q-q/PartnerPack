{
    flags: {
        failroleplay: 1,
        noreceiver: 1,
        noentrain: 1,
        notrace: 1,
        failskillswap: 1,
        cantsuppress: 1
    },
    onSourceModifyDamage: function(damage, source, target, move) {
        if (target.terastallized && target.getMoveHitData(move).typeMod > 0) {
            var tera = target.teraType;
            if (tera === 'Dark' || tera === 'Poison' || tera === 'Fairy' || tera === 'Stellar') {
                return this.chainModify(0.75);
            }
        }
    },
    onDamagingHit: function(damage, target, source, move) {
        var boosts = { spa: 1 };
        if (target.terastallized && target.getMoveHitData(move).typeMod > 0) {
            var tera = target.teraType;
            if (tera === 'Grass' || tera === 'Rock' || tera === 'Steel') {
                boosts.def = 1;
            } else if (tera === 'Flying' || tera === 'Water' || tera === 'Dragon') {
                boosts.spd = 1;
            } else if (tera === 'Psychic' || tera === 'Electric' || tera === 'Fire') {
                boosts.spa = 2;
            } else if (tera === 'Fighting' || tera === 'Ground' || tera === 'Bug') {
                boosts.atk = 1;
            } else if (tera === 'Normal' || tera === 'Ghost' || tera === 'Ice') {
                boosts.spe = 1;
            }
        }
        this.boost(boosts);
    },
    onModifyMovePriority: -10,
    onModifyMove: function(move, pokemon) {
        if (pokemon.volatiles['choicelock']) {
            pokemon.removeVolatile('choicelock');
        }
    },
    onDisableMovePriority: -10,
    onDisableMove: function(pokemon) {
        var slots = pokemon.moveSlots;
        for (var i = 0; i < slots.length; i++) {
            if (slots[i].disabledSource === 'Assault Vest' || slots[i].disabledSource === 'choicelock') {
                slots[i].disabled = false;
                slots[i].disabledSource = '';
            }
        }
    },
    name: "Headache",
    rating: 4.5,
    num: 10002
}
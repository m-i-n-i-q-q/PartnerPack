{
    flags: {
        failroleplay: 1,
        noreceiver: 1,
        noentrain: 1,
        notrace: 1,
        failskillswap: 1,
        cantsuppress: 1
    },
    onPrepareHit: function(source, target, move) {
        if (move.id === 'roar' && move.isZ && source.species.name === "Jigglypuff-Partner") {
            this.add('-activate', source, 'ability: lullaby');
            source.formeChange("Jigglypuff-Primal", this.effect, true);
        }
    },
    onAfterMoveSecondary: function(target, source, move) {
        if (!move.flags['sound'] || target === source) return;
        if (target && target.hp > 0 && target.status !== 'slp') {
            if (this.randomChance(2, 10)) {
                if (target.status) {
                    target.clearStatus();
                }
                target.trySetStatus('slp', source);
            }
        } else {
            source.addVolatile('lullabycharge');
        }
    },
    onMoveFail: function(target, source, move) {
        if (move.flags['sound']) {
            source.addVolatile('lullabycharge');
        }
    },
    onBasePowerPriority: 21,
    onBasePower: function(basePower, attacker, defender, move) {
        if (!move.flags['sound'] && attacker.volatiles['lullabycharge']) {
            attacker.removeVolatile('lullabycharge');
            return this.chainModify(2);
        }
    },
    onModifySpe: function(spe, pokemon) {
        if (pokemon.item === 'lightningrod') {
            return this.chainModify(2);
        }
    },
    onSourceModifyAccuracyPriority: -2,
    onSourceModifyAccuracy: function(accuracy, target, source, move) {
        if (source.item === 'lightningrod' && typeof accuracy === 'number') {
            return this.chainModify();
        }
    },
    name: "Lullaby",
    rating: 4,
    num: 10001
}

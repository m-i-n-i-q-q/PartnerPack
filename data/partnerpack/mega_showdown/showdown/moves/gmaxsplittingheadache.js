{
    num: 10004,
    accuracy: true,
    basePower: 10,
    category: "Physical",
    isNonstandard: "Gigantamax",
    name: "G-Max Splitting Headache",
    pp: 10,
    priority: 0,
    flags: {},
    isMax: "Psyduck",
    onHit: function(target, source, move) {
        var success = false;
        var removeAll = [
            'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist',
            'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'
        ];
        for (var i = 0; i < removeAll.length; i++) {
            if (target.side.removeSideCondition(removeAll[i])) {
                this.add('-sideend', target.side, this.dex.conditions.get(removeAll[i]).name, '[from] move: G-Max Splitting Headache', '[of] ' + source);
                success = true;
            }
        }
        if (this.field.clearTerrain()) {
            success = true;
        }
        if (this.field.clearWeather()) {
            success = true;
        }
        return success;
    },
    secondary: null,
    target: "adjacentFoe",
    type: "Psychic"
}

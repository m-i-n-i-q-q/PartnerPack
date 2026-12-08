execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(0).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(0).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 1 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 1 perishsong

execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(1).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(1).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 2 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 2 perishsong

execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(2).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(2).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 3 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 3 perishsong

execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(3).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(3).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 4 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 4 perishsong

execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(4).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(4).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 5 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 5 perishsong

execute store result score @s partnerpack.primal_ready run runmolangscript "q.player.party.get_pokemon(5).species.identifier == 'cobblemon:jigglypuff' && q.player.party.get_pokemon(5).aspects.contains('partner-normal')"
execute if score @s partnerpack.primal_ready matches 1 run teach @s 6 boomburst
execute if score @s partnerpack.primal_ready matches 1 run return run teach @s 6 perishsong

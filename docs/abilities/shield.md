# Shield

Shield has two modes, switched with ++left-alt++: Shield, a force field around you, and [Place Shield](#shield-place).

## Shield { #shield-dome }

| | |
|---|---|
| Right-click | turn the shield on or off |
| `` ` `` + scroll | make it bigger or smaller |
| ++shift++ + right-click | [let a player or mob through](#shield-whitelist) |
| ++v++ | the list of who can come through |

![Arrows bouncing off the shield](../assets/img/shield_dome.png){ width="760" loading=lazy }

While it is up, you take no damage and explosions do not move you. Mobs and players are pushed out and projectiles bounce off. Dropped items and XP pass through.

Small shields are tall and egg-shaped; large ones are round domes.

!!! tip

    Change your shield's colour, how much it wobbles and where its widest part sits in **Client settings, Abilities, Shield**. See [client settings](../settings.md#settings-client-shield).

!!! warning

    If the server turns on shield durability, the shield can only take so much before it shatters.

## Settings { #shield-settings }

| | |
|---|---|
| Default dome radius | the size a new shield starts at (server)  <small>(default 2, range 1.5-4)</small> |
| Shield wobble | how much the surface ripples  <small>(default 1, range 0-3)</small> |
| Shield centre height | how high above your feet the widest part sits  <small>(default 1, range 0-2.5)</small> |
| Shield color | the colour of your shield |
| Shield durability (breaks) | shields can break (server)  <small>(default off)</small> |
| Shield max damage | how much a shield takes before it breaks (server)  <small>(default 20, range 5-200)</small> |

## Place Shield { #shield-place }

Place Shield puts shields in the world instead of around you. Each one stays where you put it and blocks projectiles and mobs.

![A placed shield protecting animals](../assets/img/shield_place.png){ width="760" loading=lazy }

| | |
|---|---|
| Right-click | place a shield where you aim |
| ++shift++ + right-click | open the list of your placed shields |

The Commands ability can place one too, at typed coordinates: see [Place Shield command](commands.md#commands-misc-shields).

### On entities { #shield-place-entities }

With [Defense Master](../masters.md#masters-defense) you can put a shield on a mob or a player. It moves with them and takes hits for them. When one breaks, you get a message.

## Who gets through { #shield-whitelist }

By default your shield pushes everyone out. You can let chosen players and mobs through.

| | |
|---|---|
| ++shift++ + right-click | add or remove the player or mob you aim at |
| ++v++ | the whitelist menu, with everyone you have let through |

With [Defense Master](../masters.md#masters-defense) other players can always come inside your shield.

The list is stored on the staff, so it goes with the item if you hand it to someone. Whatever you are riding is let through on its own for as long as you sit on it.

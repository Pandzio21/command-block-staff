# Shield

Blocks damage, mobs and projectiles.

| | |
|---|---|
| Right-click | on or off |
| `` ` `` + scroll | bigger or smaller |
| ++shift++ + right-click | [let someone through](#shield-whitelist) |
| ++v++ | who can come through |
| ++left-alt++ | switch to [Place Shield](#shield-place) |

## Around you { #shield-dome }

You take no damage and explosions don't move you. Items and XP still pass through.

![Arrows bouncing off the dome](../assets/img/shield_dome.png){ width="760" loading=lazy }

## In the world { #shield-place }

| | |
|---|---|
| Right-click | place it where you aim |
| ++shift++ + right-click | list of placed ones |

It stays where you put it. A [command](commands.md#commands-misc-shields) can place one at exact coordinates.

![A placed dome protecting animals](../assets/img/shield_place.png){ width="760" loading=lazy }

### On mobs and players { #shield-place-entities }

[Defense Master](../masters.md#masters-defense) lets you put one on a mob or a player. It moves with them and takes their hits.

## Who gets through { #shield-whitelist }

Nobody, until you add them with ++shift++ + right-click. The list is saved on the staff. What you ride always gets through, and with [Defense Master](../masters.md#masters-defense) so do other players.

## Settings { #shield-settings }

| | |
|---|---|
| Default dome radius | starting size (server)  <small>(default 2, range 1.5-4)</small> |
| Shield wobble | how much it ripples  <small>(default 1, range 0-3)</small> |
| Shield centre height | where the widest part sits  <small>(default 1, range 0-2.5)</small> |
| Shield color | its colour |
| Shield durability (breaks) | it can break (server)  <small>(default off)</small> |
| Shield max damage | how much it takes before breaking (server)  <small>(default 20, range 5-200)</small> |

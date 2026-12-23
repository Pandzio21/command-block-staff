# Projectile

Fires projectiles from the tip of the staff where you aim: arrows, fireballs, TNT or food, or any entity you choose as a [custom projectile](#projectile-custom).

- **Arrow** — Arrow barrages that rain on what you aim at.
- **Fireball** — Explosive fireballs.
- **TNT** — Primed TNT, thrown where you aim. It lands, fizzes and blows up.
- **Food** — Random food. It never comes back to you as items.
- **[Custom](#projectile-custom)** — Any entity you choose.

| | |
|---|---|
| Left-click | quick-choose the projectile type |
| ++tab++ + scroll | pick the projectile from the bar |
| ++left-alt++ | next mode |
| ++v++ | projectile menu |

There are three modes: [Normal](#projectile-normal), [Advanced Control](#projectile-advanced) and [Control Projectiles](#projectile-control).

!!! tip

    Each type has its own speed, and the fire rate while you hold the button is adjustable: **Client settings, Abilities, Projectile**. See [client settings](../settings.md#settings-client-projectile).

## Settings { #projectile-settings }

| | |
|---|---|
| Arrow / TNT / Food / Fireball speed | how fast each type flies  <small>(range 0.5-3)</small> |
| Fire rate (cooldown ticks) | ticks between shots while held  <small>(default 5, range 1-20)</small> |

## Normal { #projectile-normal }

Hold right-click to fire again and again. Arrows rain on the block or the entity you are looking at.

![Arrows raining on a zombie](../assets/img/projectile_arrow.png){ width="760" loading=lazy }

Food projectiles never come back to you as items.

![Fireballs blowing up a creeper](../assets/img/projectile_fireball.png){ width="760" loading=lazy }

![TNT landing next to a zombie](../assets/img/projectile_tnt.png){ width="760" loading=lazy }

![A stream of food](../assets/img/projectile_food.png){ width="760" loading=lazy }

## Advanced Control { #projectile-advanced }

Hold right-click to fire, and the projectile follows your aim for as long as you hold the key, so you can steer it around corners.

![An arrow steered over a wall](../assets/img/projectile_advanced.png){ width="760" loading=lazy }

## Control Projectiles { #projectile-control }

Projectiles float in a fan behind you, ready to fire. Enemy projectiles that come close are caught and join them, and they no longer hurt you.

![Arrows floating in a fan with a target locked](../assets/img/projectile_control.png){ width="760" loading=lazy }

| | |
|---|---|
| ++tab++ + right-click | summon projectiles into the fan (hold to keep summoning) |
| Right-click | lock a target, then press again to fire them all |
| Left-click | fire a single shot (hold to keep firing) |
| Scroll | pick the type: Random, Arrow, Fireball, TNT or Food |

!!! tip

    You do not need arrows in your inventory, even in Survival.

### Settings { #projectile-control-settings }

| | |
|---|---|
| Max controlled projectiles | how many can float at once (server)  <small>(default 30, range 5-30)</small> |
| Projectile collect speed | how fast caught projectiles glide into the fan (server)  <small>(default 0.5, range 0.1-2)</small> |
| Control: consume arrows | summoning arrows uses arrows from your inventory (server)  <small>(default off)</small> |

## Custom Projectiles { #projectile-custom }

Any entity can be a projectile. Open the projectile menu with ++v++ and choose "Custom Projectiles".

### Adding one { #projectile-custom-add }

Press Add, give it a name and search for the entity. Selecting it fires that entity from the staff where you aim.

Custom projectiles also show in the quick-choose on left-click. Selecting a built-in type clears the custom choice.

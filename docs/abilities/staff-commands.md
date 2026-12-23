# Staff commands

Use them in a [custom command](commands.md#commands-custom). The editor suggests every option as you type.

| | |
|---|---|
| [`ability`](#commands-staff-ability) | controls the whole staff, also from chat |
| [`wait`](#commands-staff-wait) | pauses before the next line |
| [`execute raycast`](#commands-raycast) | runs a command on what you aim at |

## ability { #commands-staff-ability }

```
ability <ability> [mode] [what to do]
```

Everything after the ability is optional.

```
ability projectile controlling_projectiles 20
wait 1s
ability projectile controlling_projectiles fire
```

## Beam { #commands-staff-beam }

| | |
|---|---|
| `ability beam hold / bound` | switch the beam mode |
| `ability beam grab [target]` | grab what you aim at, or the target, in Bound mode |
| `ability beam release` | let go |
| `ability beam launch` | throw what you hold along your aim |
| `ability bless [target]` | [blessing](../masters.md#masters-defense-bless) (Defense Master) |

## Electrify { #commands-staff-electrify }

| | |
|---|---|
| `ability electrify [targets]` | electrify what you aim at, or the targets |
| `ability electrify clear [targets]` | take the charge off |

## Placement { #commands-staff-placement }

| | |
|---|---|
| `ability placement single / fill / surface` | switch the placement mode |
| `ability placement block <block>` | choose the block, like `block gold_block` |
| `ability placement floor_maker path` | Floor Maker with a path |
| `ability placement floor_maker platform [width] [length]` | Floor Maker with a platform of that size, 1 to 9 |
| `ability placement defense_wall on / off` | raise or remove the Defense Wall |
| `ability placement shaper wall / stairs / platform` | Shaper with that shape |

## Projectile { #commands-staff-projectile }

| | |
|---|---|
| `ability projectile normal [count]` | Normal mode; with a count it fires that many shots |
| `ability projectile advanced` | Advanced Control |
| `ability projectile controlling_projectiles [count]` | Control Projectiles; with a count it summons that many into the swarm |
| `ability projectile controlling_projectiles fire` | lock what you aim at and fire the whole swarm |
| `ability projectile type arrow / fireball / tnt / food` | choose the projectile |

## Shield { #commands-staff-shield }

| | |
|---|---|
| `ability shield on / off / toggle` | your shield |
| `ability shield size <1.5-4>` | how big it is |
| `ability shield place [radius] [seconds]` | a [placed shield](shield.md#shield-place) where you aim; 0 seconds = until removed |

## Rules { #commands-staff-rules }

You need to hold a command staff. What the server [turned off](../settings.md#settings-disable) stays off. Counts go up to 64.

## wait { #commands-staff-wait }

```
wait <time>
```

| | |
|---|---|
| `wait 20` or `wait 20t` | 20 ticks (one second) |
| `wait 2s` | two seconds |
| `wait 1m` | one minute |

Waits add up.



## execute raycast { #commands-raycast }

Runs a command on what is under your crosshair, up to 64 blocks away.

![A raycast placing a gold block](../assets/img/commands_raycast.png){ width="760" loading=lazy }

```
execute raycast <block|entity|item|all> run <command>
```

| | |
|---|---|
| block | the block you aim at |
| entity | the mob or player you aim at |
| item | a dropped item you aim at |
| all | whichever of those is closest |

### How it works { #commands-raycast-how }

`~` is the place you hit, `@s` is the entity or item you hit.

```
execute raycast entity run kill
execute raycast block run setblock ~ ~ ~ air
execute raycast block run fill ~-1 ~ ~-1 ~1 ~2 ~1 glass
execute raycast item run data get entity @s
execute raycast all run particle flame ~ ~1 ~
```

If you aim at nothing, the line does not run.

## Putting them together { #commands-staff-examples }

```
# a wall, a pause, then a barrage
ability placement block cobblestone
ability placement defense_wall on
wait 1s
ability projectile type fireball
ability projectile normal 10
```

```
# freeze what you look at
execute raycast entity run effect give @s slowness 5 10
ability electrify
```

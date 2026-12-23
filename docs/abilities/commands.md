# Commands

Casts any command from the staff.

| | |
|---|---|
| ++v++ | choose a command |
| Right-click | cast it |
| ++shift++ + right-click | cast on your target, or yourself |
| Left-click | [favourites](#commands-favourites) |
| ++u++ | [undo](#commands-undo) |

## Casting { #commands-cast }

Pick a command in the menu and press Save. Right-click casts it: it types itself out at the staff tip, flies to the target and stays above its head.

![A command typing out, flying and landing above the target](../assets/img/billboard_cast.png){ width="760" loading=lazy }

**Billboard time** sets how long it stays, **Command text label** hides it. Both are in [client settings](../settings.md#settings-client-commands).

## The menu { #commands-menu }

| | |
|---|---|
| Click a tab | open that category |
| Drag a tab | move it |
| Drag the blue corner | more or fewer columns and rows |
| Ability tab | every ability and mode as a [command](staff-commands.md#commands-staff-ability) |

The server sets the [limits](../settings.md#settings-server-list) for time, level and amount.

## Effects { #commands-effects }

A potion effect with a duration, a level and particles on or off.

## Enchantments { #commands-enchantments }

Enchants what the target holds, up to the enchantment's real maximum. The three [Masters](../masters.md) are on the list too.

## Experience and attributes { #commands-attributes }

| | |
|---|---|
| XP Levels, XP Points | players only |
| Heal, Feed | health and hunger |
| Attributes | every attribute in the game, modded ones included: size, speed, gravity, reach and more |

## Misc { #commands-misc }

| | |
|---|---|
| Clear Effects | removes every effect |
| Kill | asks first, unless "Skip kill confirmation" is on |
| Revive | brings back what you killed, with twice the health |
| Spread Players | everyone but you; amount is the range in blocks |

### Staff abilities as commands { #commands-misc-abilities }

| | |
|---|---|
| `staff shield` | Shield on or off |
| `staff wall` | Defense Wall or Attack Tracker on or off |
| `staff beam <target>` | grab in Bound mode |
| `staff electrify <target>` | electrify |
| `staff projectile` | fire the selected projectile |
| `staff bless <target>` | [blessing](../masters.md#masters-defense-bless) (Defense Master) |

### Place Shield { #commands-misc-shields }

Amount is the radius, duration is how long it stays (0 = until removed). Type coordinates like `~ ~ ~5`, or leave them empty to place it where you aim.

## Give { #commands-give }

Any item, for the target or for you. Type part of a name to find it.

## Modify Entity { #commands-modify }

| | |
|---|---|
| Glowing, No Gravity, Invulnerable, Silent | on or off |
| Set on Fire, Extinguish | fire for the seconds you set, or none |
| Light | the staff tip glows, level 0-15 |

## Structures { #commands-structures }

| | |
|---|---|
| Arrow keys | move it sideways |
| Page Up / Page Down | up and down |
| Enter or right-click | place it |
| X | cancel |

Loads vanilla, modded, datapack and saved structures, with a see-through preview.

![The see-through preview of a structure](../assets/img/commands_structure.png){ width="760" loading=lazy }

## Custom Commands { #commands-custom }

| | |
|---|---|
| Add, in the Custom tab | write a new one |
| Left-click | run it |
| Right-click | favourite it |
| ++shift++ + right-click | edit, rename or delete it |

One command per line, run in order. `#` starts a comment. The [staff commands](staff-commands.md) `ability`, `wait` and `execute raycast` work too.

```
# a small arena
fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 stone
summon zombie ~3 ~ ~3
effect give @s strength 30 1
```

### On servers { #commands-custom-rules }

| | |
|---|---|
| Permission | level 2, like a command block |
| Blocked words | operators can block words like "gamemode creative" |
| Cooldown | over 3 lines: 1 second per extra line, unless the server turns it off |
| Limit | "Max custom commands" in client settings, 1-200 |

### Save to World { #commands-custom-world }

An operator can save the list into the world, so every player who joins gets it. It only adds commands, it never removes yours.

## Favourites { #commands-favourites }

Right-click any command to favourite it. Left-click with the staff opens the list: scroll, then click to run one on your target or on yourself.

## Undo { #commands-undo }

++u++ or `/commandstaff undo` takes back many actions. Clear Effects gives the effects back with their old time and level.

# Commands

Commands casts commands from the staff. Pick one in the menu, load it, then cast it on whoever you aim at.

| | |
|---|---|
| ++v++ | open the command menu |
| Right-click | cast the loaded command |
| ++shift++ + right-click | cast on what you aim at, or on yourself |
| Left-click | [quick-choose](#commands-favourites) from your favourites |

## Categories { #commands-categories }

- **[Effects](#commands-effects)** — Every potion effect, with duration, level and particles.
- **[Enchant](#commands-enchantments)** — Enchant what the target holds, up to the enchantment's real maximum.
- **[Experience](#commands-attributes)** — Levels and points.
- **[Attributes](#commands-attributes-attributes)** — Heal, feed and set any attribute in the game, modded ones included.
- **[Misc](#commands-misc)** — Clear effects, kill, revive, spread players, place shields and every staff ability as a command.
- **[Give](#commands-give)** — Any item, with a live search.
- **[Modify](#commands-modify)** — Glowing, no gravity, invulnerable, silent, fire and a light at the staff tip.
- **[Structure](#commands-structures)** — Load any structure with a see-through preview.
- **[Custom](#commands-custom)** — Your own commands and functions, with wait, execute raycast and ability.
- **[Staff commands](staff-commands.md)** — ability, wait and execute raycast: control the whole staff from a command.

## The menu { #commands-menu }

| | |
|---|---|
| Tabs | click a tab to show that category |
| Hold and drag a tab | move it left or right; the order is remembered |
| Ability tab | every staff ability and mode as a ready-made command: switch Beam modes, raise the Defense Wall, summon a swarm of N projectiles, set the shield size and more. Each one runs an [ability](staff-commands.md#commands-staff-ability) command |
| Corner handle | drag the blue square at the bottom right of the grid to change how many columns and rows it shows |

## Loading and casting { #commands-cast }

Choosing a command and pressing Save loads it into the staff; right-click then casts it. The command types itself out at the tip of the staff, flies to the target and settles over its head, coloured the way Minecraft colours commands in chat.

![Casting an effect on another player](../assets/img/commands_cast.png){ width="760" loading=lazy }

!!! tip

    How long the command stays over the target is **Billboard time**, and **Command text label** hides it completely. Both are in **Client settings, Abilities, Commands**. See [client settings](../settings.md#settings-client-commands).

## Limits { #commands-limits }

The server caps what commands can do: see [server settings](../settings.md#settings-server-list).

## Effects { #commands-effects }

Gives the target a potion effect. Each one has a duration in seconds, a level, and whether particles show.

Speed, Haste, Strength, Jump Boost, Regeneration, Resistance, Fire Resistance, Water Breathing, Invisibility, Night Vision, Absorption, Saturation, Health Boost, Slow Falling, Luck.

The longest duration and the highest level are capped by the server ("Cmd: max effect duration" and "Cmd: max potion level").

## Enchantments { #commands-enchantments }

Enchants whatever the target is holding. The level you choose is capped at the enchantment's real maximum.

### Vanilla { #commands-enchantments-vanilla }

Protection, Fire Protection, Feather Falling, Blast Protection, Projectile Protection, Respiration, Aqua Affinity, Thorns, Depth Strider, Frost Walker, Soul Speed, Swift Sneak, Sharpness, Smite, Bane of Arthropods, Knockback, Fire Aspect, Looting, Sweeping Edge, Efficiency, Silk Touch, Unbreaking, Fortune, Power, Punch, Flame, Infinity, Luck of the Sea, Lure, Loyalty, Impaling, Riptide, Channeling, Multishot, Quick Charge, Piercing, Density, Breach, Wind Burst, Mending, Binding Curse, Vanishing Curse.

### Masters { #commands-enchantments-masters }

- **[Attack Master](../masters.md#masters-attack)**
- **[Defense Master](../masters.md#masters-defense)**
- **[Combat Master](../masters.md#masters-combat)**

The three [Master enchantments](../masters.md) are in the list too, so an operator can hand them out.

## Experience & Attributes { #commands-attributes }

### Experience { #commands-attributes-experience }

| | |
|---|---|
| XP Levels | `experience add N levels` |
| XP Points | `experience add N points` |

Players only.

### Heal and feed { #commands-attributes-heal }

| | |
|---|---|
| Heal | restore health |
| Feed | restore hunger |

### Attributes { #commands-attributes-attributes }

Every attribute in the game is listed, modded ones included. Choosing one sets its base value on the target, like `/attribute ... base set`. The value field starts at the attribute's default.

| | |
|---|---|
| Max Health | `attribute generic.max_health` |
| Movement Speed | `attribute generic.movement_speed` |
| Attack Damage | `attribute generic.attack_damage` |
| Scale | `attribute generic.scale` |
| Gravity | `attribute generic.gravity` |
| Jump Strength | `attribute generic.jump_strength` |
| Block / Entity Interaction Range | reach for blocks and entities |

## Misc & staff commands { #commands-misc }

### Everyday { #commands-misc-everyday }

| | |
|---|---|
| Clear Effects | remove every effect from the target. [Undo](#commands-undo) gives them back |
| Kill | kill the target. Asks for confirmation unless "Skip kill confirmation" is on |
| Revive | a list of what you killed with the staff; pick one to bring it back. Revived mobs come back with twice their health |
| Spread Players | the real `/spreadplayers` around you, for everyone but you. Amount = range in blocks |

### Staff abilities as commands { #commands-misc-abilities }

Each staff ability can be cast as a command, so it can go in your favourites, a quickbind or a custom function.

| | |
|---|---|
| `staff shield` | Shield on / off |
| `staff wall` | Defense Wall / Attack Tracker on / off |
| `staff beam <target>` | grab the target with the Beam in Bound mode |
| `staff electrify <target>` | electrify the target |
| `staff projectile` | fire your selected projectile |
| `staff bless <target>` | [blessing](../masters.md#masters-defense-bless) (Defense Master) |

### Place Shield { #commands-misc-shields }

Places a [shield](shield.md#shield-place) in the world. Amount is its radius and duration is how long it stays (0 = until removed). Type coordinates in the text field, like `~ ~ ~5` or `100 64 -20`, or leave it empty to place it where you aim.

## Give { #commands-give }

Gives any item to the target, or to you if the target is not a player. The item field has a live search: type part of a name and click the item.

| | |
|---|---|
| Item | the item id, like diamond or minecraft:elytra |
| Amount | how many; split into stacks automatically |

The largest amount is capped by the server ("Cmd: max amount").

## Modify Entity { #commands-modify }

Changes the target itself, like `/data merge`.

| | |
|---|---|
| Glowing | outline the target through walls (toggle) |
| No Gravity | the target floats (toggle) |
| Invulnerable | the target cannot be hurt (toggle) |
| Silent | the target makes no sound (toggle) |
| Set on Fire | burn for the given number of seconds |
| Extinguish | put the fire out |
| Light | make the staff tip glow with light level 0-15; 0 turns it off |

The Light follows the staff tip as you move and goes away when you stop holding the staff or die. It never replaces blocks.

## Structures { #commands-structures }

Structure loads any saved structure: vanilla ones, ones from mods and datapacks, and those saved with a structure block.

![The see-through preview of a structure](../assets/img/commands_structure.png){ width="760" loading=lazy }

It shows the real shape of the structure as a see-through preview first, so you can put it exactly where you want it.

| | |
|---|---|
| Arrow keys | move it sideways |
| Page Up / Page Down | move it up and down |
| Enter or right-click | place it |
| X | cancel |

Saving is done with the vanilla structure block.

!!! tip

    The colours of the see-through preview are **Structure outline color** and **Structure fill color** in **Client settings, Abilities, Placement**. See [client settings](../settings.md#settings-client-placement).

## Custom Commands { #commands-custom }

Write your own commands and cast them like any other. They run like a command block would: at your position, with permission level 2.

### The editor { #commands-custom-editor }

Open the Custom tab in the command menu and press Add. The editor suggests commands as you type, exactly like chat does, plus the staff's own [execute raycast](staff-commands.md#commands-raycast).

| | |
|---|---|
| Left-click | run it |
| Right-click | favourite it |
| Shift + right-click | edit, rename or delete it |

### Functions { #commands-custom-functions }

A custom command can have many lines. Every line runs in order, like an .mcfunction file. A leading / is optional and lines starting with # are comments.

Besides every vanilla command you can use the [staff commands](staff-commands.md): `ability`, `wait` and `execute raycast`.

```
# a small arena
fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 stone
summon zombie ~3 ~ ~3
effect give @s strength 30 1
```

!!! tip

    The editor's suggestions can be turned off with **Custom command editor: hints**, and **Max custom commands** sets how many you can keep. See [client settings](../settings.md#settings-client-commands).

### Rules on servers { #commands-custom-rules }

| | |
|---|---|
| Blocked words | operators can block words, like "gamemode creative"; a function with one of them does not run |
| Cooldown | functions longer than 3 lines get a cooldown of 1 second per extra line (server can turn it off) |
| Limit | "Max custom commands" in client settings, 1-200 |

### Where they show up { #commands-custom-where }

Custom commands can be [favourited](#commands-favourites), appear in the quick-choose and can each get a [quickbind](../controls.md#controls-quickbinds-custom). Operators can also put commands on the server for everyone.

### Saving them to the world { #commands-custom-world }

The Custom tab has a **💾 Save to World** tile. It writes your list into the world folder, so the commands belong to the save and every player who joins gets them. Joining a world only ever adds commands, it never removes your own. Saving needs operator rights.

## Favourites & quick-choose { #commands-favourites }

Any command, built-in or custom, can be a favourite.

| | |
|---|---|
| Right-click a command | favourite it or unfavourite it |
| Favourites tab | everything you favourited |
| Recent tab | what you used last (can be hidden in settings) |

### Quick-choose { #commands-favourites-quick }

With the Commands ability, left-click opens your favourites as a quick-choose list. Scroll and click to run one on the entity you aim at, or on yourself. Built-in commands run with their default settings.

## Undo { #commands-undo }

Many command actions can be undone: ++u++, the "Undo last command action" quickbind or `/commandstaff undo`.

Clear Effects gives the effects back with their old time and level; other actions restore what they changed.

# Controls

Every key below can be changed in Options, Controls, under "Command Block Staff Addon". These are the defaults; the wiki in the game shows the keys you have bound.

!!! tip

    Holding the staff gives the mouse wheel to the staff. Turn on **Scroll only with the Adjust key** to scroll the hotbar again. See [client settings](settings.md#settings-client-mixed).

## Staff { #controls-staff }

| | |
|---|---|
| ++z++ + scroll | change ability |
| `` ` `` + scroll | adjust the current ability (distance, size, speed) |
| ++left-alt++ | change the ability's mode (Change Ability Mode) |
| Tab + right click | change the mode's own setting (sub-mode): Place / Replace / Air, Fill type, Move / Resize, Shaper shape |
| ++v++ | open the ability's menu |
| ++tab++ | Staff Modifier: held with clicks or scroll for a second action |
| ++u++ | [undo](abilities/commands.md#commands-undo) the last command action |
| ++g++ | [ride the staff](ride.md) |
| ++r++ | put the command block in or take it out (base mod) |

## Abilities { #controls-abilities }

| | |
|---|---|
| ++c++ | hold while gripping something with the [Beam](abilities/beam.md#beam-choke) |
| ++x++ | remove [electrification](abilities/electrify.md) from what you aim at |
| ++b++ | the action of your [Master enchantment](masters.md) |
| ++g++ | toggle the [Defense guard](masters.md#masters-defense-guard) |
| Middle click | pick the block you aim at for [Placement](abilities/placement.md) |

## Screens { #controls-screens }

| | |
|---|---|
| ++f6++ | open [Quickbinds](#controls-quickbinds) |
| Pause menu button | the Command Block Staff menu: settings, wiki, changelogs, links |

!!! tip

    If scrolling changes the ability setting when you meant to change hotbar slot, turn on "Scroll only with the Adjust key" in [client settings](settings.md#settings-client).

## Quickbinds { #controls-quickbinds }

Quickbinds put any staff action on a key of your own, so you can jump straight to a mode or toggle something without scrolling through abilities.

### Binding an action { #controls-quickbinds-bind }

Press ++f6++ (or run `/commandstaff quickbinds`), pick an action and press the key you want. Most actions work only while you hold the staff.

### Abilities { #controls-quickbinds-abilities }

| | |
|---|---|
| Select Beam ... Commands | switch straight to one of the six abilities |
| Next / Previous ability | step through them |

### Placement { #controls-quickbinds-placement }

| | |
|---|---|
| Single Block, Fill, Move Surface | switch straight to that placement mode |
| Floor Maker, Defense Wall, Shaper | switch straight to that Block Tracker mode |
| Shape: Wall / Stairs / Platform | set the Shaper's shape |
| Change shape | step the Shaper through its shapes |
| Cycle placement mode | same as ++left-alt++ |
| Cycle Place / Replace / Air | what a Single Block click does |
| Cycle Fill / Delete | whether Fill fills or clears |
| Move Surface: Move / Resize | slide the surface or thicken it |
| Pick block | eyedropper: take the block you aim at |

### Beam { #controls-quickbinds-beam }

| | |
|---|---|
| Cycle Hold / Bound | switch how the beam grips |
| Grab / release (Bound) | stick what you aim at to the staff tip, or let it go |
| Launch held entity | fire what you are holding along your aim |
| Un-electrify target | clear the charge off what you aim at |

### Projectile { #controls-quickbinds-projectile }

| | |
|---|---|
| Arrow Cannon mode | [Normal](abilities/projectile.md#projectile-normal) |
| Advanced control mode | [Advanced Control](abilities/projectile.md#projectile-advanced) |
| Control Projectiles mode | [Control Projectiles](abilities/projectile.md#projectile-control) |
| Cycle projectile mode | step through the three |

### Toggles { #controls-quickbinds-toggles }

| | |
|---|---|
| Shield on / off | raise or drop your shield from any ability |
| Defense Wall / Attack Tracker on / off | stand a wall up hands-free, or tear it down |
| Platform on / off | a floor that paves itself under you as you walk |
| Platform wider / narrower | one block across, 3 to 5 |
| Platform deeper / shallower | one layer, 1 to 3 |
| Defense guard on / off | [Defense Master's guard](masters.md#masters-defense-guard) |

### Misc { #controls-quickbinds-misc }

| | |
|---|---|
| Open ability menu | the current ability's own screen |
| Undo last command action | same as `/commandstaff undo` |
| Ride the staff | mount or dismount |
| Stop everything | drop every beam, wall, shield and swarm at once |

### Your custom commands { #controls-quickbinds-custom }

Every [custom command](abilities/commands.md#commands-custom) you write also appears in the list, so a key can cast it directly.

### Saved setups { #controls-quickbinds-setups }

Type a name next to **Save setup** and press Save to keep every key you have bound under that name. Every saved setup is listed in the panel on the left of the Quickbinds window, where you load or delete it. **Save to world** and **Load from world** keep a setup inside the world itself.

### The platform { #controls-quickbinds-platform }

While the platform is on, ++tab++ + scroll changes its width and ++shift++ + scroll its depth. It works from any ability.

## /commandstaff { #controls-slash }

The add-on adds one command with three parts.

| | |
|---|---|
| `/commandstaff settings` | open the [server settings](settings.md#settings-server) (operators only) |
| `/commandstaff quickbinds` | open the [Quickbinds](#controls-quickbinds) screen |
| `/commandstaff undo` | [undo](abilities/commands.md#commands-undo) your last command action |

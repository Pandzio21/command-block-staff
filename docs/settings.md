# Settings

There are two kinds of settings. Client settings are yours and change how the staff looks and feels for you. Server settings belong to the server and change what everyone may do.

| | |
|---|---|
| [Client settings](#settings-client) | pause menu, Command Block Staff, Configure, Client settings |
| [HUD settings](#settings-hud) | the HUD tab of client settings |
| [Server settings](#settings-server) | `/commandstaff settings`, operators only: settings appear next to the ability you select |
| [Turning things off](#settings-disable) | the same screen: switch features, commands and blocks off |

!!! tip

    Each ability's menu has a Related settings panel with the settings for that ability, so you rarely need to open the full screen.

## Client settings { #settings-client }

Open from the pause menu: Command Block Staff, Configure, Client settings. The Abilities tab has a search bar and a sub-tab for each ability.

### General { #settings-client-general }

| | |
|---|---|
| Ability HUD | show the ability bar  <small>(default on)</small> |
| Chat feedback | short messages when you change modes  <small>(default on)</small> |
| Controls hints | the card at the top of the screen with the keys for what you hold <small>(default on)</small> |
| Tutorial | the step-by-step card for your first staff; turn it on again to repeat it |
| Beam color | the colour of the staff's beams |

### Beam { #settings-client-beam }

| | |
|---|---|
| Default beam distance | how far away a grabbed entity starts  <small>(default 5, range 2-15)</small> |
| No need to hold | Hold mode keeps the entity after you let go  <small>(default off)</small> |
| Billboard time (s) | how long command labels stay up  <small>(default 2.5)</small> |
| Command text label | show the command text over targets  <small>(default on)</small> |

### Electrify { #settings-client-electrify }

| | |
|---|---|
| Electrify reveal range | how far Sneak shows electrified things  <small>(default 10, range 4-30)</small> |
| Advanced electrify outline | outline electrified blocks as one shape  <small>(default on)</small> |

### Placement { #settings-client-placement }

| | |
|---|---|
| Full stairs (solid ramp) | stairs are filled underneath  <small>(default off)</small> |
| Block picker: Recent tab | show the Recent tab  <small>(default on)</small> |
| Structure outline color | the structure preview's edges |
| Structure fill color | the structure preview's faces |
| CB all faces 'back' | placed command blocks show their back on every face  <small>(default off)</small> |
| Defense guard starts off | the Defense Master guard waits for its key  <small>(default off)</small> |

### Projectile { #settings-client-projectile }

| | |
|---|---|
| Arrow speed |   <small>(default 3, range 0.5-3)</small> |
| TNT speed |   <small>(default 1.5, range 0.5-3)</small> |
| Food speed |   <small>(default 1, range 0.5-3)</small> |
| Fireball speed |   <small>(default 1, range 0.5-3)</small> |
| Fire rate (cooldown ticks) | ticks between shots  <small>(default 5, range 1-20)</small> |

### Shield { #settings-client-shield }

| | |
|---|---|
| Shield wobble | how much the surface ripples  <small>(default 1, range 0-3)</small> |
| Shield centre height | how high its widest part sits  <small>(default 1, range 0-2.5)</small> |
| Shield color | the colour of your shield |

### Commands { #settings-client-commands }

| | |
|---|---|
| Billboard time (s) | how long command labels stay up  <small>(default 2.5)</small> |
| Max custom commands | how many you can keep  <small>(default 50, range 1-200)</small> |
| Command text label | show the command text  <small>(default on)</small> |
| Command picker: Recent tab | show the Recent tab  <small>(default on)</small> |
| Custom command editor: hints | suggestions while you type  <small>(default on)</small> |

### Mixed { #settings-client-mixed }

| | |
|---|---|
| Staff aims at target | the staff points at what you target  <small>(default on)</small> |
| Scroll only with the Adjust key | plain scroll changes hotbar slot again  <small>(default off)</small> |
| Skip kill confirmation | Kill runs without asking  <small>(default off)</small> |
| Menu background icons | the moving icons behind menus  <small>(default on)</small> |
| Related settings panel | the settings strip in ability menus  <small>(default on)</small> |

## HUD settings { #settings-hud }

The HUD tab of client settings. A live preview of the ability number shows in the corner while you change it.

| | |
|---|---|
| Show ability number | small numbers on the ability boxes  <small>(default on)</small> |
| Hide locked abilities | abilities switched off by the server leave the bar and the rest move up  <small>(default off)</small> |
| Selected box hue | colour of the selected box |
| Box hue | colour of the other boxes |
| Ability number X / Y | where the number sits in the box  <small>(default 46.6 / 24.3)</small> |
| Selected number color |   <small>(default gold)</small> |
| Unselected number color |   <small>(default gray)</small> |
| Ability bar position | Left, Right, Top or Bottom  <small>(default Left)</small> |
| Bottom bar height | how high a bottom bar sits  <small>(default 3, range 0-90)</small> |
| Ability title size | size of the ability name  <small>(default 1, range 0.5-2.5)</small> |

## Server settings { #settings-server }

Operators open the server screen with `/commandstaff settings`, or from Configure, Server settings. Only operators (permission level 2) can save it, and the server checks that again when you press Save & apply.

### Layout { #settings-server-layout }

| | |
|---|---|
| Tabs | Abilities, Commands and Blocks |
| Search everything | the small bar in the top-left corner searches all three tabs at once: features, settings, commands, custom commands and blocks. Click a result to jump to it |
| Tab search | the bar under the tabs searches only the tab you are on, and each tab remembers its own search |
| Tree | every ability, mode and command as boxes. A softly pulsing light-blue dot means the box has settings |
| Arrows | the arrow left of a box with children folds its branch away, and unfolds it again |
| All settings | button at the top of the column: every setting at once, grouped by ability with a line between groups |
| Only with settings | button at the top of the column: the tree shows only the abilities and modes that have settings |
| Settings column | between the tree and the right panel: the settings of the box you select |
| Right panel | enable or disable the selected boxes, and the list of everything disabled |

### Changing a setting { #settings-server-change }

| | |
|---|---|
| Click a switch | turn it on or off (blue = on) |
| Drag a slider | set its value |
| Right-click | reset to the default |
| ● | the setting is not at its default |

With nothing selected the column shows the general settings. A mode without settings of its own says so, and if the ability above it has some, a button takes you there. Hover a setting to see what it does, its default and its range.

### Every setting { #settings-server-list }

| | |
|---|---|
| Beam | launch power, grab pulls entity to you, release throws entity (Hold) |
| Electrify | show particles, deals damage, reacts to copper |
| Placement | quick block chooser, max blocks per pack, Defense Wall max distance |
| Projectile | quick projectile chooser; Control Projectiles: max projectiles, collect speed, consume arrows |
| Shield | default dome radius, shields can break, shield max damage |
| Commands | quick command chooser, max effect duration, max potion level, max amount, cooldown for big functions |
| Ride | abilities while riding, crash on landing |
| General | `staff wears down, blindside disarm, disarm damage` |

## Turning things off { #settings-disable }

The same screen also switches whole features off for everyone on the server.

### Abilities { #settings-disable-abilities }

Select boxes in the tree and press Disable or Enable in the right panel. The change is applied the moment you press it, without waiting for Save & apply. Click selects one box, Ctrl-click adds or removes one, Shift-click selects a range, and dragging over empty space selects everything in the box you draw. A branch is off when everything under it is off.

### Commands { #settings-disable-commands }

Every built-in command, by category: turn off single commands or a whole category. Selecting an effect lets you cap its duration and level. The middle column lists the custom commands players made on the server, and under it the blocked words.

### Blocks { #settings-disable-blocks }

Click a block to blacklist it so it cannot be chosen in Block Selection. Filter the grid with the search bar, the creative groups on the left and the mod list on the right, the same ones Block Selection has.

!!! tip

    Anything turned off disappears from the staff for everyone on the server, and the change reaches players straight away.

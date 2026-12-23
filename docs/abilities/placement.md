# Placement

Placement builds with the block you choose. Pick it in [Block Selection](#placement-blocks) with ++v++, or middle-click a block in the world.

- **[Single Block](#placement-single)** — One block on the face you aim at. Hold ++tab++ to paint.
- **[Fill](#placement-fill)** — Fill or clear a box between two corners.
- **[Move Surface](#placement-surface)** — Grab a wall or floor and slide it, or make it thicker.
- **[Floor Maker](#placement-tracker-floor)** — A path or platform appears under you as you walk.
- **[Defense Wall](#placement-tracker-defense)** — A wall in front of you that you push where you aim.
- **[Shaper](#placement-tracker-shaper)** — Walls, stairs and platforms that follow your aim.

Press ++left-alt++ to go through the modes. Block Tracker has three modes of its own, and the cycle goes through them before it leaves.

## Sub-modes { #placement-submodes }

Most modes have a second setting, like Place, Replace or Air. ++tab++ + right-click switches it, and the hint card at the top of the screen says what it will switch to.

!!! tip

    ++u++ takes back the last thing you built.

## Settings { #placement-settings }

| | |
|---|---|
| Full stairs (solid ramp) | stairs are filled underneath  <small>(default off)</small> |
| CB all faces 'back' | a placed command block shows its back on every face  <small>(default off)</small> |
| Defense Wall: max distance | how far a wall can be pushed (server)  <small>(default 30, range 3-60)</small> |
| Affect unbreakable blocks | Placement may move and replace bedrock and barriers (server, off) |

## Choosing blocks { #placement-blocks }

Block Selection opens with ++v++ in Placement. Pick a block and every placement mode builds with it.

### Tabs { #placement-blocks-tabs }

| | |
|---|---|
| All Blocks | every block, filtered by creative group from the list on the left |
| Favourites | your own blocks, sorted into categories you make |
| Recent | the blocks you used last |
| Packs | groups of blocks you can build with as a set |

### Favourites { #placement-blocks-favourites }

Make categories in the Favourites tab, fold them with the arrow, drag blocks between them and drag a category to move it. Double-click a name to rename it.

### Search { #placement-blocks-search }

Every tab has a search bar, Favourites and Packs included.

### Quick-choose { #placement-blocks-quick }

In most placement modes left-click opens a quick block chooser (Fill uses it for its first corner). Scroll to pick and click to choose.

## Single Block { #placement-single }

Places one block on the face you are looking at, the same way your hand does. It also works in mid-air.

![Placing a single block](../assets/img/place_single.png){ width="760" loading=lazy }

| | |
|---|---|
| Right-click | place |
| Hold ++tab++ | paint: place as you sweep the staff |
| ++tab++ + right-click | switch Place / Replace / Air |

| | |
|---|---|
| Place | put a block in the air in front of the face |
| Replace | swap the block you aim at for yours |
| Air | remove the block you aim at |

## Fill { #placement-fill }

Fills a box between two corners, like `/fill`.

![Filling an area with blocks](../assets/img/place_fill.png){ width="760" loading=lazy }

| | |
|---|---|
| Left-click | set the first corner |
| Right-click | set the second corner and fill |

You see a preview of the box before it is filled. A fill can hold up to 32768 blocks. When it finishes, the `/fill` command flies from the staff to the middle of the box.

### Fill types { #placement-fill-types }

| | |
|---|---|
| Solid Block | fill the box with your block |
| Air / Remove | clear the box |
| Replace Existing | only swap blocks that are already there |

++tab++ + right-click switches between them.

## Move Surface { #placement-surface }

Grabs the surface you are looking at and moves it, or makes it thicker or thinner. The direction is taken from where you look.

![Move, Resize and Prison](../assets/img/surface_modes.png){ width="760" loading=lazy }

| | |
|---|---|
| Right-click | grab the surface you aim at |
| `` ` `` + scroll | move, resize or build the prison |
| Right-click again | let go of the surface |
| ++tab++ | switch Move / Resize / Prison |

### Move { #placement-surface-move }

Slides the whole surface forwards or backwards. Mobs in the way are pushed along. While it moves, the clone command that does it floats above it.

![Pushing a wall into a cow](../assets/img/surface_move.png){ width="760" loading=lazy }

### Resize { #placement-surface-resize }

Makes the surface thicker or thinner, copying its own blocks layer by layer.

### Prison { #placement-surface-prison }

Grows like Resize but stays hollow inside, a closed cage. It does not push mobs, so you can build it around one.

## Block Tracker { #placement-tracker }

Block Tracker builds while you move or aim. It has three modes, and ++left-alt++ goes through them before it leaves Block Tracker.

### Floor Maker { #placement-tracker-floor }

Hold right-click and a floor appears under your feet wherever you walk, so you can walk over gaps and water.

![A floor appearing over water](../assets/img/floor_maker.png){ width="760" loading=lazy }

!!! tip

    **Full stairs** fills stairs in solid underneath. See [client settings](../settings.md#settings-client-placement).

++tab++ + right-click switches between a narrow path and a wide platform. Switching does not start building.

#### Platform size { #placement-tracker-floor-size }

| | |
|---|---|
| ++tab++ + scroll | platform width |
| ++shift++ + scroll | platform length |

The platform can be 1 to 9 blocks each way. It starts at 5 by 5. The hint card at the top of the screen shows the size.

### Defense Wall { #placement-tracker-defense }

Raises a wall of your block in front of you and pushes it where you aim. Anything the wall runs into is shoved away from you.

![The Defense Wall shoving mobs away](../assets/img/defense_wall.png){ width="760" loading=lazy }

| | |
|---|---|
| Right-click | raise the wall |
| `` ` `` + scroll | move it closer or further |
| Left-click | destroy the wall; with stairs, leave the stairs standing for good |
| ++shift++ + right-click | grab the wall again |
| ++tab++ + scroll | turn the wall into stairs that run forward |

#### Stairs { #placement-tracker-defense-stairs }

With ++tab++ + scroll the wall turns into a staircase that runs forward, like the Shaper's: each step one block further and one block higher. Scroll up for stairs climbing away from you, down for stairs coming down towards you; every notch adds a step. Scroll back to zero for a flat wall.

![The Defense Wall as stairs](../assets/img/defense_stairs.png){ width="760" loading=lazy }

#### Speed { #placement-tracker-defense-speed }

A wall pushed far away sweeps at about the same speed as one close to you, so it never jumps across the screen when you turn.

#### With a Master { #placement-tracker-defense-masters }

[Attack Master](../masters.md#masters-attack) turns the Defense Wall into the Attack Tracker. [Combat Master](../masters.md#masters-combat) lets you change the wall's width, height and thickness.

### Shaper { #placement-tracker-shaper }

Builds a shape that follows your aim: a wall, a staircase or a platform.

![Wall, Stairs and Platform](../assets/img/shaper.png){ width="760" loading=lazy }

| | |
|---|---|
| ++tab++ + right-click | switch shape |
| Look up or down | stairs go up or down |
| `` ` `` + scroll | stairs: change the number of steps |
| ++shift++ | destroy the shape |

While you build, Wall, Stairs and Platform show a command bar with the `fill` command for what you are building, the same as Floor Maker.

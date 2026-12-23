# Beam

The Beam grabs a mob or a player with a beam from the staff tip, the way the characters in Animation vs. Minecraft drag things around with a command. It has two modes: in [Hold](#beam-hold) the entity hangs at the end of the beam only while you keep right-click down, and in [Bound](#beam-bound) it sticks to the staff tip and follows you hands-free until you press right-click again.

| | |
|---|---|
| Right-click | grab what you aim at |
| ++shift++ + right-click | pick up to five entities at once |
| ++left-alt++ | switch between [Hold](#beam-hold) and [Bound](#beam-bound) |
| `` ` `` + scroll | change how far away it is held |
| Left-click | launch what you hold (Hold mode) |
| ++c++ | [choke](#beam-choke) what you hold |

## Billboard { #beam-billboard }

While you hold something, the tp command that moves it floats above it.

!!! tip

    How far away a grabbed entity starts (**Default beam distance**), whether Hold keeps the entity after you let go (**No need to hold**) and how long the label stays are in **Client settings, Abilities, Beam**. See [client settings](../settings.md#settings-client-beam).

## Settings { #beam-settings }

| | |
|---|---|
| Default beam distance | how far away a grabbed entity starts  <small>(default 5, range 2-15)</small> |
| No need to hold | Hold mode keeps the entity after you let go of the key  <small>(default off)</small> |
| Beam launch power | how hard left-click throws (server)  <small>(default 2)</small> |
| Beam grab pulls entity to you | a grab pulls the entity in to the beam distance (server)  <small>(default on)</small> |
| Beam release throws entity | letting go keeps the beam's speed (server)  <small>(default on)</small> |

## Hold { #beam-hold }

Hold mode carries the entity while you keep right-click down. Let go and it drops.

![Holding a pig with the beam](../assets/img/beam_hold.png){ width="760" loading=lazy }

### Throwing { #beam-hold-throw }

When you let go, the entity keeps the speed the beam gave it. Swing the staff and release mid-swing to throw it. With the entity in the beam, left-click launches it straight ahead.

![Throwing a pig](../assets/img/beam_throw.png){ width="760" loading=lazy }

### Sound { #beam-hold-sound }

The beam hums while it holds something. The faster you swing it, the higher it sounds.

## Bound { #beam-bound }

Bound mode sticks the entity to the tip of the staff. You do not have to hold anything: it follows you hands-free until you press right-click again.

![A pig bound to the staff tip](../assets/img/beam_bound.png){ width="760" loading=lazy }

A bound entity is never pushed into a wall. If the staff tip is inside a block, it waits at the nearest spot where it fits.

## Choke { #beam-choke }

While the beam holds a mob or a player, hold ++c++ to choke it. It takes damage for as long as you hold the key.

![Choking a zombie](../assets/img/beam_choke.png){ width="760" loading=lazy }

!!! warning

    Choke can be switched off by the server in [Turning things off](../settings.md#settings-disable).

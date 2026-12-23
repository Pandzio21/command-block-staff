# Beam

Grabs a mob or a player and carries it on a beam.

| | |
|---|---|
| Right-click | grab |
| ++shift++ + right-click | pick up to five |
| `` ` `` + scroll | closer or further |
| Left-click | launch (Hold) |
| ++c++ | [choke](#beam-choke) |
| ++left-alt++ | [Hold](#beam-hold) or [Bound](#beam-bound) |

## Billboard { #beam-billboard }

The command that moves the target floats above it.

![The tp command floating above a held pig](../assets/img/billboard_beam.png){ width="760" loading=lazy }

## Hold { #beam-hold }

Keep right-click down to carry. Let go and it drops.

![Holding a pig with the beam](../assets/img/beam_hold.png){ width="760" loading=lazy }

### Throwing { #beam-hold-throw }

Let go mid-swing and it keeps the speed. Left-click launches it straight ahead.

![Throwing a pig](../assets/img/beam_throw.png){ width="760" loading=lazy }

### Sound { #beam-hold-sound }

The beam hums, higher the faster you swing.

## Bound { #beam-bound }

The target sticks to the staff tip, hands-free, until you right-click again. It never gets pushed into a wall.

![A pig bound to the staff tip](../assets/img/beam_bound.png){ width="760" loading=lazy }

## Choke { #beam-choke }

Hold ++c++ while the beam holds something. It takes damage until you let go. A server can [turn this off](../settings.md#settings-disable).

![Choking a zombie](../assets/img/beam_choke.png){ width="760" loading=lazy }

## Settings { #beam-settings }

| | |
|---|---|
| Default beam distance | where a grabbed entity starts  <small>(default 5, range 2-15)</small> |
| No need to hold | Hold keeps the entity after you let go of the key  <small>(default off)</small> |
| Beam launch power | how hard left-click throws (server)  <small>(default 2)</small> |
| Beam grab pulls entity to you | pulls it in to the beam distance (server)  <small>(default on)</small> |
| Beam release throws entity | letting go keeps the beam's speed (server)  <small>(default on)</small> |

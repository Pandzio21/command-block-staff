# Electrify

Electrify charges blocks and entities with electricity. An electrified mob stops dead: it floats where it was and cannot move until you take the charge off. Players are frozen in place too.

![Electrifying a zombie](../assets/img/electrify_mob.png){ width="760" loading=lazy }

An electrified block works differently: it is not frozen, it protects itself. Anyone who hits it to break it gets a shock - half a heart of damage and a knock back - and the block stays.

![A shock from an electrified block](../assets/img/electrify_block.png){ width="760" loading=lazy }

| | |
|---|---|
| Hold right-click | electrify what you aim at |
| ++x++ | remove electrification from what you aim at |
| ++shift++ | show everything that is electrified nearby |

![Electrified things outlined in white](../assets/img/electrify_reveal.png){ width="760" loading=lazy }

While you electrify something, the data merge command that does it floats above it.

!!! tip

    How far ++shift++ reveals electrified things is **Electrify reveal range** in client settings. Whether electricity hurts or reacts to copper is up to the server. See [client settings](../settings.md#settings-client-electrify).

## Settings { #electrify-settings }

| | |
|---|---|
| Electrify reveal range | how far ++shift++ shows electrified things  <small>(default 10, range 4-30)</small> |
| Advanced electrify outline | outline electrified blocks as one shape  <small>(default on)</small> |
| Electrify: show particles | sparks on electrified things (server)  <small>(default on)</small> |
| Electrify: deals damage | charged copper and water hurt everything within 5 blocks (server)  <small>(default off)</small> |
| Electrify: reacts to copper | electricity reacts to copper blocks (server)  <small>(default off)</small> |

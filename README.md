<p align="center">
  <img src="docs/assets/banner.png" alt="Command Block Staff" width="760">
</p>

<div align="center">

[![Download from Modrinth](https://img.shields.io/modrinth/v/command_block_staff_addon?style=flat&logo=modrinth&logoColor=white&label=Download%20from%20Modrinth&color=00af5c)](https://modrinth.com/mod/command_block_staff_addon/versions)
[![Download from CurseForge](https://img.shields.io/badge/Download_from-CurseForge-f16436?style=flat&logo=curseforge&logoColor=white)](https://www.curseforge.com/minecraft/mc-mods/command-block-staff-addon/files)
[![Modrinth downloads](https://img.shields.io/modrinth/dt/command_block_staff_addon?style=flat&logo=modrinth&logoColor=white&label=downloads&color=00af5c)](https://modrinth.com/mod/command_block_staff_addon)
[![CurseForge downloads](https://img.shields.io/curseforge/dt/1585146?style=flat&logo=curseforge&logoColor=white&label=downloads&color=f16436)](https://www.curseforge.com/minecraft/mc-mods/command-block-staff-addon)
[![Minecraft](https://img.shields.io/modrinth/game-versions/command_block_staff_addon?style=flat&label=Minecraft&color=54ba58)](https://modrinth.com/mod/command_block_staff_addon/versions)
![Loaders](https://img.shields.io/badge/loaders-Fabric_%7C_NeoForge-dbb18a?style=flat)
[![Requires AvM Staff Mod](https://img.shields.io/badge/requires-AvM_Staff_Mod-9b59d0?style=flat)](https://modrinth.com/mod/avm-staff)
[![Discord](https://img.shields.io/badge/Discord-join_the_server-5865f2?style=flat&logo=discord&logoColor=white)](https://discord.gg/sYwtFyTjhG)
[![Report a bug](https://img.shields.io/github/issues/Pandzio21/command-block-staff?style=flat&logo=github&label=Report%20a%20bug&color=24292f)](https://github.com/Pandzio21/command-block-staff/issues)
[![Docs](https://img.shields.io/badge/Read_the-docs-8ca1af?style=flat&logo=readthedocs&logoColor=white)](https://pandzio21.github.io/command-block-staff/)

</div>

An add-on for the **AvM Staff Mod** *(Animation vs Minecraft)* that turns a command block placed in the
staff into a six-ability power tool — grab entities with a beam, electrify mobs, place & fill blocks
WorldEdit-style, fire projectiles, raise a shield dome, and run command effects, all from your hand.

> **Closed source.** This repository is for **bug reports, ideas, and discussion** — the mod's source
> code is not published here. Suggestions are very welcome! Open an [Issue](../../issues) or start a
> [Discussion](../../discussions).

**Author:** Pandzio21
**Download:** https://modrinth.com/mod/command_block_staff_addon
**Wiki / docs:** https://pandzio21.github.io/command-block-staff/
**Minecraft:** 1.21 and 1.21.1 · **Loaders:** Fabric & NeoForge

---

## Installation

Drop **both** jars into your `.minecraft/mods` folder:

- the base **[AvM Staff Mod](https://modrinth.com/mod/avm-staff)**
- **this add-on**: `commandblockstaff-<version>-fabric.jar` or `commandblockstaff-<version>-neoforge.jar`

**Fabric:** Fabric API, Fabric Language Kotlin, Architectury API. **NeoForge:** Kotlin for Forge, Architectury API.
The add-on does **not** work on its own; it requires the base AvM Staff Mod.

---

## Abilities

Put a command block into the staff (**R**) and switch abilities with **Z + scroll**.

| # | Ability | What it does |
|---|---------|--------------|
| 1 | **Beam** | Grab mobs and players (up to five at once), carry them, choke them, throw them. |
| 2 | **Electrify** | Freeze entities and charge blocks. **X** takes the charge off. |
| 3 | **Placement** | Single Block, Fill, Move Surface, Floor Maker, Defense Wall and Shaper. |
| 4 | **Projectile** | Arrows, fireballs, TNT, food or any entity, plus a swarm you control. |
| 5 | **Shield** | A dome around you, or shields placed in the world. |
| 6 | **Commands** | Effects, enchantments, items, structures and your own commands. |

You can also ride the staff, put one of three **Master enchantments** on it, and control all of it with the
`ability` command. The full guide is in the
[docs](https://pandzio21.github.io/command-block-staff/) and in the in-game wiki.

---

## Controls

| Key | Action |
|-----|--------|
| `Z` + scroll | Change ability |
| `Left Alt` | Change the ability's mode |
| `` ` `` + scroll | Adjust the current ability |
| `V` | Open the ability's menu |
| `Tab` | Staff Modifier: hold it with a click or scroll for a second action |
| `X` | Un-electrify what you aim at |
| `C` | Choke what the Beam holds |
| `B` | Your Master enchantment's action |
| `U` | Undo the last command action |
| `G` | Ride the staff |
| `F6` | Quickbinds |
| `R` | Put the command block in or take it out *(base mod)* |

Everything is rebindable in **Options → Controls → Command Block Staff Addon**.

---

## License

This add-on is proprietary (**All Rights Reserved**, © Pandzio21) — see [`LICENSE.txt`](LICENSE.txt).
It links against the **AvM Staff Mod** by opekope2, which is licensed under
**LGPL-3.0-or-later**; that mod is used unmodified and its source is available at
https://github.com/opekope2/StaffMod.

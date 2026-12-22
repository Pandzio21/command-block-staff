# Changelog

## 0.5.5
A small bug-fix update.

> Requires **AvM Staff Mod**.

### Added

- **Shaper:** Wall, Stairs and Platform now show a command bar with the `fill` command for what you build, like Floor Maker does.

### Changed

- **Tutorial** and **Controls hints** moved to the **General** tab of the client settings.

### Fixed

- The search box in the client settings lost focus after every letter you typed.
- After riding the staff, players without Figura kept a broken pose: arms, legs and head stayed bent while walking, sometimes on other players nearby too.

## 0.5.0
The biggest update so far. Everything since **0.4.0**, including both dev builds.

> Requires **AvM Staff Mod**.

### Highlights

- **Compatible with Figura**, including the **Alan Becker Stick Figures** avatar: Figura avatars follow the staff's poses.
- **Riding the staff** draws your real player: armor, capes and Figura avatars all show while you fly.
- **In-game wiki** for every ability, mode, command and setting, with live 3D previews, in 7 languages.
- **Three Master enchantments**: Attack Master, Defense Master and Combat Master, a new kind of *Unique* enchantment.
- **`ability` command** and an **Ability tab** in the command menu: control the whole staff from commands and functions.
- **Beam multi-grab**: pick up to 5 mobs or items at once.
- **Shield** gets a second mode: **Place Shield**.
- **The staff works in your off hand.**
- **Create: Aeronautics support**: grab, steer, freeze and rotate its physics contraptions.
- **`execute raycast`**: run a command on exactly what you are looking at.
- Brand-new **menus, settings and Quickbinds**, all in the command-block style.

### Compatibility

- **Figura**: while you ride the staff your whole avatar follows the ride pose, and while you hold a staff its arms follow the staff's hold animation, even for avatars whose own animations normally override everything. Elbows, knees and feet straighten with the pose.
- **Figura Stick Figures** (the AvM / AvA avatar by VoidExpression) works out of the box.
- **Riding the staff** no longer swaps you for a plain skin-only body. You keep your armor, cape and any Figura avatar, posed by the ride animation.
- **Fresh Animations Player Extension (EMF)** no longer overrides the arms while you hold the staff.
- **Create: Aeronautics**: grab one of its physics contraptions with the Beam and steer it by looking, freeze it with Electrify + right-click, thaw it with the un-electrify key, and rotate or lock what you carry.

### Added

#### The staff
- **The staff works in your off hand.**
- **Tooltip on the staff**: one line normally, the full control list with Shift. Keys always match your bindings.
- **The staff aims at what it holds**: in first person it tilts toward a beamed mob, player, surface or contraption.
- **A little more reach** (1.5 blocks) while you hold a command staff.
- **Pick up a placed command block** with an empty staff, in survival too (hold right-click on it).
- **Ride HUD**: a picture of your actual staff above the hotbar while you ride it.

#### Abilities
- **Beam multi-grab**: in Hold mode, hold Sneak to pick up to 5 mobs or dropped items near you.
- **Beam: "No need to hold"** (client setting): grab something, let go of right-click, and it stays on the beam until you click again.
- **Shields on the beam**: a shield you grab is held up at full size.
- **Place Shield**: the second Shield mode puts a shield dome where you aim.
- **Shield centre height** (client setting).
- **Fill: Replace**: a third fill mode that only changes blocks that are already there and leaves the air alone.
- **Floor Maker: Platform**: switch between a path and a platform; Staff Modifier + scroll and Sneak + scroll set its size.
- **Defense Wall stairs**: Staff Modifier + scroll turns the wall into a real staircase.
- **Tab + right-click** changes the current mode's sub-mode (Single Block, Fill, Move Surface, Shaper).
- **Projectile bar** for Normal and Advanced modes, stepped through with Tab + scroll.
- **Food joins the control-projectile pool.**
- **Control Projectiles**: hold Staff Modifier + right-click to keep summoning projectiles into the swarm. No arrows needed in survival (server owners can turn ammo back on).
- **Electrify**: reveal range setting (4-30 blocks), an advanced outline that traces the model exactly, and server switches for particles, damage and copper.

#### Masters
- **Attack Master**, **Defense Master** and **Combat Master**: three *Unique* enchantments that glint orange instead of purple.
- **The Attack Master hammer**: anything that keeps hitting you is thrown back hard, and the wall swings round to the attacker on its own.
- **Blindside Disarm**: only a big hit you did not see (from a narrow wedge behind you) knocks the staff out of your hand or breaks your shield.

#### Commands
- **`ability` command**: `ability <ability> [mode] [what to do]` controls the whole staff from a command, a custom command or a function, with suggestions as you type. For example `ability projectile controlling_projectiles 20` or `ability shield place 6 30`.
- **Ability tab** in the command menu: every ability and mode as a ready-made command.
- **`execute raycast <block|entity|item|all> run <command>`**: act on whatever is under your crosshair.
- **Revive**: brings back a mob the staff killed, with twice its health. It keeps its armour, saddle and chest.
- **Command beams** and **effect billboards** show what a command hit.
- **Kill confirmation prompt**, with a setting to skip it.
- **Server blacklist** for blocks and command words.
- **Drag the command menu tabs** to reorder them.

#### Menus and wiki
- **In-game wiki**: a guide to every ability, mode, command and setting, with live 3D previews using the game's own particles. Tiles show a summary on hover and open in place. Available in English, Polish, Japanese, Russian, Brazilian Portuguese, Spanish and German, with its own language picker.
- **"?" button** in every Command Block Staff menu opens the wiki on the matching page.
- **A mod menu of our own** on the title and pause screens: Configure, Wiki, Changelogs, Modrinth, CurseForge, Report an issue.
- **Quickbinds**: bind any staff action to a key, with saved setups.
- **Settings grouped by ability**, with search and Show all, on both the client and the server screen.
- **Floating settings panel** over the Projectile, Placement, Shield and Commands screens.
- **Changelogs screen** with search.
- **Block Selection**: favourite categories, creative groups, a mod filter and search everywhere.
- **Colour pickers** with hex codes for every colour setting.
- **Hue sliders** for the ability boxes.
- **The HUD hides with F1.**
- **Controls hints**: a small card at the top of the screen shows the keys for the ability you hold and for riding the staff, following your own keybinds. It replaces the old mode hint line; switch it off in the client settings to get the old line back.
- **Tutorial**: the first time you hold a Command Block Staff, a card on the right of the screen walks you through changing abilities, using and tuning them, modes, ability settings and flying with the staff. Each step moves on when you do it. Hold Enter to skip. Turn it back on in the client settings.

#### Cosmetic
- **The Crown of King Orange** shows on four-legged mobs.

### Changed

- **Build Modifier** is now called **Staff Modifier** (same key, Tab).
- **Server settings** reworked: select an ability or mode to see its settings; Enable and Disable apply straight away.
- **Command menu, Server settings, Client settings, Quickbinds and the mod menu** are redrawn in the command-block style.
- Settings labels that do not fit shrink instead of being cut off; the ability tabs size to their names.
- A switched-off ability goes dark in the HUD with a padlock, and the ability scroll skips it.
- `/commandstaff settings` tells non-operators they lack permission instead of "Unknown command".
- Electrified sparks stop after a moment; the outline shows what is still electrified.
- **Shift + right-click** no longer cycles Single Block or Fill modes (Tab + right-click does).
- Cloth Config is no longer needed or suggested; the add-on's own settings screen is always used.
- The Beam is **white** by default.
- **Better custom command visuals**: a custom command that only names a place (`setblock`, `fill`, `summon`, `particle`...) now sends the beam to that spot and puts its label there, lifted out of any blocks so it never sits inside them.
- **Electrify**: hitting an electrified block throws sparks off that block again, even with the sparks setting switched off.
- **Ability controls**: a better controls panel for abilities at the top of the screen.

### Fixed

Problems from the public dev builds:

- **Defense Wall**: no more lag or wall blocks left in the world, it no longer removes the ground it passed through, a released wall stays long enough to re-grab, a wall pushed far out sweeps smoothly when you turn, and it always knocks mobs away from you instead of throwing them at you.
- **Electrify**: no weapon-raise animation when moving to a new block, blocks get electrified while you hold right-click, the billboard goes away, electrified blocks can be broken in Creative, and hitting one shocks you without sneaking.
- **Advanced projectile mode**: TNT explodes again, and it no longer drops what it holds right away (scroll moves it in and out).
- **Beam**: the first-person beam starts at the staff tip again.
- **Single Block**: the beam from the staff tip disappears as soon as the block appears.
- **Riding the staff**: the trail streams out behind you in the direction you fly, and the staff in the riding HUD lies flat.
- **Floor Maker**: Staff Modifier + right-click switches between Path and Platform without also starting to build.
- **Revive**: no more duplicated items. A mob killed by the staff keeps its armour, saddle and chest, and Revive brings it back with all of it.
- **Menu button** on the title and pause screens sits in the right place and always reacts to clicks.
- **Block Selection**: the block filter button no longer covers the Packs view.

## 0.4.0

Everything since 0.3.0. Works on Fabric and NeoForge, MC 1.21 and 1.21.1.

### Compatibility

- Runs on **1.21.1** now, not just 1.21.
- **GeckoLib is optional.** Only the ride animation needs it. Without it the mod still loads and
  everything else works, it just skips the animated model.
  Heads up: GeckoLib's 1.21 build crashes on 1.21.1 all by itself, so on 1.21.1 either leave it out or
  grab a 1.21.1 build of it.

### Placement

- **New mode: Move Surface.** Grab a whole wall/floor/ceiling and move it around while it's selected.
  - Move slides it, Resize thickens/thins it (submode is on the Build Modifier).
  - Works off any face — walls go sideways, floors sink into the ground, ceilings go up or down.
  - Move it with `` ` ``+scroll. Build modifier switches Move/Resize, right click releases.
  - **Direction is worked out from where you're looking**, and it keeps updating as you turn — no
    re-picking it by hand, and no getting stuck on the axis you started with. Vertical needs a deliberate
    steep look, so glancing down at a wall won't quietly turn a sideways push into a downward one.
    Scroll up always pushes away from you, whichever way you face.
  - Grabs the blocks **behind** the face too, so a thick wall moves as a whole instead of shaving off its
    front layer. Capped so aiming at a hillside doesn't drag half the terrain with it.
  - The label always sits above the selection instead of sinking into it. `U` undoes the move, and it
    tells you if someone else already has that wall.
  - Keeps itself honest: if part of the selection gets destroyed while you hold it (sand falls, creeper,
    someone mines it), those blocks drop out of the selection instead of reappearing when you move it.
- **Single Block** got sub-modes on Shift+right-click: **Place → Replace → Air/Remove**. Replace
  overwrites whatever you're aiming at instead of needing an empty spot; Air just deletes it.
- **Block Picker** — Ctrl+right-click a block to pick it.
- **Build Modifier** is a real rebindable key now (default Tab) instead of Shift, so building doesn't
  make you crouch. Easy stairs use the same key.
- **Shaper**
  - Shape cycles on Build Modifier + right-click.
  - **Sneak while shaping destroys** instead of building — carves a 3×3 out of whatever you point at.
  - Stairs are sized by looking up/down (straight up = full flight), plus `` ` ``+scroll to fine-tune.
    They play a break sound when you shrink them, and they can run at **any angle**, not just N/S/E/W.
- **Floor Maker** no longer stutters or stops while you walk. It was tripping movement anti-cheats;
  rebuilt so it doesn't, and the beam still comes off the staff tip in your colour and sticks to the
  block being laid.
- **Defense Wall**
  - **Follows your cursor in 3D** at any angle — sweep it from ground level up over your head and it
    tracks the whole way, no dead zone.
  - Distance is on `` ` ``+scroll (the old Shift+left-click push is gone).
  - **Letting go leaves the wall standing for good** — it survives switching items and dying, like blocks
    you placed by hand. Shift+right-click re-grabs it; plain right-click starts a fresh one.
  - The beam sticks to the wall's actual centre block, and the label is now an attack-tracker
    `tp @e[tag=<block>_attack_tracker] ^ ^ ^<distance>` with the same colours as the beam's. It tracks the
    wall every tick — distance included — even when the wall is sliding through terrain and can't
    actually place anything.
  - While you're changing its distance it shoves and hurts anything it slides into.
  - Re-grabbing a wall picks up the one that's already standing instead of stacking a second one on top
    of it, and it no longer refuses to re-activate.
  - Fixed it glitching on jumps and uneven ground.
- **Packs**: click empty space to deselect.
- If you haven't picked a block yet, placement says so instead of doing nothing quietly, and the beam
  stays off rather than promising a block that isn't coming. (Air/Remove is exempt — it needs no block.)

### Shield

- **Whitelist menu** (V on the Shield ability) — pick who can stand inside without getting pushed out or
  taking damage. Offline players stay in the list so you can still manage them.
  Remove works instantly now, nametags show up, duplicate names get numbered (1), (2)…, and mobs drop
  off the list when they die.
- Shape is an egg at small sizes and rounds into a proper dome at size 2+.
- Size changes in 0.1 steps and eases instead of snapping. Max size went from 4 to 8.
- Scales with your `generic.scale`, so a giant player gets a giant dome instead of one at their feet.
  The grow-in animation is hidden in first person (it looked wrong from inside), and the size billboard
  sits lower.
- **Whatever you're riding is whitelisted automatically** while Shield is selected — horse, donkey, pig,
  anything — and stays locked there until you dismount, so the barrier can't shove your own mount out from
  under you. The whitelist shows it as **⚓ Riding** instead of Remove.
- Colour changes apply immediately.

### Electrify

- **Un-electrify** is on its own key now (default X) and is undoable.
- Electrified players are actually frozen, not just slowed.
- **Sneak to reveal** what you've electrified: blocks get a white wireframe box (sized to the actual
  block, visible through walls), entities spark with particles. Both halves read your sneak state
  directly on your own machine, so it appears the instant you crouch and can't get out of step.
- **Electrification no longer wears off.** Blocks used to quietly go dead after 30 seconds while entities
  stayed electrified forever; now neither expires until you un-electrify it.
- The electric beam leaves the actual staff tip, like the grab beam and projectiles.
- **Electrified copper and water conduct** — anything within 5 blocks takes half a heart every half second.

### Beam

- Everyone gets their own beam colour, configurable and synced.
- Bends and whips on fast turns, straightens when steady, and stays locked to the staff tip.
- **In third person the beam now comes off the real animated staff** — it follows the arm swing and body
  sway exactly, because the origin is read from the staff's actual render position instead of a fixed
  point. Works per player, so everyone's beam tracks their own staff, not just yours.
- First-person origin is a tuned offset (the held item is glued to the camera there), with separate
  1st/3rd person values and a flip if your main hand is left.
- **Everything now emits from that same point** — beams, projectiles, electrify, command casts — so what
  you see and what the server fires from agree, in both perspectives and standing still or moving.
- **Choke** — hold the Choke key (default C) while gripping a mob, 1/sec. It's its own key so sneaking
  stays free for everything else.
- Quick grab-and-release doesn't launch mobs into orbit anymore. Only an actual swing throws them.

### Projectiles

- Fire-rate setting.
- **Control Projectiles rebuilt** to work like the AvM scene — build up a swarm, then send it all at once:
  - **Build Modifier + right-click** summons a projectile. Hold to paint a whole cloud. They spawn aimed
    the way you're facing and are non-solid while floating, so they can't bump or bounce off you.
  - **Right-click** locks a target — entity or block. **Right-click again fires everything at it.**
    A locked entity is tracked, so it still gets hit if it moves.
  - **Left-click** fires one at a time, out of the staff tip — hold it to keep firing.
  - Scroll picks the type. Staff holds the cast pose the whole time.
  - Auto-catch is gone — the swarm is yours to build, it doesn't vacuum up spent arrows anymore.

### Commands

- **Custom command editor** rebuilt: multi-line (stack them like an mcfunction), drag-resizable, live
  chat-style validity hints, colourised preview, and a cooldown warning for big ones. Auto-cooldown is
  an op setting.
- **Custom commands live on the staff.** Each staff carries its own set — make commands on one staff and
  they're not on another. They survive restarts and travel with the item if you hand it over.
- Server caps for effect duration, potion level (also per-effect), and give/xp amounts.
- **Custom command blacklist** — keywords that get refused inside custom commands (`gamemode creative`,
  `op `, whatever). Lets you allow custom commands without allowing everything.
  You build it from `/commandstaff settings` → **Commands** tab, which lists **every custom command made
  on this server** (with its own search box) — click one to blacklist it, click again to un-blacklist.
- Fixed: turning particles off no longer locks and zeroes the duration field.

### Ride

- Head tracks like normal F5 third-person instead of being stuck to the flight pose (and it's not
  inverted anymore).
- Toggle to turn off crash-landing, and no more huge fall damage after flying.
- **Crashing now stops everything the staff was doing** — billboards, beam grip, the hold animation.
  They used to linger and leave the staff flickering.
- Ride particles trail behind you in first person instead of filling the screen.

### UI

- Command and Block pickers are resizable — drag the corner handle. Draggable scrollbars.
- Packs tab rebuilt with proper panels and no overlap.
- `/commandstaff settings`: scrollbar is draggable, the Abilities/Commands search bar is back, and the
  panels don't overlap each other anymore.
- Commands "Recent" tab moved to client settings.

### Settings

- Optional **staff durability on use** — abilities and commands chip the staff.
- New server settings: **max blocks per pack** (1–20) and the **custom command blacklist**.
- Staff-tip offsets and picker sizes persist.

Wiki: https://pandzio21.github.io/command-block-staff/

## 0.3.0

### NeoForge
- Added **full NeoForge support** with feature parity to Fabric.

### Beam
- **Left-click** now launches the held entity in the direction you're looking.
- Release throw now matches your **camera speed and direction**.
- Added a **Beam launch power** setting.

### Electrify
- No longer zaps air.
- More sensible interaction reach.
- Entities can now be frozen via a **command tag**.
- Cleaner colored name label.
- **Shift + Right-click** to remove Electrify.

### Projectiles
- Custom projectiles now appear in a **left sidebar**.
- All projectiles now spawn from the **staff tip**.
- Renamed projectile tools to **"{Type} Cannon"**.
- Fixed advanced-control custom name & particle issues.
- Duplicate projectiles are now automatically numbered.
- Fixed a crash that could occur when launching projectiles.

### Undo
- Added **3-level undo history**.
- After using all 3 undos, a **5-second cooldown** is applied.
- Undo now respects Chat feedback.

### Placement
- Single-block placement now plays **both placement sounds**.
- Added a **Fill toggle** zap.

### Shield
- Added a **10-second cooldown** after a shield shatters.

### UI
- Merged Settings and Disable screens into a **3-tab interface**.
- Added **drag-select** in the tree view.
- Blocks can now be sorted by **ID**.
- Added **expandable columns (C−/C+)** in the Block and Command pickers.

## 0.2.0

Bug fixes and some new features for **Neoforge**

## 0.1.0

Test version not recommended for use, it lacks some of essential features.

# Troubleshooting

**Right-click does nothing.** Check that the command block is in a Royal Staff or a Scepter of Friendship, and
that the ability isn't [turned off on the server](settings.md#settings-disable). A switched-off ability is dark
in the bar, with a padlock.

**Placement does nothing.** You probably haven't picked a block yet. Press ++v++. Air is the exception, it
needs no block.

**"Cannot be used in staff."** Whatever you put in isn't on that staff's allow-list. The command block works in
the Royal Staff and the Scepter of Friendship.

**Scrolling changes my ability setting, not my hotbar.** Holding the staff gives the wheel to the staff. Turn on
**Scroll only with the Adjust key** in [client settings](settings.md#settings-client-mixed) to scroll the hotbar
again.

**My keys do nothing.** They only work while you're holding the command-block staff. That's deliberate, so they
don't interfere with normal play.

**Riding doesn't animate.** GeckoLib isn't installed. It's optional: flying works without it, you just don't get
the animated model.

**The game crashes on 1.21.1.** GeckoLib's **1.21** build crashes on 1.21.1 on its own, with or without this mod.
Use a GeckoLib build made for 1.21.1, or remove it. See [Installation](installation.md).

**My character stayed bent after riding the staff.** That was a bug in 0.5.0. Update to 0.5.5.

**The search box in client settings loses focus after every letter.** Also fixed in 0.5.5.

**A custom command says "Blocked word".** The server has blocked a word in it. See
[rules on servers](abilities/commands.md#commands-custom-rules).

**My custom commands are gone in another world.** Tie them to a world with **💾 Save to World** in the Custom
tab. See [saving them to the world](abilities/commands.md#commands-custom-world).

**The tutorial is gone and I want it back.** Turn on **Tutorial** in the General tab of client settings.

---

Found something broken? Use **Report an issue** in the Command Block Staff menu on the pause screen, or
[open an issue](https://github.com/Pandzio21/command-block-staff/issues) with your version, your loader, and a
`latest.log` if it crashed.

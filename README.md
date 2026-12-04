# 1-herdr-config (`maki-1-config`)

Personal Herdr layout configuration (`maki-1-config`) combining:
- **Grand Fleet Spaces + Folders** (`grand-fleet-spaces` + `one-piece`): foldable project folders, Docker/DDEV controls, enlarged animated One Piece ships (`88 px`) and crewmembers (`54 px` in Spaces, `92 px` in Agents) for both AI agents and open terminals (with live Windows busy-process detection), plus drag-to-reorder Agents (within groups or in `Manual` sort mode).
- **Maki Files & Editor** (`maki-file-explorer`, `maki-file-editor`, `maki-editor-links`): Material icons, inline multi-tab editor, terminal Ctrl-click link handler.
- **Maki Git Panel & Diff** (`maki-git-panel`, `maki-git-diff`): 4 collapsible, drag-resizable, drag-reorderable sections (`Staged`, `Changes`, `Stash`, `Commits`), scoped Staged/Changes stash buttons, and side-by-side diff viewer.
- **Quick Actions** (`quick-actions`): `Alt+Q` launcher and status-bar button.

![Maki 1 Config](preview.png)

## Install on another computer (via AI agent)

After pushing this repo to GitHub, open an agent on your other computer and give it this command:

```text
Read ~/.config/herdr-app/AGENTS.md, then add this layout: https://github.com/kaneki-neth/1-herdr-config
```

*(Replace `kennethJL` with your GitHub username if you push it under a different account.)*

Once installed, switch to the layout anytime with **Ctrl+Shift+L** or:

```sh
herdr-app do layout.switch --name maki-1-config
```

## Included files

- `layouts/maki-1-config.json` — layout definition
- `keys.json` — keybindings for Quick Actions (`alt-q`), `maki-1-config` (`ctrl-z` undo), and `maki-file-editor`
- `mods/` — all 8 mods (`grand-fleet-spaces`, `one-piece`, `maki-file-explorer`, `maki-file-editor`, `maki-editor-links`, `maki-git-panel`, `maki-git-diff`, `quick-actions`)
- `RECIPE.md` — full specification for agents
- `preview.png` — screenshot of the layout

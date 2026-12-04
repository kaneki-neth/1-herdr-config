# Maki 1 Config

A Windows-ready Herdr layout combining folder-grouped Grand Fleet spaces (with animated One Piece ships and crewmembers for both agents and open terminals), enlarged animated agent characters, a Material-icon file explorer and inline multi-tab editor, a 4-section collapsible, drag-resizable, drag-reorderable Git panel with side-by-side diff viewer, and a Quick Actions status-bar launcher.

![Maki 1 Config](preview.png)

## What you see

- **Left sidebar (`268 px`, `chrome` background):**
  - `workspace-chrome` brand header (`46 px`).
  - **Spaces (`grand-fleet-spaces`):** Spaces grouped into foldable folders with an `88 px` animated ship and `54 px` crew portraits on each active fleet row (`118 px` tall), plus git status tails and Docker/DDEV stack buttons.
  - **Agents (`one-piece`, `region: "agents"`):** Enlarged `92 px` animated character sprites (`96 px` rows) showing live agent poses (`working`, `idle`, `done`, `blocked`, `error`), drag-to-reorder rows (persisted in `localStorage` as `agentOrder`, with `Priority`, `Grouped by space`, and `Manual` sort modes), and a **Crew** appearance button.
  - `workspace-chrome` footer (`69 px`).
- **Center workspace:** `tabs` bar (`42 px`) over the active tab's terminal/mod panes (`10 px` radius, `30 px` `pane` header, `lone: true`), plus a `28 px` bottom status row holding `workspace-status` and the `34 px` `quick-actions` status launcher.
- **Right panel (`368 px`, toggled from the tab bar):** A stack switching between:
  - **Files (`maki-file-explorer`):** Lazy directory tree with Material icons, Git indicators, and right-click file actions.
  - **Changes (`maki-git-panel`):** Repo selector, Fetch/Pull/Push bar, branch picker, pinned commit bar, and four collapsible sections (**Staged**, **Changes**, **Stash**, **Commits**) with `7 px` hoverable resize dividers between expanded sections and drag-to-reorder section headers.

## How it behaves

- **Spaces & Crew (`grand-fleet-spaces` + `one-piece`):**
  - Both agents and ordinary open terminal panes are treated as crewmembers.
  - Clicking a ship selects its Space; clicking a crew portrait focuses that terminal (`pane.focus`).
  - On Windows, a background child-process check (`pollBusyTerminals`, every 4s while visible) detects active child commands (e.g. `php artisan serve`, `npm run watch`) inside `pwsh.exe` so busy terminals show the **working** (walking) pose and idle shells show **idle** (sleeping).
  - Drag spaces into/out of folders, or right-click a Space for both folder/workspace actions and **Raise a new flag…** / **Crew lookup…**.
- **Files & Editor (`maki-file-explorer` + `maki-file-editor` + `maki-editor-links`):**
  - Single-click opens a temporary editor tab; double-click pins it; Ctrl-click file paths in terminals opens them in `maki-file-editor`; `Ctrl+Z` undoes the last move/rename.
- **Git Panel & Diff (`maki-git-panel` + `maki-git-diff`):**
  - Click a section header to fold/unfold; drag a section header vertically (`> 5 px`) to reorder sections (persisted in `localStorage` as `secOrder`); drag the `7 px` divider between two expanded sections to resize (double-click resets).
  - Scoped stash buttons: **Staged** stashes only staged changes (`git stash push --staged`); **Changes** stashes unstaged/untracked changes while keeping staged changes (`git stash push --keep-index`).
  - Clicking changed files, commits, or stashes opens `maki-git-diff` beside the terminal.
- **Quick Actions (`quick-actions`):**
  - Open with **Alt+Q**, the command palette, or the bottom-right status icon to create and run project scripts in new tabs or background jobs.

## Built from

- **Layout:** `layouts/maki-1-config.json` (root `link_handlers: ["maki-editor-links"]`).
- **Mods:**
  - `mods/grand-fleet-spaces/` (combines `spaces-sidebar` folders/stacks with `one-piece` ships & crew)
  - `mods/one-piece/` (Agents sidebar, crew assignment, artwork, Flag & Crew Lookup dialogs)
  - `mods/maki-file-explorer/`
  - `mods/maki-file-editor/`
  - `mods/maki-editor-links/`
  - `mods/maki-git-panel/`
  - `mods/maki-git-diff/`
  - `mods/quick-actions/`
- **Keys:** `keys.json` (`global.alt-q`, `layout:maki-1-config.ctrl-z`, `mod:maki-file-editor`, `mod:maki-file-editor > Input`).
- **Programs used:** `git`, `powershell.exe` / `pwsh` (Windows child-process detection, external apps, script execution), `hc` (machine list, terminal inspection, background Quick Actions), `herdr-app` (creating spaces/tabs), plus optional `ddev`, `docker`, `gh`, `claude`/`codex`, Python 3.

## Watch out

- All custom `maki-*` mods are isolated under `maki-*` names so they do not collide with default `file-explorer`/`git-panel` installations.
- `grand-fleet-spaces` reads `one-piece` artwork from `mods/one-piece/assets/` and shared keys (`one-piece.art`, `one-piece.busy`, `one-piece.captains`, `one-piece.discovered`), so both `grand-fleet-spaces` and `one-piece` must be installed together.
- On macOS/Linux, adjust `mod:maki-file-editor` `ctrl-*` shortcuts in `keys.json` if you prefer `cmd-*`.

## Done when

- `herdr-app check` passes on all 8 mods (`grand-fleet-spaces`, `one-piece`, `maki-file-explorer`, `maki-file-editor`, `maki-editor-links`, `maki-git-panel`, `maki-git-diff`, `quick-actions`).
- `herdr-app do layout.switch --name maki-1-config` activates the layout with `herdr-app status` reporting `"errors": []`.
- Spaces show foldable folders with Grand Fleet ships/crew; Agents show enlarged animated characters; Git Panel sections resize via their dividers and reorder by dragging headers; `Alt+Q` opens Quick Actions.

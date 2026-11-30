# Wizard Notes

A private-by-default, Obsidian-compatible vault of plain `.md` files. Organise nested folders, connect thoughts with wiki links, search titles and text, or write in Markdown without losing ownership of your notes.

## Privacy & your data

The vault is plain `.md` on your disk in the app's data folder: `${APP_DATA_DIR}/data/vault` (mounted as `/data/vault`). It survives uninstall; include this app data folder in your Wizard backups. It is **not** the shared owner Files/media root and the package declares no `shares:` export.

### Use an existing folder (for example a synced Obsidian vault)

**App setting (notes#58):** set **Vault folder** in Notes' app settings to the absolute path of an existing folder on the Wizard (for example a folder Obsidian Sync or Syncthing keeps up to date). The folder is mounted at `/vault`; Notes opens it instead of its own vault and runs as the ids that own the folder, so the files it writes keep the owner's normal ownership and sync tools keep full access. Changing the setting restarts Notes; its own vault in the app data folder is kept untouched, and clearing the setting goes back to it. A folder owned by root on rootful Docker is refused and Notes stays on its own vault, saying why in the Vault sheet. The setting is a host-folder mount, so the App Manager's host-access check reports it to the owner. `GET /api/vault` says which vault the running Notes uses. A hand-written override (below) still wins over the setting.

Without the setting nothing changes: the app keeps its own vault in its data folder and runs as uid/gid 1000. Optional environment settings let an owner open a folder that already exists on the host instead:

- `NOTES_VAULT_DIR`: absolute path of the vault inside the container (default `$DATA_DIR/vault`). It must already exist; Notes refuses to start rather than create a vault when the path is missing. An explicitly selected folder is never seeded, even when empty. An existing mountpoint directory alone does not prove that the intended host mount is present. Hidden entries such as `.obsidian` stay invisible to Notes and its agents.
- `NOTES_UID` / `NOTES_GID`: the numeric ids the server drops to after preparing `/data` (default `1000`). Values must be ASCII decimal ids from `0` through `4294967294`, with at most 10 digits; both are validated before any startup filesystem or identity changes. The container namespace must also map the chosen ids. Pick the container ids that own the host folder, so files Notes writes stay owned by the folder's owner and sync tools keep full access:
  - **Rootless Docker** (container root is the unprivileged host user who runs Docker): `0` and `0`. With the shipped capability restrictions, container root retains the configured `CHOWN`/`SETUID`/`SETGID` capabilities inside that user's namespace; it is not a capability-free runtime. This mode requires separate rootless-container verification.
  - **Rootful Docker**: the host owner's ids, for example `1000`/`1000`. Never `0` there, because that is the real host root.

Add both to the app's Runtipi user-config override (`user-config/wizardapps/wizard-notes/docker-compose.yml`). Keep the image's entrypoint and do not set `user:`:

```yaml
services:
  wizard-notes:
    environment:
      NOTES_UID: '0'          # rootless Docker; use the owner's uid on rootful Docker
      NOTES_GID: '0'
      NOTES_VAULT_DIR: /vault
    volumes:
      - /home/owner/Obsidian Vault:/vault
```

The app's own data (`agent.token`) stays in `${APP_DATA_DIR}/data`; its top-level regular files follow the chosen ids on root startup (symlinks are skipped). Keep that app data directory separate from the owner-selected vault. Startup never recursively chowns directories or either vault. Consequently, changing ids does **not** migrate an existing default `/data/vault`: it can remain owned by the old id and become unreadable or unwritable. Keep its original ids or arrange an explicit owner-controlled ownership migration before switching; returning to the retained default vault also requires ids that can access it.

The selected folder is shared with whatever else edits it (Obsidian, sync), so other devices may change notes between calls: Notes and its agents read before writing and refuse stale revisions. Notes uses its own id-based entries under the folder's `.trash`; restore handles Notes entries, not arbitrary Obsidian trash. Existing hidden files, including `.obsidian`, are not indexed or seeded over. Delete/restore reject symlinks at the trash root, entry, metadata and payload paths. These are current-path checks, not protection against a hostile concurrent disk writer or filesystem race. Remove the override to return to the app's own vault, which is kept.

Wizard Notes joins private agents by default, never the main agent. The install sheet offers **Set up private agent** when none exists. The vault is readable/editable through Wizard only by agents you tick; the owner can explicitly tick other agents and revoke access later. The owner view remains available regardless of agent assignment. This is an app/gateway boundary, not protection against an administrator or a process with access to the owner's disk.

The service accepts owner-authenticated, same-host Wizard browser requests. Optional trusted hosts/origins come from the Runtipi form, never baked-in owner addresses. The declared `/gateway/mcp` route is a box-trusted transport behind owner ingress and the agent-scoped Wizard gateway (which does not inject per-app credentials); browser requests cannot use that route. Direct `/mcp` integrations use the app-data `agent.token` bearer credential. Do not expose the container directly to the Internet.

## Features

- One-screen nested vault tree; sort by name or modified time; new notes/folders, rename, move, trash and restore.
- Plain Markdown editing and reading, formatting shortcuts, linked notes/backlinks, title/body search, daily notes.
- Revision-checked atomic saves, retained local drafts and explicit conflict recovery; external file changes are read on demand.
- Phone thumb swipe opens/closes the drawer with finger tracking, distance/velocity snaps, native vertical scrolling and focused-editor edge protection. Back closes nested views and never exits Wizard.
- Shared Wizard appearance, dialogs, Back, sharing transport and Markdown/editor services; desktop and phone layouts.

## Install

Use the **Wizard Alpha** catalog, select **Wizard Notes**, then choose which agents can use it. The catalog release supplies amd64/arm64 image archives. Runtipi keeps data on uninstall. No sign-up or paid provider is required.

This public package has id `wizard-notes`. An existing local `notes` installation is a separate identity and must not be reinstalled or migrated implicitly.

## API & MCP

`openapi.json` describes the HTTP API. `GET /healthz`, `/api/tree`, `/api/note?path=Inbox/Idea.md`, `/api/search?q=phrase`, `/api/backlinks` and `/api/resolve` are read-only. Mutations use `/api/note`, `/api/folder`, `/api/move`, `/api/delete`, `/api/restore` and `/api/today`.

Saved words (wizard-ux#2186): Notes answers the shell's saved-text contract (`wizard.saved-text/1`). `GET /api/saved-text` says Notes takes saved words; `POST /api/saved-text {text, source: {url?, title?, agent?}}` appends the exact words, as a quote with the agent's name and a link back to the chat, to `Saved.md`. Writes need the box Origin and `X-Wizard-Save: 1`.

The Wizard registry declares streamable-HTTP `/gateway/mcp`; direct integrations use authenticated `/mcp`. Tools are `notes_tree`, `notes_search`, `notes_read`, `notes_write`, `notes_mkdir`, `notes_move`, `notes_delete`. Read before writing and send the current `rev`; never overwrite a conflict blindly. The installed `skill/SKILL.md` documents safe tool use. Paths are vault-relative; no dot segments, absolute paths, symlinks or hidden paths. `Vault.path()` is the central server path gate, reserved as the extension point for future per-path access.

## Run & test

Python 3.12+ and Node 20+; the server uses only Python's standard library.

```sh
DATA_DIR=.data HOST=127.0.0.1 PORT=8799 python3 app/server.py
python3 -m unittest discover -s tests
node --test tests/editor.test.cjs
python3 scripts/check_release.py
```

The app view uses `/wizard-os-home/core/app-client.js` from a Wizard installation. It is not a second copy of the Wizard shell. For real Chromium touch/Back acceptance, install Playwright, provide `WIZARD_CORE` (the approved shell `web/core` directory), and run `node tests/swipe.test.cjs`. Optional `QA_PLAYWRIGHT`, `QA_CHROME` and `QA_OUT` select installed tools/evidence locations. Touch QA uses an in-memory fake vault, never the owner's notes.

Build/release images on your configured build worker using `python3 scripts/release_images.py --help`; publish only archives built from the exact tagged commit. See `scripts/publish_alpha.py --help` for manifest generation from real release assets. No release receipt is fabricated or inferred from source checks.

## Reuse

- REUSE: `WizardApp` appearance, Back, dialogs, Markdown, editor transforms and sharing transport.
- EXTEND: the app-owned tree drawer with touch intent consistent with shell swipe thresholds. No shell navigation code is copied or modified.
- NEW: none in the shared shell. The app owns only vault/domain state and callbacks.

## Live Preview & offline dependencies

Live Preview is the default editor: headings, emphasis, nested list markers, tasks, quotes, fenced code, wiki links, `[text](url)` links and GFM pipe tables render in place. Markdown syntax appears on the caret/selection lines; tap a rendered wiki link to navigate or a rendered link to open it in a new tab, or move the caret onto that line to edit its source. Tapping a table cell (not a link) shows the whole table as editable source; wide tables scroll sideways. Reading uses the same table parse and cell renderer. The book button is a separate non-editable Reading view. Backlinks remain below both views.

- REUSE: CodeMirror 6's native editable DOM, Android/IME handling, selection, history and keymaps; the existing `WizardApp.update.hold`, revision-conflict recovery, appearance, Back and sharing services.
- EXTEND: the existing Notes editor adapter, formatting transforms, list continuation and drawer intent guard. A Lezer Markdown parse supplies disposable decorations without rewriting the document. Composition updates map existing decorations; they never replace the composing DOM or replay native text. Autosave waits for composition to settle.
- NEW: no parallel shell capability. The app-owned Markdown projection/model lives in `editor/`, and its offline bundle in `web/vendor/`. The shared shell has no Live Preview service to reuse; this is a domain editor, not a replacement for `WizardApp.editor` transforms.

CodeMirror was chosen over a home-grown contenteditable line model because preserving native Android composition/autocorrect is the primary risk. It handles platform input; our code only decorates and routes transactions. The raw-string adapter applies LF-indexed editor changes back to original Markdown, preserving untouched BOM, mixed line endings, whitespace and final-newline bytes. Undo/redo retains exact recent raw snapshots, not HTML serialization. The server already reads/writes UTF-8 bytes atomically.

The minified MIT-only editor bundle is committed. No CDN, network font, `node_modules` or Node process is needed at runtime. All bundled dependencies, versions and license texts are in **[NOTICE](web/vendor/NOTICE.txt)**. `package-lock.json` pins build inputs; regenerate with `npm ci --ignore-scripts && npm run build:editor`. CI regenerates it and rejects drift. Run `npm test` for original transforms plus the Live Preview model tests. Browser acceptance uses `tests/live-preview.browser.cjs`, `tests/live-preview-input.browser.cjs` and `tests/tables.browser.cjs` against a disposable scratch host; never use an owner's vault for typing tests. `tests/swipe.test.cjs` keeps the real hosted Back and CDP touch checks.

Synthetic Chromium composition is regression coverage, **not proof of Gboard, Samsung Keyboard, voice typing or WebView on a real phone**. Physical-device keyboard checks remain required before making that claim.

## Roadmap

Sharing (later): the vault is private by default. You can share single notes or whole folders with a standard agent on an ongoing basis (e.g. an "Archimedes" folder: anything moved in is readable/editable by that agent). Moving a note into a shared folder first runs a private-agent redaction pass that marks what you may want to remove; you approve, then it is shared. Access is per agent, per path, revocable.

Sharing and redaction are not implemented in this release.

## License

GPL-3.0-only; see `LICENSE`. The original app and its Wizard UI kit are retained under their existing license. No personal notes, private deployment configuration or owner QA evidence are included in this repository.

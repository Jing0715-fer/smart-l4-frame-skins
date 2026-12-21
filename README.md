# smart-l4-frame-skins

Optional Job card frame skin gallery plugin for **SMART L4**.

Installing this package upgrades SMART L4 with:
- Interactive **Appearance & Frame Gallery** modal inside the Account preferences menu (3 tabs: **Job Frames**, **Theme**, **Background**)
- Animated chibi character frames for `Last Job`, `Best Resolution`, `Dual Crown`, and `Final Map`
- **16 Final Map Themes** (Clean Frame + 10-frame Animated Chibi = 32 styles):
  - **AI-tan (6)**: Gemini, GPT, Qwen, Doubao, Grok, GLM
  - **MyGO!!!!! (5)**: Tomori, Anon, Raana, Soyo, Taki
  - **Ave Mujica (5)**: Uika, Mutsumi, Umiri, Nyamu, Sakiko
- **Workspace Themes**: 6 light/dark-adaptive atmosphere themes, 16 character accent sync presets (one-click sync with active Final Map), and custom HEX accent color
- **Canvas & Global Backgrounds**: 8 light/dark-adaptive backdrop presets (including dynamic Theme Accent Glow), custom wallpaper upload (auto-compressed) or image URL, Canvas-only vs. Full-App Glass scope, grid style (`Grid` / `Dots` / `None`), and Opacity / Blur / Scrim sliders
- Per-slot customization, automatic `FlowGraph` wire port & obstacle geometry, and `localStorage` persistence

## Install into SMART L4

From the root of `smart-L4`:

```bash
pnpm run plugin:frames:install
# or directly:
pnpm --filter @smart_l4/web add github:Jing0715-fer/smart-l4-frame-skins
```

Vite automatically detects `smart-l4-frame-skins` at build/dev time and activates the gallery UI and assets with zero manual code edits.

## Uninstall

```bash
pnpm run plugin:frames:uninstall
# or directly:
pnpm --filter @smart_l4/web remove smart-l4-frame-skins
```

Once removed, SMART L4 cleanly falls back to its built-in Classic Tech frames with zero gallery UI and zero extra bundle weight.

## Development

```bash
pnpm install
pnpm run build
```

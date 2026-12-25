# Mariya Studio Photo Work

**Mariya Studio Photo Work** is a Windows desktop plugin application (`.exe` installer) for **ChatGPT**, designed specifically for photo studio workflows with full bilingual **English & Malayalam (മലയാളം)** support.

---

## Features / സവിശേഷതകൾ

- **Direct ChatGPT Login & Persistent Session**: Works just like ChatGPT (`chatgpt.com`). Sign in once with your OpenAI, Google, Microsoft, or Apple account and stay logged in across restarts.
- **Shared Prompt Composer & Live Studio Details Panel**: Everything typed in the software's prompt box is sent directly to your logged-in ChatGPT workspace, and ChatGPT's response is captured live inside the **ChatGPT Details** panel for one-click **Copy**, **Save (`.txt` / `.html` / `.md`)**, or **Print**.
- **Studio Photo Work Presets**: Built-in one-click studio prompt tools (Portrait Retouching Guide, Wedding Album Layout & Captions, Passport & Visa Photo Specs, AI Background & Photo Prompt, Photoshop Action/Script Helper, Client Quote & Studio Package) plus the ability to add your own custom presets.
- **Offline Saved History**: Automatically stores your shared prompts and ChatGPT responses locally so you can browse, copy, or print previous details anytime.
- **Always-on-Top Pin & Quick Summon (`Ctrl + Shift + M`)**: Keep the app pinned neatly above Adobe Photoshop or Lightroom while editing photos.
- **Dark & Light Studio Themes + English / മലയാളം UI**.
- **Windows Computer Installer (`.exe`)**: Standard NSIS setup wizard with Start Menu shortcut, Desktop shortcut, and Add/Remove Programs uninstaller.

---

## Installation (Windows)

1. Download **`Mariya Studio Photo Work Setup 1.0.0.exe`** from the [Releases](../../releases) page.
2. Double-click the installer `.exe` and follow the setup wizard.
3. Launch **Mariya Studio Photo Work** from your Desktop or Start Menu.
4. Click **ChatGPT Login** and sign in with your ChatGPT account.

---

## Development & Building from Source

```bash
npm install
npm start            # Run locally in Electron
npm run build:win    # Build Windows NSIS installer (.exe) in dist/
```

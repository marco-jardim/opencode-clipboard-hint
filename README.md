# opencode-clipboard-hint

> OpenCode plugin that shows a toast notification when an image is in the clipboard

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Platform](https://img.shields.io/badge/platform-Windows-blue)](https://www.microsoft.com/windows)

## Problem Solved

Terminal/TUI applications (like OpenCode TUI) capture keyboard input at a lower level, bypassing global keyboard hooks. This means the autopaste feature in [mcp-windows-clipboard](https://github.com/marco-jardim/mcp-windows-clipboard) can't detect when you press Ctrl+V.

This plugin works around that limitation by polling the clipboard and showing a toast notification when an image is detected.

## Demo

When you copy an image (screenshot, etc.), you'll see:

```
Image in clipboard - ask AI to analyze it
```

Then just ask the AI: "analyze my clipboard" or "what's in my clipboard?"

## Installation

### Option 1: Global (recommended)

```bash
# Clone the repo
git clone https://github.com/marco-jardim/opencode-clipboard-hint.git
cd opencode-clipboard-hint

# Copy to OpenCode plugin directory
mkdir -p ~/.config/opencode/plugin
cp clipboard-hint.js ~/.config/opencode/plugin/
```

### Option 2: Project-specific

```bash
# In your project directory
mkdir -p .opencode/plugin
cp /path/to/clipboard-hint.js .opencode/plugin/
```

### Option 3: Direct download

```bash
# Download directly to plugin directory
mkdir -p ~/.config/opencode/plugin
curl -o ~/.config/opencode/plugin/clipboard-hint.js \
  https://raw.githubusercontent.com/marco-jardim/opencode-clipboard-hint/main/clipboard-hint.js
```

## How It Works

1. **Polls clipboard** every 2 seconds using PowerShell
2. **Detects images** via `[System.Windows.Forms.Clipboard]::ContainsImage()`
3. **Shows toast** only when image first appears (not spammy)
4. **Resets** when clipboard is cleared or text is copied

## Configuration

Edit `clipboard-hint.js` to customize:

```javascript
// Change polling interval (default: 2000ms)
const CHECK_INTERVAL_MS = 2000

// Change toast message
message: "Image in clipboard - ask AI to analyze it"
```

## Requirements

- **Windows 10/11** - Uses Windows-specific PowerShell clipboard API
- **OpenCode** - The AI coding assistant
- **PowerShell** - Included with Windows

## Companion MCP Server

For full clipboard functionality (reading images, text, autopaste in GUI apps), use:

**[mcp-windows-clipboard](https://github.com/marco-jardim/mcp-windows-clipboard)** - Native Windows clipboard access via MCP

## License

GPL-3.0 - See [LICENSE](LICENSE) for details.

## Related

- [OpenCode](https://opencode.ai) - The AI coding assistant
- [OpenCode Plugins Docs](https://opencode.ai/docs/plugins/) - Plugin development guide
- [mcp-windows-clipboard](https://github.com/marco-jardim/mcp-windows-clipboard) - MCP clipboard server

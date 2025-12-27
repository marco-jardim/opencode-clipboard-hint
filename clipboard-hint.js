/**
 * OpenCode Plugin: Clipboard Image Hint
 * 
 * Shows a toast notification when an image is detected in the clipboard.
 * Works around the limitation that TUI apps can't detect Ctrl+V.
 * 
 * @license GPL-3.0
 */

/** Check interval in milliseconds */
const CHECK_INTERVAL_MS = 2000

/** PowerShell command to check if clipboard has image */
const PS_CHECK_IMAGE = `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Clipboard]::ContainsImage()`

/**
 * @type {import("@opencode-ai/plugin").Plugin}
 */
export const ClipboardHintPlugin = async ({ client, $ }) => {
  let lastHadImage = false

  // Start polling clipboard
  setInterval(async () => {
    try {
      // Use PowerShell to check clipboard (works on Windows)
      const result = await $`powershell -NoProfile -Command ${PS_CHECK_IMAGE}`.text()
      const hasImage = result.trim().toLowerCase() === 'true'

      // Show toast only when image first appears
      if (hasImage && !lastHadImage) {
        await client.tui.showToast({
          body: {
            message: "Image in clipboard - ask AI to analyze it",
            variant: "info"
          }
        })
      }

      lastHadImage = hasImage
    } catch {
      // Silently ignore errors (non-Windows, PowerShell issues, etc.)
    }
  }, CHECK_INTERVAL_MS)

  // Return empty hooks object (we only need the interval)
  return {}
}

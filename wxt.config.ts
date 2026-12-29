import { defineConfig } from "wxt";
// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  manifest: {
    name: "SnipeIt",
    version: "1.0.0",
    description: "Local OCR and image conversion utility tool",
    permissions: [
      "storage",
      "offscreen",
      "clipboardWrite",
      "downloads",
      "contextMenus",
      "activeTab",
      "scripting",
    ],
    commands: {
      "start-ocr": {
        suggested_key: {
          default: "Ctrl+Shift+X",
          mac: "Command+Shift+X",
        },
        description: "Capture area for OCR / image conversion",
      },
    },
    content_security_policy: {
      extension_pages:
        "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';",
    },
  },
});

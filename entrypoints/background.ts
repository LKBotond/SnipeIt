import { browser } from "wxt/browser";
import { MessageHandler } from "./background/messaging/messageHandlers/backgroundHandler";
import { initializeOffscreen } from "./background/osLifecycle";
import {
  handleConversion,
  initializeContextMenus,
} from "./background/contextMenus/contextMenu";

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(async () => {
    try {
      await initializeOffscreen();
      await initializeContextMenus();
    } catch (err) {
      console.error("Installation setup failed:", err);
    }
  });

  browser.runtime.onStartup.addListener(async () => {
    try {
      await initializeOffscreen();
    } catch (err) {
      console.error("Startup setup failed:", err);
    }
  });

  browser.contextMenus.onClicked.addListener((info) => {
    handleConversion(info)
      .then((converted) => {
        console.debug("conversion results: ", converted);
        browser.downloads.download({
          url: converted.dataURL,
          filename: `converted.${converted.name}`,
          saveAs: true,
        });
      })
      .catch((error) => {
        console.error("Failed to convert image, ", error);
      });
  });
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.debug("Message Received: ", message);

    const action = message?.action;
    const handler = MessageHandler[action as keyof typeof MessageHandler];
    if (handler) {
      Promise.resolve((handler as any)(message.payload))
        .then((result) => {
          sendResponse(result);
        })
        .catch((error) => {
          console.error(`Error in handler for ${action}:`, error);
          sendResponse(undefined);
        });

      return true;
    }
  });
});

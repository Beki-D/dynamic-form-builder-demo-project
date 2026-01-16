import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";
import { isMockEnabled } from "./config";

export const worker = setupWorker(...handlers);

export const startMockServiceWorker = async () => {
  console.log("[MSW] isMockEnabled:", isMockEnabled);
  if (isMockEnabled) {
    await worker.start({
      quiet: false,
      onUnhandledRequest: "bypass",
    });
  }
};

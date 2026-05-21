export function createClickWindowCounter({ requiredClicks = 5, windowMs = 3000 } = {}) {
  let clicks = [];

  return {
    recordClick(now = performance.now()) {
      clicks = clicks.filter((time) => now - time <= windowMs);
      clicks.push(now);

      if (clicks.length >= requiredClicks) {
        clicks = [];
        return true;
      }

      return false;
    },
    reset() {
      clicks = [];
    }
  };
}

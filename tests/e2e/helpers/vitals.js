async function installVitalsCapture(page) {
  await page.addInitScript(() => {
    window.__numeraVitals = {
      cls: 0,
      lcp: 0,
      inp: 0,
      lcpSupported: false,
      clsSupported: false,
      inpSupported: false
    };

    try {
      if ('PerformanceObserver' in window) {
        const clsObserver = new PerformanceObserver((entryList) => {
          for (const entry of entryList.getEntries()) {
            if (!entry.hadRecentInput) {
              window.__numeraVitals.cls += entry.value;
            }
          }
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
        window.__numeraVitals.clsSupported = true;
      }
    } catch (_) {}

    try {
      if ('PerformanceObserver' in window) {
        const lcpObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries();
          const last = entries[entries.length - 1];
          if (last && Number.isFinite(last.startTime)) {
            window.__numeraVitals.lcp = Math.max(window.__numeraVitals.lcp, last.startTime);
          }
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
        window.__numeraVitals.lcpSupported = true;
      }
    } catch (_) {}

    try {
      if ('PerformanceObserver' in window) {
        const inpObserver = new PerformanceObserver((entryList) => {
          for (const entry of entryList.getEntries()) {
            const duration = Number(entry.duration || 0);
            if (Number.isFinite(duration)) {
              window.__numeraVitals.inp = Math.max(window.__numeraVitals.inp, duration);
            }
          }
        });
        inpObserver.observe({ type: 'event', durationThreshold: 16, buffered: true });
        window.__numeraVitals.inpSupported = true;
      }
    } catch (_) {}
  });
}

async function readVitals(page) {
  return page.evaluate(() => {
    const vitals = window.__numeraVitals || {};
    return {
      cls: Number(vitals.cls || 0),
      lcp: Number(vitals.lcp || 0),
      inp: Number(vitals.inp || 0),
      lcpSupported: Boolean(vitals.lcpSupported),
      clsSupported: Boolean(vitals.clsSupported),
      inpSupported: Boolean(vitals.inpSupported)
    };
  });
}

module.exports = {
  installVitalsCapture,
  readVitals
};

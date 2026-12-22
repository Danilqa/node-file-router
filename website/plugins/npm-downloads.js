const PACKAGE_NAME = 'node-file-router';
const FIRST_PUBLISHED_YEAR = 2023;
const REQUEST_TIMEOUT_MS = 10000;

// The all-time total on 2026-12-22 was 91,630. Used when npm is unreachable during the build.
const KNOWN_TOTAL_DOWNLOADS = 91000;

// npm serves at most 18 months per request, so the all-time total is summed year by year.
async function fetchYearDownloads(year) {
  const url = `https://api.npmjs.org/downloads/point/${year}-01-01:${year}-12-31/${PACKAGE_NAME}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`npm responded with ${response.status} for ${year}`);
  }

  const { downloads } = await response.json();
  if (!Number.isFinite(downloads)) {
    throw new Error(`npm returned no download count for ${year}`);
  }

  return downloads;
}

async function fetchTotalDownloads() {
  const currentYear = new Date().getUTCFullYear();
  const years = [];
  for (let year = FIRST_PUBLISHED_YEAR; year <= currentYear; year++) {
    years.push(year);
  }

  const downloadsPerYear = await Promise.all(years.map(fetchYearDownloads));

  return downloadsPerYear.reduce((total, downloads) => total + downloads, 0);
}

module.exports = function npmDownloadsPlugin() {
  return {
    name: 'npm-downloads',

    async loadContent() {
      try {
        // A total never goes down, so anything below the known one is a bad response.
        return Math.max(await fetchTotalDownloads(), KNOWN_TOTAL_DOWNLOADS);
      } catch (error) {
        console.warn(`[npm-downloads] Using the known total, npm is unavailable: ${error.message}`);
        return KNOWN_TOTAL_DOWNLOADS;
      }
    },

    async contentLoaded({ content, actions }) {
      actions.setGlobalData({ total: content });
    }
  };
};

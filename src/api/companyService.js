import companiesData from '../data/companies.json';

const NETWORK_DELAY_MS = 450;

/**
 * Fetches the company dataset from the bundled JSON file.
 * @param {Object} [options]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<Array<object>>}
 */
export async function fetchCompanies({ signal } = {}) {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(resolve, NETWORK_DELAY_MS);

    if (signal?.aborted) {
      clearTimeout(timeout);
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timeout);
          reject(new DOMException('Aborted', 'AbortError'));
        },
        { once: true },
      );
    }
  });

  return JSON.parse(JSON.stringify(companiesData));
}


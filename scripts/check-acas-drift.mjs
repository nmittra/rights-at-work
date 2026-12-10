import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HASHES_PATH = resolve(process.cwd(), 'src/lib/triage/acas-hashes.json');
const SHOULD_UPDATE = process.argv.includes('--update');

const ACAS_URLS = [
  'https://www.acas.org.uk/dismissals',
  'https://www.acas.org.uk/dismissals/unfair-dismissal',
  'https://www.acas.org.uk/pay-and-deductions',
  'https://www.acas.org.uk/checking-holiday-entitlement',
  'https://www.acas.org.uk/discrimination-and-the-law',
  'https://www.acas.org.uk/grievance-procedure-step-by-step',
  'https://www.acas.org.uk/early-conciliation',
  'https://www.acas.org.uk/contact',
];

function normalizeHtmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

function setGitHubOutput(name, value) {
  const outPath = process.env.GITHUB_OUTPUT;
  if (!outPath) return;
  const escaped = String(value).replace(/\r?\n/g, '%0A');
  appendFileSync(outPath, `${name}=${escaped}\n`);
}

async function main() {
  const previous = JSON.parse(readFileSync(HASHES_PATH, 'utf8'));
  const next = {};
  const changed = [];

  for (const url of ACAS_URLS) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'RightsAtWork-DriftCheck/0.1 (civic-open-source)' },
      });
      if (!res.ok) {
        console.warn(`Warning: ${url} returned HTTP ${res.status}`);
        next[url] = previous[url] ?? '';
        continue;
      }
      const html = await res.text();
      const digest = sha256(normalizeHtmlToText(html));
      next[url] = digest;

      if (previous[url] && previous[url] !== digest) {
        changed.push(`- ${url}`);
      } else if (!previous[url]) {
        changed.push(`- ${url} (new baseline)`);
      }
    } catch (err) {
      console.warn(`Warning: failed to fetch ${url}: ${err instanceof Error ? err.message : String(err)}`);
      next[url] = previous[url] ?? '';
    }
  }

  if (SHOULD_UPDATE) {
    writeFileSync(HASHES_PATH, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
    console.log('Updated Acas hash baseline in src/lib/triage/acas-hashes.json');
  }

  const hasChanges = changed.length > 0;
  setGitHubOutput('changed', hasChanges ? 'true' : 'false');
  setGitHubOutput('summary', changed.join('\n'));

  if (hasChanges) {
    console.log('Detected Acas guidance changes:\n' + changed.join('\n'));
  } else {
    console.log('No Acas guidance drift detected.');
  }
}

await main();

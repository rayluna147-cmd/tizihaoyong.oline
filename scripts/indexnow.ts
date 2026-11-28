import fs from 'fs';
import path from 'path';
import { SITE_CONFIG } from '../src/lib/site';

const ROOT = process.cwd();
const KEY = process.env.INDEXNOW_KEY || '7f4c9a2e8b1d4f6a9c3e5b7d2a8f1c4e';
const HOST = new URL(SITE_CONFIG.domain).host;
const KEY_LOCATION = `${SITE_CONFIG.domain}/${KEY}.txt`;

async function run() {
  const registryPath = path.join(ROOT, 'CONTENT_REGISTRY.json');
  if (!fs.existsSync(registryPath)) {
    throw new Error('CONTENT_REGISTRY.json not found. Run npm run build first.');
  }

  const registry = JSON.parse(fs.readFileSync(registryPath, 'utf-8')) as {
    articles: Array<{ url: string }>;
  };

  const coreUrls = [
    '/',
    '/airport-recommend/',
    '/ladder-recommend/',
    '/airport-ranking/',
    '/ladder-ranking/',
    '/brands/',
    '/reviews/',
    '/pricing/',
    '/clients/',
    '/ai-tutorials/',
    '/knowledge/',
    '/troubleshooting/',
    '/beginner-guide/',
  ];

  const urlList = Array.from(
    new Set([...coreUrls, ...registry.articles.map((a) => a.url)])
  ).map((u) => `${SITE_CONFIG.domain}${u}`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`📡 Submitting ${urlList.length} URLs to Bing IndexNow (${HOST})...`);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (res.ok || res.status === 202) {
    console.log(`✅ IndexNow submission succeeded (HTTP ${res.status}): ${urlList.length} URLs submitted.`);
  } else {
    const text = await res.text();
    console.warn(`⚠️ IndexNow returned HTTP ${res.status}: ${text}`);
  }
}

run().catch((err) => {
  console.error('❌ IndexNow error:', err.message);
  process.exit(1);
});

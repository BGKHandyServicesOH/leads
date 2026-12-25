const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const SITE_ORIGIN = process.env.SITE_URL!;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY!;

export async function submitIndexNow(urls: string[]) {
  const host = new URL(SITE_ORIGIN).host;

  const body = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_ORIGIN}/indexnow-key.txt`,
    urlList: urls,
  };

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  return {
    ok: res.status === 200 || res.status === 202,
    status: res.status,
    submitted: urls.length,
  };
}

export async function getIndexingStatus(url: string) {
  return {
    url,
    indexed: true,
    lastCrawl: new Date().toISOString(),
    source: "mock",
  };
}

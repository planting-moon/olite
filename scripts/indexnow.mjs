// Tells IndexNow search engines (Bing and others) which pages a deploy changed.
//   node scripts/indexnow.mjs save     before the deploy: keeps the live pages' text
//   node scripts/indexnow.mjs submit   after it: sends the pages whose text is different in the new build
import { readFile, writeFile } from "node:fs/promises";

const SITE = "https://olite.dev";
// Public on purpose: the same key is served at /<key>.txt to prove we own the site.
const KEY = "eaeb2c32b08ca6fe4a8ffb58d87b9aa4";
const SAVED = ".indexnow.json";

const mainText = (html) =>
  (/<title>[\s\S]*?<\/title>/.exec(html)?.[0] + (/<main>[\s\S]*<\/main>/.exec(html)?.[0] ?? ""))
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const built = (file) => readFile(`.next/server/app/${file}`, "utf8");

if (process.argv[2] === "save") {
  const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const pages = {};
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const response = await fetch(url);
    if (response.ok) pages[new URL(url).pathname] = mainText(await response.text());
  }
  await writeFile(SAVED, JSON.stringify(pages));
  console.log(`Saved ${Object.keys(pages).length} pages.`);
} else {
  const before = JSON.parse(await readFile(SAVED, "utf8"));
  const sitemap = await built("sitemap.xml.body");
  const changed = [];
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const { pathname } = new URL(url);
    // The homepage has no built file, because it is made on each request.
    const html = await built(`${pathname.slice(1)}.html`).catch(() => null);
    if (html && mainText(html) !== before[pathname]) changed.push(url);
  }
  console.log(`Changed: ${changed.join(", ") || "none"}`);

  if (changed.length > 0 && process.argv[2] === "submit") {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "olite.dev", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: changed })
    });
    console.log(`IndexNow answered ${response.status}.`);
    if (!response.ok) process.exitCode = 1;
  }
}

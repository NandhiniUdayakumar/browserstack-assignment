import { test } from "@playwright/test";
import axios from "axios";

// Placeholder image
const localImageUrl = "file:///mnt/data/647a782c-2217-4674-a766-9ed8c72396b0.png";
const TRANSLATE_API = "https://api.mymemory.translated.net/get";

test("(BrowserStack compatible)", async ({ page, browserName }) => {

  // ❌ Skip WebKit – El País blocks it on cloud devices (BrowserStack)
  if (browserName === "webkit") {
    test.skip(true, "WebKit is blocked by elpais.com on BrowserStack");
  }

  console.log("Navigating to El País homepage...");

  await page.goto("https://elpais.com/", {
    timeout: 120000,
    waitUntil: "domcontentloaded",
  });

  // Region banner handling
  try {
    await page.locator('button[aria-label="Ir a El País España"]').click({ timeout: 3000 });
  } catch {}

  console.log("Navigating to Opinion page...");

  await page.goto("https://elpais.com/opinion/", {
    timeout: 120000,
    waitUntil: "domcontentloaded", // (load) breaks on BrowserStack
  });

  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(1500);

  console.log("Extracting articles...");

  const articles = await page.locator("article").all();
  const firstFive = articles.slice(0, 5);

  let translatedTitles: string[] = [];

  for (let i = 0; i < firstFive.length; i++) {
    const article = firstFive[i];

    const title =
      (await article.locator("h1, h2, h3").first().innerText().catch(() => "")) ?? "";

    const contentParagraphs =
      (await article.locator("p").allTextContents().catch(() => [])) ?? [];

    const content = contentParagraphs.join(" ");

    console.log(`\n===== Article ${i + 1} =====`);
    console.log("Title:", title || "(no title found)");
    console.log("Content (first 300 chars):", content.substring(0, 300), "...");
    console.log("Image URL (placeholder):", localImageUrl);

    // Translation API
    try {
      const { data } = await axios.get(TRANSLATE_API, {
        params: { q: title, langpair: "es|en" },
      });

      const translated = data?.responseData?.translatedText || "(translation failed)";
      translatedTitles.push(translated);
      console.log("Translated Title:", translated);
    } catch (err: any) {
      console.log("Translation error:", err?.message || err);
    }
  }

  // Frequency analysis
  console.log("\n===== Repeated Words in Translated Titles =====");

  const wordCounts: Record<string, number> = {};

  translatedTitles
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/)
    .forEach((w) => {
      if (!w) return;
      wordCounts[w] = (wordCounts[w] || 0) + 1;
    });

  Object.entries(wordCounts)
    .filter(([_, count]) => count > 2)
    .forEach(([word, count]) => console.log(`${word}: ${count}`));

  console.log("\n===== DONE =====\n");
});

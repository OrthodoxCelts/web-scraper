import express from "express";
import { chromium } from "playwright";
import cors from "cors";
import { scrapeListings } from "./utils/scraper.js";

const app = express();
// const port = process.env.PORT || 5001;
const port = 5001;

app.use(cors());

app.get("/scrape", async (req, res) => {
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-blink-features=AutomationControlled", // key anti-detection flag
      ],
    });
    const listings = await scrapeListings({ browser, retryCount: 0 });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await browser?.close(); // close here, not inside scraper.js
  }
});

app.listen(port, () => {
  console.log(`Scraper server running on http://localhost:${port}`);
});
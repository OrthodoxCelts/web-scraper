const MAX_RETRIES = 3;

const validateBook = (book) => {
  return (
    typeof book.title === "string" &&
    book.title !== "N/A" &&
    typeof book.price === "string" &&
    book.price !== "N/A" &&
    typeof book.link === "string"
  );
};

export const scrapeListings = async ({ browser, retryCount = 0 }) => {
  console.log("scraper.js loaded — books.toscrape.com version");
  
  const page = await browser.newPage();

  try {
    await page.goto("https://books.toscrape.com/", {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    await page.waitForSelector(".product_pod", { timeout: 10000 });

    const books = await page.$$eval(".product_pod", (elements) => {
      return elements.map((el) => {
        const title = el.querySelector("h3 a")?.getAttribute("title") || "N/A";

        const price = el.querySelector(".price_color")?.innerText || "N/A";

        const rating = el.querySelector("p.star-rating")?.className
          .replace("star-rating", "")
          .trim() || "N/A";

        const availability =
          el.querySelector(".availability")?.innerText.trim() || "N/A";

        const relativeLink = el.querySelector("h3 a")?.getAttribute("href") || "";
        const link = relativeLink
          ? "https://books.toscrape.com/" + relativeLink
          : "N/A";

        return { title, price, rating, availability, link };
      });
    });

    const validBooks = books.filter(validateBook);

    if (validBooks.length === 0) {
      throw new Error("No books found on the page");
    }

    return validBooks;

  } catch (err) {
    if (retryCount < MAX_RETRIES) {
      console.log(`Retrying... (${retryCount + 1}/${MAX_RETRIES})`);
      await new Promise((r) => setTimeout(r, 1000 * (retryCount + 1)));
      await page.close().catch(() => {});
      return scrapeListings({ browser, retryCount: retryCount + 1 });
    }

    throw new Error(`Failed after ${MAX_RETRIES} attempts: ${err.message}`);

  } finally {
    await page.close().catch(() => {});
  }
};
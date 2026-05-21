const { chromium } = require("playwright");

(async () => {

  const browser = await chromium.launch({
    headless: false,
    channel: "chrome",
    args: [
      "--disable-blink-features=AutomationControlled",
      "--no-sandbox",
      "--disable-infobars",
    ]
  });

  const context = await browser.newContext({
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
  });

  const page = await context.newPage();

  await page.goto("https://chatgpt.com");

  console.log("Please LOG IN to ChatGPT manually...");
  console.log("You have 60 seconds!");
  await page.waitForTimeout(60000);
  console.log("Continuing...");

  const textarea = page.locator("#prompt-textarea");
  await textarea.waitFor({ timeout: 30000 });

  // ✅ Fixed prompt using backtick template safely
  const prompt = [
    "Generate a premium mortgage refinancing poster for Karthik Mortgage Inc.",
    "STYLE: Modern cinematic finance ad, white and orange colors, elegant typography, social media ready 1080x1080.",
    "LOGO AREA: Top right - KM Karthik Mortgage Inc, Your Home Your Story Our Promise.",
    "HEADLINE: Save more. Stress less. Live better.",
    "SUBTEXT: Lower your rate, Raise your everyday.",
    "SAVINGS HIGHLIGHT: You could save $387 or more every month! Lower payments, More possibilities, Real impact.",
    "BODY: A better mortgage does not just save you money, it gives you freedom. More moments. More life.",
    "FEATURES: Lower Monthly Payments, Fast Refinancing Process, Real Human Support, Cash-Out Opportunities, Flexible Loan Options.",
    "CTA: CALL NOW TO SEE HOW MUCH YOU CAN SAVE!",
    "PHONE: +1 (984) 255-8817",
    "EMAIL: karthik@karthikmortgage.com",
    "WEBSITE: www.karthikmortgage.com",
    "NMLS: 2507848",
    "High quality image only."
  ].join(" ");

  await textarea.fill(prompt);
  await page.keyboard.press("Enter");

  console.log("Waiting for image to generate...");
  await page.waitForTimeout(180000);

  await page.screenshot({ path: "debug.png" });
  console.log("Screenshot saved as debug.png");

  try {
    const downloadButton = page.locator('button:has-text("Download")');
    await downloadButton.waitFor({ timeout: 30000 });

    const downloadPromise = page.waitForEvent("download");
    await downloadButton.click();
    const download = await downloadPromise;
    await download.saveAs("poster.png");
    console.log("Image saved as poster.png!");

  } catch (e) {
    console.log("Download button not found. Check debug.png");
  }

  await browser.close();

})();
import { chromium } from "playwright";
import fs from "fs";

async function login() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto("https://code.42.tech");

  console.log("Login manuellement...");

  await page.waitForURL("**/home", { timeout: 0 });

  const cookies = await page.context().cookies();

  fs.writeFileSync(
    "src/auth/cookies.json",
    JSON.stringify(cookies, null, 2)
  );

  console.log("Cookies saved");
}

login();
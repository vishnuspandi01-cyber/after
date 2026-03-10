import { test, expect } from "@playwright/test";

test("aftertest", async ({ browser }) => {

const context = await browser.newContext(); na tha inga king
const page = await context.newPage();

await page.goto("https://www.amazon.in/");

await page.locator("//input[@id='twotabsearchtextbox']").fill("iphone17 pro");
await page.keyboard.press("Enter");

const [newPage] = await Promise.all([
context.waitForEvent("page"),
page.locator("//h2[text()='Results']//ancestor::div[@data-cel-widget='search_result_0']//following-sibling::div[@role='listitem']//descendant::h2[contains(@aria-label,'Sponsored Ad - iPhone 17 Pro Max 2 TB: 17.42 cm (6.9″) Display with Promotion') and contains(@aria-label,'Center Stage Front Camera; Silver')]").first().click()
]);

await newPage.waitForLoadState();

});

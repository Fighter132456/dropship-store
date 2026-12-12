import { expect, test, type Page } from "@playwright/test";

// a buyer's way: pick a number of pieces, add, follow the notice to the cart, change the number, take the product out
const PRODUCT = "/products/00000000-0000-4000-8000-00000000000a";

async function openProduct(page: Page, baseURL: string) {
  await page.context().addCookies([{ name: "e2e-catalog", value: "1", url: baseURL }]);
  // the dev server compiles on first use: press nothing before the page is interactive
  await page.goto(PRODUCT, { waitUntil: "networkidle" });
}

for (const [name, viewport] of [["phone", { width: 390, height: 844 }], ["desktop", { width: 1366, height: 850 }]] as const) {
  test(`a buyer adds several pieces and edits the cart (${name})`, async ({ page, baseURL }) => {
    await page.setViewportSize(viewport);
    await openProduct(page, baseURL!);

    const more = page.getByRole("button", { name: /^(More|Więcej)/ });
    await more.click();
    await more.click();
    await page.getByRole("button", { name: /Dodaj do koszyka|Add to cart/ }).click();

    const notice = page.getByRole("status").filter({ hasText: /Dodano do koszyka|Added to cart/ });
    await expect(notice).toContainText("3");
    await expect(page).toHaveURL(new RegExp(PRODUCT));
    await expect(page.getByRole("link", { name: /^(Koszyk|Cart) \(3\)/ }).first()).toBeVisible();

    await notice.getByRole("link", { name: /Przejdź do koszyka|Go to cart/ }).click();
    await expect(page).toHaveURL(/\/cart$/);
    const main = page.getByRole("main");
    await expect(main).toContainText("× 3");
    await expect(main).toContainText("37,50");
    await expect(main).toContainText(/w cenie produktu|included in the price/);
    await expect(main).not.toContainText("0,00");

    await main.getByRole("button", { name: /^(More|Więcej)/ }).click();
    await expect(main).toContainText("× 4");
    await main.getByRole("button", { name: /^(Fewer|Mniej)/ }).click();
    await expect(main).toContainText("× 3");

    await main.getByRole("button", { name: /^(Remove|Usuń)/ }).click();
    await expect(main).toContainText(/Twój koszyk jest pusty|Your cart is empty/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  });
}

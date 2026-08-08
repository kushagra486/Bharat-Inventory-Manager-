import { test, expect } from "@playwright/test";
import { signUpOwner, testEmail, addProduct } from "./helpers";

test("a delivery partner can claim a packed order and mark it delivered", async ({ page, browser }) => {
  const shopName = `E2E Delivery Kirana ${Date.now()}`;
  const productName = `E2E Delivery Atta ${Date.now()}`;

  await signUpOwner(page, { fullName: "E2E Delivery Owner", email: testEmail("delivery-owner") });

  await page.goto("/dashboard/settings");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  await page.fill("#business_name", shopName);
  await page.click('button:has-text("Save changes")');
  await page.waitForTimeout(1500);

  await addProduct(page, { name: productName, price: "80" });

  // --- Customer places an online order ---
  const customerContext = await browser.newContext(
    process.env.PW_LOCAL_PROXY
      ? { proxy: { server: process.env.PW_LOCAL_PROXY, bypass: "localhost,127.0.0.1" } }
      : {},
  );
  const customerPage = await customerContext.newPage();
  const customerEmail = testEmail("delivery-customer");

  await customerPage.goto("/shop");
  await customerPage.waitForTimeout(1000);
  await customerPage.locator('button:has-text("Create account")').first().click();
  await customerPage.fill('input[placeholder="Your name"]', "E2E Delivery Customer");
  await customerPage.fill('input[placeholder="Email address"]', customerEmail);
  await customerPage.fill('input[placeholder="Phone number"]', "9999999998");
  await customerPage.fill('input[placeholder="Password"]', "e2e-test-password-123");
  await customerPage.click('button[type="submit"]:has-text("Create account")');
  await customerPage.waitForTimeout(3000);

  const needsEmailConfirmation = await customerPage.locator("text=Check your email").count();
  test.skip(
    needsEmailConfirmation > 0,
    "This Supabase project has email confirmation enabled, so a fresh signup has no session to " +
      "check out with. Disable 'Confirm email' under Auth settings for the project this suite runs " +
      "against (a test/staging project, not production) to exercise this flow.",
  );

  // The auth overlay animates out on success — wait for it to actually be
  // gone rather than racing its close transition with the next click.
  await customerPage.waitForSelector("text=Create your account", { state: "detached", timeout: 10_000 });
  await customerPage.locator(`a:has-text("${shopName}")`).first().click();
  await customerPage.waitForURL(/\/shop\/.+/, { timeout: 10_000 });
  await customerPage.waitForTimeout(800);

  await customerPage.locator('button:has-text("ADD")').first().click();
  await customerPage.locator('nav button:has-text("Cart")').click();
  await customerPage.waitForTimeout(500);

  await customerPage.fill('input[placeholder="Your name"]', "E2E Delivery Customer");
  await customerPage.fill('input[placeholder="Phone number"]', "9999999998");
  await customerPage.locator('button:has-text("Checkout")').first().click();
  await customerPage.waitForTimeout(2500);
  await customerContext.close();

  // --- Owner marks the order packed and ready for pickup ---
  await page.goto("/dashboard/orders");
  await page.waitForTimeout(1500);
  await page.locator("tbody tr").first().locator("text=Not started").click();
  await page.locator('[role="menuitem"]:has-text("Packed")').click();
  await page.waitForTimeout(1000);
  await expect(page.locator("tbody tr").first().locator("text=Packed")).toBeVisible();

  // --- Delivery partner claims and delivers it ---
  const partnerContext = await browser.newContext(
    process.env.PW_LOCAL_PROXY
      ? { proxy: { server: process.env.PW_LOCAL_PROXY, bypass: "localhost,127.0.0.1" } }
      : {},
  );
  const partnerPage = await partnerContext.newPage();

  // The Delivery Partner app is one SPA shell (like the customer app) —
  // sign-up happens in an overlay, not a separate route.
  await partnerPage.goto("/delivery");
  await partnerPage.waitForTimeout(1000);
  await partnerPage.locator('button:has-text("Become a partner")').first().click();
  await partnerPage.fill('input[placeholder="Your name"]', "E2E Test Rider");
  await partnerPage.fill('input[placeholder="Email address"]', testEmail("delivery-partner"));
  await partnerPage.fill('input[placeholder="Phone number"]', "9999999997");
  await partnerPage.fill('input[placeholder="Password"]', "e2e-test-password-123");
  await partnerPage.click('button[type="submit"]:has-text("Create partner account")');
  await partnerPage.waitForTimeout(2500);

  const partnerNeedsConfirmation = await partnerPage.locator("text=Check your email").count();
  test.skip(partnerNeedsConfirmation > 0, "Email confirmation is enabled for this Supabase project.");

  await partnerPage.waitForSelector("text=Become a partner", { state: "detached", timeout: 10_000 });

  // Go online from the Profile tab to start seeing the available-deliveries feed.
  await partnerPage.locator('nav button:has-text("Profile")').click();
  await partnerPage.locator('button:has-text("Go online")').click();
  await partnerPage.waitForTimeout(500);

  await partnerPage.locator('nav button:has-text("Available")').click();
  await expect(partnerPage.locator(`text=${shopName}`).first()).toBeVisible({ timeout: 10_000 });
  await expect(partnerPage.locator("text=Collect ₹80.00 cash on delivery").first()).toBeVisible();
  await expect(partnerPage.locator(`text=${productName}`).first()).toBeVisible();
  await partnerPage.locator('button:has-text("Claim this delivery")').first().click();
  await partnerPage.waitForTimeout(1000);

  await partnerPage.locator('nav button:has-text("Deliveries")').click();
  await expect(partnerPage.locator("text=Mark delivered").first()).toBeVisible();
  await partnerPage.locator('button:has-text("Mark delivered")').first().click();
  await partnerPage.waitForTimeout(1000);

  // The owner's orders table should now show the assigned partner.
  await page.reload();
  await page.waitForTimeout(1500);
  await expect(page.locator("tbody tr").first().locator("text=E2E Test Rider")).toBeVisible();

  await partnerContext.close();
});

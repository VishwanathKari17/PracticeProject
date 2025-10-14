import { test, expect, Page } from '@playwright/test';
import { PageObjectManager } from '../PageObjects/pageObjectManager';
//convert json->String->jsonObj
const dataset=JSON.parse(JSON.stringify(require("../utils/testData.json")));


test("Successful Login Flow", async ({ page }) => {
  const pageObjectManager = new PageObjectManager(page);
  const loginPage = pageObjectManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.navigateLoginPage();
  await loginPage.login(dataset[0].username,dataset[0].password);
  await page.waitForSelector('text=Welcome', { timeout: 5000 });
  await expect(page.locator('text=Welcome')).toBeVisible();
  await expect(loginPage.logOutBtn).toBeEnabled();
})

test.only("Invalid Login Flow", async ({ page }) => {
  const pageObjectManager = new PageObjectManager(page);
  const loginPage = pageObjectManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.navigateLoginPage();
  await loginPage.login(dataset[1].username,dataset[1].password);
  await expect(page.locator('text=Your username is invalid!')).toBeVisible();
})


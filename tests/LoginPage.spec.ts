import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../PageObjects/pageObjectManager';
import { getRunnableTests } from '../utils/excelReader';

const runnableTests = getRunnableTests();

runnableTests.forEach((data) => {
  // include TestCaseId in title if present
  const idKey = Object.keys(data).find((k) => k.toLowerCase().includes('testcase') || k.toLowerCase() === 'id');
  const idPart = idKey ? ` [${data[idKey]}]` : '';

  test(`Successful Login: ${data.username}${idPart}`, async ({ page }) => {
    const pageObjectManager = new PageObjectManager(page);
    const loginPage = pageObjectManager.getLoginPage();

    await loginPage.goTo();
    await loginPage.navigateLoginPage();

    await loginPage.userNameTxt.fill(data.username);
    await loginPage.passwodTxt.fill(data.password);
    await loginPage.loginBtn.click();
    
    await expect(page.locator('text=Welcome')).toBeVisible();
    await expect(loginPage.logOutBtn).toBeEnabled();

  });



test(`Invalid Username: ${data.username}${idPart}`, async ({ page }) => {
    const pageObjectManager = new PageObjectManager(page);
    const loginPage = pageObjectManager.getLoginPage();

    await loginPage.goTo();
    await loginPage.navigateLoginPage();

    await loginPage.userNameTxt.fill(data.username);
    await loginPage.passwodTxt.fill(data.password);
    await loginPage.loginBtn.click();
    
    await expect(page.locator('text=Your username is invalid!')).toBeVisible();
    //await expect(loginPage.userNameTxt).toBeVisible();

  });































});
import { test, expect, Page } from '@playwright/test';
import { PageObjectManager } from '../PageObjects/PageObjectManager';
//convert json->String->jsonObj
const dataset=JSON.parse(JSON.stringify(require("../utils/regTestData.json")));

test("registerUserFlow", async ({ page }) => {
    const pageObjectManager = new PageObjectManager(page);
    const loginPage = pageObjectManager.getLoginPage();
    const regPage = pageObjectManager.getRegPage();
    await loginPage.goTo();
    await regPage.navigateRegisterPage();
    await regPage.submitRegistration(dataset[0].username,dataset[0].password);
})
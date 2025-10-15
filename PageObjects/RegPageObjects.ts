import { Locator, Page } from '@playwright/test';
export class RegPageObjects {
    page: Page;
    testregisterPageLnk: Locator;
    userNameTxt: Locator;
    passwodTxt: Locator;
    confirmpasswodTxt: Locator;
    registerBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.testregisterPageLnk = page.locator('//a[contains(text(),"Test Register Page")]');
        this.userNameTxt = page.locator('//input[@id="username"]');
        this.passwodTxt = page.locator('//input[@id="password"]');
        this.confirmpasswodTxt = page.locator('//input[@id="confirmPassword"]');
        this.registerBtn = page.locator('//button[contains(text(),"Register")]');
    }

    async navigateRegisterPage(){
        await this.testregisterPageLnk.click();
    }

    async submitRegistration(username: string, password: string){
        await this.userNameTxt.fill(username);
        await this.passwodTxt.fill(password);
        await this.confirmpasswodTxt.fill(password);
        await this.registerBtn.click();
    }
}
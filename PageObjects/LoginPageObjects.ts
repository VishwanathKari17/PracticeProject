import { Locator, Page } from '@playwright/test';

export class LoginPageObjects {
  private url: string = 'https://practice.expandtesting.com/';
  page: Page;
  testLoginPageLnk: Locator;
  userNameTxt: Locator;
  passwodTxt: Locator;
  loginBtn: Locator;
  logOutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.testLoginPageLnk = page.locator('//a[contains(text(),"Test Login Page")]');
    this.userNameTxt = page.locator('//input[@id="username"]');
    this.passwodTxt = page.locator('//input[@id="password"]');
    this.loginBtn = page.locator('//button[contains(text(),"Login")]');
    this.logOutBtn = page.locator('//i[contains(text(),"Logout")]');
  }

  async goTo() {
    await this.page.goto(this.url);
  }
  async navigateLoginPage(){
    await this.testLoginPageLnk.click(); 
  }

  async login(username: string, password: string) {
    await this.userNameTxt.fill(username);
    await this.passwodTxt.fill(password);
    await this.loginBtn.click();
  }

  async getPageTitle() {
    return await this.page.title();
  }

}
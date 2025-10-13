import { Page } from '@playwright/test';
import { LoginPageObjects } from '../PageObjects/loginPageObjects';

export class LoginPageImpl {
  private page: Page;
  private loginPageObjects: LoginPageObjects;
  private url: string = 'https://practice.expandtesting.com/';

  constructor(page: Page) {
    this.page = page;
    this.loginPageObjects = new LoginPageObjects(page);
  }

  async goTo() {
    await this.page.goto(this.url);
  }
  async navigateLoginPage(){
    await this.loginPageObjects.testLoginPageLnk.click();
   
  }

}
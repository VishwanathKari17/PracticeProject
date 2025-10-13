import { Page } from '@playwright/test';
import { LoginPageObjects } from '../PageObjects/loginPageObjects';

export class PageObjectManager {
  private page: Page;
  public loginPage: LoginPageObjects;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPageObjects(this.page);
  }

  getLoginPage(){
        return this.loginPage;
    }
}
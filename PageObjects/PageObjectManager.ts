import { Page } from '@playwright/test';
import { LoginPageObjects } from './LoginPageObjects';
import { RegPageObjects } from './RegPageObjects';


export class PageObjectManager {
  private page: Page;
  public loginPage: LoginPageObjects;
  public registerPage: RegPageObjects;
 

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPageObjects(this.page);
    this.registerPage = new RegPageObjects(this.page);
   
  }

  getLoginPage(){
        return this.loginPage;
    }

    getRegPage(){
        return this.registerPage;
    }
   
}
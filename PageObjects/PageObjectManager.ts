import { Page } from '@playwright/test';
import { LoginPageObjects } from '../PageObjects/LoginPageObjects';
import { RegPageObjects } from './regPageObjects';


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
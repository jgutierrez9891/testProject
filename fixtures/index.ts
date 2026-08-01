import { test as base } from '@playwright/test';
import { LoginPage }    from '../pages/LoginPage';
import { HomePage }     from '../pages/HomePage';
//import { CheckoutPage } from '../pages/CheckoutPage';

// Define qué páginas están disponibles como fixture
type Pages = {
  loginPage:    LoginPage;
  homePage:     HomePage;
  //checkoutPage: CheckoutPage;
};

// Extiende el test base con tus páginas — esto elimina el boilerplate en cada spec
export const test = base.extend<Pages>({
  loginPage:    async ({ page }, use) => { await use(new LoginPage(page)); },
  homePage:     async ({ page }, use) => { await use(new HomePage(page)); },
  //checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
});

export { expect } from '@playwright/test';
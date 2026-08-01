import { test } from '../fixtures';
import users from '../data/users.json';

test.describe('Autenticación', () => {

  test('Login User with correct email and password', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.login(users.valid.email, users.valid.password);
    await homePage.waitForPageLoad();
    await homePage.expectWelcomeMessage();
  });

  test('Login User with incorrect email and password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.valid.email, 'wrong-password');
    await loginPage.expectError('Your email or password is incorrect!');
  });

  test('Logout User', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.login(users.valid.email, users.valid.password);
    await homePage.waitForPageLoad();
    await homePage.expectWelcomeMessage();
    await homePage.logout();
    await homePage.waitForPageLoad();
    await homePage.expectLogoutMessage();
  });

  test.only('Register User with existing email', async ({ homePage }) => {
    await homePage.goto();
    await homePage.clickAuthButton();
    await homePage.register(users.valid_register.name, users.valid_register.email);
    await homePage.waitForPageLoad();
    await homePage.expectEmailExistingError('Email Address already exist!');
  });

});
import {test, expect} from '@playwright/test';

test('Login Page', async({page}) => {
        // Base Url
        const baseUrl = 'https://www.saucedemo.com';

        // Locators
        const usernameInput = page.locator('#user-name');
        const passwordInput = page.locator('#password'); 
        const loginButton = page.locator('#login-button');

        //Navigate to the login page
        await page.goto(baseUrl);
        await usernameInput.fill('standard_user'); 
        await passwordInput.fill('secret_sauce');
        await loginButton.click();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
}); 
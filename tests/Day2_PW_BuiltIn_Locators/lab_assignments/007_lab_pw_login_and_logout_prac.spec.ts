import {test,expect} from '@playwright/test';


test('Valid Data Login test',async ({page})=>{
   
    await page.goto("https://automationpractice.techwithjatin.com/");

    await expect(page).toHaveTitle('Automation Practice');

    await expect(page).toHaveURL('https://automationpractice.techwithjatin.com/');

    await page.waitForTimeout(3000);
    await page.getByText("Sign in").click();
    await expect(page).toHaveTitle('Login - Automation Practice');
    await expect(page).toHaveURL('https://automationpractice.techwithjatin.com/login?back=my-account');

    await page.waitForTimeout(3000);
    
    await page.locator('xpath=//input[@id=\'email\']').fill("madhukartest@gmail.com");
    await page.waitForTimeout(1000);
    await page.locator('xpath=//input[@id=\'passwd\']').fill("QAtest123");

    await page.locator(`span:has-text("Sign in")`).first().click();
    await page.waitForTimeout(1000);

    await expect(page).toHaveTitle('My account - Automation Practice');
    await expect(page).toHaveURL('https://automationpractice.techwithjatin.com/my-account');
    const signOutText = page.getByText('Sign out', { exact: true }).first();

    await signOutText.click()

    await expect(page).toHaveTitle('Login - Automation Practice');
    await expect(page).toHaveURL('https://automationpractice.techwithjatin.com/login?back=my-account');

    

})
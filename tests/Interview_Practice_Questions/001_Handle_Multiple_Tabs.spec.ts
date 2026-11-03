import{expect,test} from '@playwright/test';


test('Handle Multiple Tabs', async ({ page,context}) => {
    await page.goto('https://grotechminds.com/behavioral-amp-soft-skills-questions-for-software-testers/');

   
    const pagePromise = page.waitForEvent('popup');
    
    await page.locator("[data-id='c7d1a0a'] a[target='_blank']").first().click();


    const newpage = await pagePromise;

    console.log("New Page title", await newpage.title());

    await newpage.bringToFront();

    console.log("Old Page title",await page.title());

   


});
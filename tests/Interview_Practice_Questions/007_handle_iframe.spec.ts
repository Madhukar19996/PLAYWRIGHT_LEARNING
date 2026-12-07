import{test,expect} from '@playwright/test'


/*

test('Handling iframe in playwright', async({page})=>{

await page.goto("https://qaautomationlabs.com/testing/iframe.php");

const myframe=page.frameLocator('title=iframe 1');

const iframeText=await myframe.getByText("I am iFrame 1");

await iframeText.click();

await page.waitForTimeout(3000);

await expect(page.getByText("I am iFrame 1")).toContainText('I am iFrame 1');

})

*/
test('Handling iframe in playwright', async({page})=>{

await page.goto("https://qaautomationlabs.com/testing/iframe.php");

const myframe = page.frameLocator("[name='iframe1']");

const iframeText = myframe.getByText("I am iFrame 1");

await iframeText.click();

await expect(iframeText).toContainText("I am iFrame 1");
})

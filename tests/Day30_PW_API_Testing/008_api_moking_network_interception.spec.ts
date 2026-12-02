import { expect, test } from '@playwright/test';



test('Mock fruits API', async ({ page }) => {

    // Step 1 : create  the fake response 
    const fakeResponse = [
        { id: 100, name: 'XYZ' },
        { id: 101, name: 'ABC' }
    ]


    // Step 2 : intercept the API request (register Before navigation)

    await page.route('**/api/v1/fruits', async route => {
        // Handle the matching request with the fake response.
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeResponse)
        });
    });


    // Step 3 : navigate and verify 
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('XYZ')).toBeVisible();
    await expect(page.getByText('ABC')).toBeVisible();

});


//Requirement : Keep the original data (Apple, Orange) and add one more record 
test('Modify the live API response', async ({ page }) => {


    // Step intercept the API request (register Before navigation)
    await page.route('**/api/v1/fruits', async route => {

        //fetch original server response 
        const response = await route.fetch();


        // extract original JSON 
        const json = await response.json();

        // add a new record 
        json.push({ name: 'XYZ', id: 100 });

        //return modified response 
        await route.fulfill({ response, json })
    });

    // Step 3 : navigate and verify 
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('XYZ')).toBeVisible();

})


// Block image requests from Demoblaze.

test('Block the images', async ({ browser }) => {
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const blockedImageRequests: string[] = [];
    const successfulImageRequests: string[] = [];
    const isDemoblazeImageRequest = (url: string, resourceType: string) => {
        if (resourceType !== 'image') {
            return false;
        }

        const hostname = new URL(url).hostname;
        return hostname === 'demoblaze.com' || hostname.endsWith('.demoblaze.com');
    };

    context.on('requestfinished', request => {
        if (isDemoblazeImageRequest(request.url(), request.resourceType())) {
            successfulImageRequests.push(request.url());
        }
    });

    await context.route('**/*', async route => {
        const request = route.request();
        if (isDemoblazeImageRequest(request.url(), request.resourceType())) {
            blockedImageRequests.push(request.url());
            console.log(request.url());
            await route.abort();
            return;
        }

        await route.continue();
    });

    const page = await context.newPage();
    try {
        await page.goto('https://www.demoblaze.com/');

        expect(blockedImageRequests.length).toBeGreaterThan(0);
        expect(successfulImageRequests).toEqual([]);
    } finally {
        await context.close();
    }
})
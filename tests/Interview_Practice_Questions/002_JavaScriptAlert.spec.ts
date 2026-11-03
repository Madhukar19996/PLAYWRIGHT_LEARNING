import{expect,test} from '@playwright/test';


test('JavaScript alert', async({page})=>{


  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");


  page.on('dialog', async dialog =>{

  console.log(dialog.message());

   await dialog.accept('Madhukar Pandey');

  })
  
  //const simpleJsAlertButton = page.getByRole('button', { name: 'Click for JS Alert' });
  // simpleJsAlertButton.click();

  //await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
})

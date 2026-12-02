import {expect,test} from '@playwright/test';
import dotenv from 'dotenv' ;

dotenv.config();  //loads .env automatically 

const user=process.env.BASIC_AUTH_USERNAME;  //read a value 


test('Basic Authentication', async({request})=>{

const username=process.env.BASIC_AUTH_USERNAME;
const password=process.env.BASIC_AUTH_PASSWORD;


const encoded=Buffer.from(`${username}:${password}`).toString('base64');


const  res= await request.get('https://postman-echo.com/basic-auth',{

    headers: {Authorization : `Basic ${encoded}`}

});

expect(res.status()).toBe(200);
const body=await res.json();
console.log(body);
expect(body.authenticated).toBe(true);



})

test('API key authentication',async({request})=>{
const apiKey = process.env.OPENWEATHER_API_KEY;
if (!apiKey) {
    throw new Error('Missing OPENWEATHER_API_KEY. Add a valid key to .env.');
}
const res = await request.get('https://api.openweathermap.org/data/2.5/weather', {
 params: { q: 'Delhi', appid: apiKey }
});
expect(res.status()).toBe(200);
const resBody = await res.json();
console.log(resBody);
expect(resBody.name).toBe('Delhi');
expect(resBody).toHaveProperty('weather');
expect(resBody).toHaveProperty('main');





})








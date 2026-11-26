import{test,expect} from '@playwright/test';

import fs from 'fs';

const requestPayload = JSON.parse(
    fs.readFileSync('test-data/post_request_body.json', 'utf-8')
);

const Base_URL="https://restful-booker.herokuapp.com";
test('Create booking from Json',async({request})=>{

        const response =await request.post(`${Base_URL}/booking`,{ data:requestPayload });

        const responseBody= await response.json();
        console.log(responseBody);
        expect(response.status()).toBe(200);
        expect(responseBody.booking).toHaveProperty('firstname');
        expect(responseBody.bookingid).toBeTruthy();
        expect(responseBody.booking.firstname).toBe(requestPayload.firstname);
        expect(responseBody.booking.lastname).toBe(requestPayload.lastname);
        expect(responseBody.booking.totalprice).toBe(requestPayload.totalprice);



})


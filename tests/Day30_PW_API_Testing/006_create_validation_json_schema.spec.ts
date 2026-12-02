import { expect, test } from '@playwright/test';
import Ajv from 'ajv'; 



const BaseURL = "https://restful-booker.herokuapp.com";


test("Validation of API Json Schema", async ({ request }) => {
    
    //Step 1 : Send Get request
    const response = await request.get(`${BaseURL}/booking`)

    const responseBody = await response.json();

    console.log(responseBody);


    //Step 2 : define json schema
    const schema = {

        "type": "array",
        "items": {
            "type": "object",
            "properties": {
                "bookingid": {
                    "type": "integer"
                }
            },
            "required": [
                "bookingid"
            ]
        }
    }

    // Step 3 : validate response against schema 

     const ajv =new Ajv();
     const validate =ajv.compile(schema);
     const isValid= validate(responseBody);
     expect(isValid).toBe(true)




})
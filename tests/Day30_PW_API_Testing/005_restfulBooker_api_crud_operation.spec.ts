import { test, expect } from '@playwright/test';
import fs from 'fs';
import { DateTime } from 'luxon';



function readJson(filePath: String) {
   const jsonData = fs.readFileSync(filePath, 'utf-8');  //read file as text 
   return JSON.parse(jsonData);                      // text --> JS object 
}

const Base_URL = 'https://restful-booker.herokuapp.com';

//const requestPlayload = readJson('test-data/post_request_body.json');

test('Update Booking - Create, Get, partial update, Update and delete a Booking Record', async ({ request }) => {

   // Step 1: Create a new booking using POST request 
   const requestPlayload = readJson('./test-data/post_request_body.json');
   const postResponse = await request.post(`${Base_URL}/booking`, { data: requestPlayload })

   const responseBody = await postResponse.json()

   console.log(responseBody); //Print the response body 

   const bookingId = responseBody.bookingid;  // store the bookingid 



   expect(postResponse.status()).toBe(200); // status code 
   expect(postResponse.statusText()).toBe('OK'); // status text 
   expect(responseBody.bookingid).toBeTruthy();


   // Step 2: Get a new booking  user using Get request (optional)
   const getResponse = await request.get(`${Base_URL}/booking/${bookingId}`);

   const getresponseBody = await getResponse.json()

   console.log(getresponseBody); //Print the response body 

   expect(getResponse.status()).toBe(200); // status code 
   expect(getResponse.statusText()).toBe('OK'); // status text 
   expect(getresponseBody).toHaveProperty('firstname');
   expect(getresponseBody.firstname).toBe('Piyush');
   expect(getresponseBody.lastname).toBe('Pandey');


   //step 3:Create token  - this is request for Put/patch/delete request
   const createtokenData = readJson('./test-data/token_request_body.json');
   const tokenresponse = await request.post(`${Base_URL}/auth`, { data: createtokenData });
   const tokenResponseBody = await tokenresponse.json();
   console.log(tokenResponseBody);
   const token = tokenResponseBody.token;


   // Step 4: patch a partial update for new booking  user using Patch request

   const patchrequestData = readJson('./test-data/patch_request_body.json');
   const patchResponse = await request.patch(`${Base_URL}/booking/${bookingId}`, {
      headers: {
         "Content-Type": "application/json",
         "Cookie": `token=${token}`,
      },
      data: patchrequestData,
   });

   const patchresponseBody = await patchResponse.json()

   console.log(patchresponseBody); //Print the response body 

   expect(patchResponse.status()).toBe(200); // status code 
   expect(patchResponse.statusText()).toBe('OK'); // status text 
   expect(patchresponseBody).toHaveProperty('firstname');
   expect(patchresponseBody.firstname).toBe('Sunny');
   expect(patchresponseBody.lastname).toBe('Pandit');


   // Step 5: Full update a new booking  user using Put request
   const putrequestData = readJson('./test-data/put_request_body.json');
   const putResponse = await request.put(`${Base_URL}/booking/${bookingId}`, {
      headers: {
         "Content-Type": "application/json",
         "Cookie": `token=${token}`,
      },
      data: putrequestData,
   });

   const putresponseBody = await putResponse.json()

   console.log(putresponseBody); //Print the response body 

   expect(putResponse.status()).toBe(200); // status code 
   expect(putResponse.statusText()).toBe('OK'); // status text 
   expect(putresponseBody).toHaveProperty('firstname');
   expect(putresponseBody.firstname).toBe('Ayush');
   expect(putresponseBody.lastname).toBe('Singh');


    // Step 6:Delete a new booking  user using delete request

    
   const deleteResponse = await request.delete(`${Base_URL}/booking/${bookingId}`, {
      headers: {
         "Content-Type": "application/json",
         "Cookie": `token=${token}`,
      }
   });

   //const deleteresponseBody = await deleteResponse.json()

   //console.log(deleteresponseBody); //Print the response body 

   expect(deleteResponse.status()).toBe(201); // status code 
   expect(deleteResponse.statusText()).toBe('Created'); // status text
   console.log("Booking detailes are Deleted...")



})

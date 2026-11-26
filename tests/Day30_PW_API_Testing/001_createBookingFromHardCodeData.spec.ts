import {expect,test} from '@playwright/test';

const Base_URL= "https://restful-booker.herokuapp.com";

const requestPayload ={
    "firstname" : "Madhukar",
    "lastname" : "Pandey",
    "totalprice" : 150,
    "depositpaid" : true,
    "bookingdates" :{
        "checkin" : "2026-11-25",
        "checkout" : "2026-11-30"
        },
    "additionalneeds" : "Breakfast"
};

test('Create Booking',async({request})=>{

    const response=await request.post(`${Base_URL}/booking`,{data:requestPayload});

    const responseBody= await response.json(); //Parse the body 

    console.log(responseBody); //Print the response body 

    expect(response.status()).toBe(200); // status code 

    expect(responseBody.bookingid).toBeTruthy(); // Id generated 
    expect(responseBody.booking.firstname).toBe(requestPayload.firstname);
    expect(responseBody.booking.lastname).toBe(requestPayload.lastname);
    expect(responseBody.booking.totalprice).toBe(requestPayload.totalprice);
    expect(responseBody.booking.depositpaid).toBe(requestPayload.depositpaid);
    expect(responseBody.booking.bookingdates.checkin).toBe(requestPayload.bookingdates.checkin);
    expect(responseBody.booking.bookingdates.checkout).toBe(requestPayload.bookingdates.checkout);



  



})
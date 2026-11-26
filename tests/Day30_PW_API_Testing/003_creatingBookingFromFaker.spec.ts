import {test,expect} from '@playwright/test';

import {faker} from '@faker-js/faker';
import {DateTime} from 'luxon';


const firstname=faker.person.firstName();
const lastname=faker.person.lastName();
const totalprice=faker.number.int({min:1000, max:5000});
const depositPaid=faker.datatype.boolean();
const checkinDate=DateTime.now().toFormat('yyyy-MM-dd');
const checkoutDate=DateTime.now().plus({days:5}).toFormat('yyyy-MM-dd');


const requestPayload={
                        "firstname" : firstname,
    "lastname" : lastname,
    "totalprice" : totalprice,
    "depositpaid" : depositPaid,
    "bookingdates" : {
        "checkin" : checkinDate,
        "checkout" : checkoutDate
    },
    "additionalneeds" : "Lunch"
}

const Base_URL='https://restful-booker.herokuapp.com'
test('Creating Booking from Faker library',async({request})=>{


     const response=await request.post(`${Base_URL}/booking`,{data:requestPayload});

     const responseBody=await response.json();
     console.log(responseBody);
     expect(response.status()).toBe(200);
     expect(responseBody.booking).toHaveProperty('firstname');
     expect(responseBody.bookingid).toBeTruthy();
     expect(responseBody.booking.firstname).toBe(requestPayload.firstname);
     expect(responseBody.booking.lastname).toBe(requestPayload.lastname);
     expect(responseBody.booking.totalprice).toBe(requestPayload.totalprice);
     
    
    })



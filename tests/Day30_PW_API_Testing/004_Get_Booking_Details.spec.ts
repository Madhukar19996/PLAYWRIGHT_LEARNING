import {test,expect} from '@playwright/test';

const Base_URL='https://restful-booker.herokuapp.com';

const bookingId=350;
const firstname="Madhukar";
const lastname="Pandey";


test('Get Booking Details By ID',async({request})=>{

      const response= await request.get(`${Base_URL}/booking/${bookingId}`);
        
     const responseBody= await response.json();
     console.log(responseBody);
     
    expect(response.status()).toBe(200);
    expect(responseBody).toHaveProperty('firstname');
    expect(responseBody).toBeTruthy();
    expect(responseBody.firstname).toBe('Madhukar');
    expect(responseBody.lastname).toBe('Pandey');
    expect(responseBody.totalprice).toBe(150);

})

test('Get Bookings Details By querry params',async({request})=>{

      const response= await request.get(`${Base_URL}/booking`, 
        
        {params:

        {
            firstname:firstname,
            lastname:lastname
        }
      })
      
     const responseBody= await response.json();
     console.log(responseBody);

     for(const item of responseBody){
      
     expect(item).toHaveProperty('bookingid');
     expect(typeof item.bookingid).toBe('number');
     expect(item.bookingid).toBeGreaterThan(0);


     }
     

})
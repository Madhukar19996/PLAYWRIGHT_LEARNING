import { expect, test } from '@playwright/test';
import fs from 'fs';

let uploadPdfFile : string ; // shared with the doadload test 
test.describe('File Upload and Download', () => {


    test('Upload Pdf file', async ({ request }) => {

        const fileBuffer = fs.readFileSync('./uploads/Playwright_Day33_Schema_Validation_File_Upload_Notes.pdf')  //read local file 

        const response = await request.post('https://api.escuelajs.co/api/v1/files/upload', {

            multipart: {

                file: {

                    name: 'Playwright_Day33_Schema_Validation_File_Upload_Notes.pdf',
                    mimeType: 'application/pdf',
                    buffer: fileBuffer
                }

            }
        });

        expect(response.status()).toBe(201)  //created 

        const responseBody=await response.json();

        expect(responseBody.originalname).toBe('Playwright_Day33_Schema_Validation_File_Upload_Notes.pdf')
      
        uploadPdfFile=responseBody.filename;

        console.log("Upload file :" , uploadPdfFile);


        }) 
    
    
    
    })

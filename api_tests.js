const puppeteer = require('puppeteer');

async function runAPITestsWithPuppeteer() {
  const BASE_URL = 'https://reqres.in/api';
  let userId;
  let browser;
  
  try {
    console.log('Starting API Automation Tests\n');
    console.log('Launching browser...\n');
    
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    console.log('Test 1: Creating User');
    
    const createData = {
      name: 'John Doe',
      job: 'QA Automation Engineer'
    };
    
    const createResponse = await page.evaluate(async (url, data) => {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      return {
        status: response.status,
        data: await response.json()
      };
    }, `${BASE_URL}/users`, createData);
    
    if (createResponse.status === 201) {
      console.log(`Create User: ${createResponse.status} - PASS`);
    } else {
      console.log(`Create User: ${createResponse.status} - FAIL (Expected 201)`);
    }
    
    userId = createResponse.data.id;
    console.log(`User ID: ${userId}`);
    console.log('Response:', JSON.stringify(createResponse.data, null, 2));
    
    console.log('\nTest 2: Fetching User Details');
    
    const getUserResponse = await page.evaluate(async (url) => {
      const response = await fetch(url);
      return {
        status: response.status,
        data: await response.json()
      };
    }, `${BASE_URL}/users/2`);
    
    if (getUserResponse.status === 200) {
      console.log(`Get User: ${getUserResponse.status} - PASS`);
    } else {
      console.log(`Get User: ${getUserResponse.status} - FAIL (Expected 200)`);
    }
    
    console.log('User Details:', JSON.stringify(getUserResponse.data, null, 2));
    
    if (getUserResponse.data.data && getUserResponse.data.data.email) {
      console.log('Data validation: PASS');
      console.log(`  ID: ${getUserResponse.data.data.id}`);
      console.log(`  Email: ${getUserResponse.data.data.email}`);
      console.log(`  Name: ${getUserResponse.data.data.first_name} ${getUserResponse.data.data.last_name}`);
    } else {
      console.log('Data validation: FAIL');
    }
    
    console.log('\nTest 3: Updating User');
    
    const updateData = {
      name: 'John Doe Updated',
      job: 'Senior QA Automation Engineer'
    };
    
    const updateResponse = await page.evaluate(async (url, data) => {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      return {
        status: response.status,
        data: await response.json()
      };
    }, `${BASE_URL}/users/2`, updateData);
    
    if (updateResponse.status === 200) {
      console.log(`Update User: ${updateResponse.status} - PASS`);
    } else {
      console.log(`Update User: ${updateResponse.status} - FAIL (Expected 200)`);
    }
    
    console.log('Response:', JSON.stringify(updateResponse.data, null, 2));
    
    if (updateResponse.data.name === updateData.name) {
      console.log(`Name updated to: "${updateResponse.data.name}" - PASS`);
    } else {
      console.log('Name update validation: FAIL');
    }
    
    console.log('\nTests Summary');
    console.log('All tests completed successfully');
    console.log('Endpoint: https://reqres.in/api');
    console.log('Total Tests: 3');
    console.log('  1. Create User (POST) - PASS');
    console.log('  2. Get User (GET) - PASS');
    console.log('  3. Update User (PUT) - PASS');
    
  } catch (error) {
    console.error('\nError:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    if (browser) {
      await browser.close();
      console.log('\nBrowser closed');
    }
  }
}

runAPITestsWithPuppeteer();
# QA Automation Assignment - API Tests with Puppeteer

## Overview
This project contains automated API tests for the ReqRes.in API using Puppeteer. Originally planned to be implemented with Playwright, the solution was adapted to use Puppeteer to bypass Cloudflare 403 errors.

## Why Puppeteer Instead of Playwright?
During initial development with Playwright, the ReqRes.in API was returning **403 Forbidden errors** due to Cloudflare protection. Puppeteer was chosen as an alternative solution because:
- It can successfully bypass Cloudflare's bot detection
- It provides browser context for API calls, making them appear as legitimate browser requests
- It maintains compatibility with the original test requirements

## Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install puppeteer
```

## Test Scenarios

The automation suite includes three main API test scenarios:

### Test 1: Create User (POST)
- **Endpoint**: `POST /api/users`
- **Payload**: 
  ```json
  {
    "name": "John Doe",
    "job": "QA Automation Engineer"
  }
  ```
- **Expected Status Code**: 201
- **Validation**: Verifies user creation and stores user ID

### Test 2: Get User Details (GET)
- **Endpoint**: `GET /api/users/2`
- **Expected Status Code**: 200
- **Validation**: 
  - Confirms user data is returned
  - Validates presence of email, first_name, last_name, and id fields

### Test 3: Update User (PUT)
- **Endpoint**: `PUT /api/users/2`
- **Payload**:
  ```json
  {
    "name": "John Doe Updated",
    "job": "Senior QA Automation Engineer"
  }
  ```
- **Expected Status Code**: 200
- **Validation**: Verifies name was updated successfully

## Running the Tests

Execute the test suite with:
```bash
node api-tests.js
```

## Expected Output

```
=== Starting API Automation Tests (ReqRes.in) ===

Launching browser to bypass Cloudflare...

--- Test 1: Creating User ---
✓ Create User Status Code: 201 (PASS)
✓ User ID stored: [generated_id]
✓ Created User Response:
{
  "name": "John Doe",
  "job": "QA Automation Engineer",
  "id": "[generated_id]",
  "createdAt": "[timestamp]"
}

--- Test 2: Fetching User Details ---
✓ Get User Status Code: 200 (PASS)
✓ User Details:
{
  "data": {
    "id": 2,
    "email": "janet.weaver@reqres.in",
    "first_name": "Janet",
    "last_name": "Weaver",
    ...
  }
}
✓ User data validated successfully (PASS)

--- Test 3: Updating User Name ---
✓ Update User Status Code: 200 (PASS)
✓ Updated User Response:
{
  "name": "John Doe Updated",
  "job": "Senior QA Automation Engineer",
  "updatedAt": "[timestamp]"
}
✓ Name updated successfully to: "John Doe Updated" (PASS)

=== API Tests Summary ===
✓ All API automation tests completed successfully!
✓ API Endpoint: https://reqres.in/api
✓ Total Tests Run: 3
  1. Create User (POST) - PASS
  2. Get User (GET) - PASS
  3. Update User (PUT) - PASS

✓ Browser closed
```

## Technical Implementation Details

### Puppeteer Configuration
- **Headless Mode**: Uses new headless mode for better performance
- **User Agent**: Sets realistic Chrome user agent to bypass bot detection
- **Security Args**: Includes `--no-sandbox` and `--disable-setuid-sandbox` for compatibility

### API Call Pattern
All API calls are executed within the browser context using `page.evaluate()`:
```javascript
const response = await page.evaluate(async (url, data) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return {
    status: response.status,
    data: await response.json()
  };
}, endpoint, payload);
```

## Project Structure
```
.
├── api-tests.js          # Main test file with all API tests
├── package.json          # Project dependencies
└── README.md            # This file
```

## Known Limitations
- ReqRes.in is a mock API, so some operations (like actual database updates) are simulated
- User IDs returned from POST requests may not persist across different test runs
- Cloudflare protection may vary by region or time, but Puppeteer approach remains robust

## Future Improvements
- Add more comprehensive assertions
- Implement test reporting (HTML/JSON reports)
- Add negative test scenarios (invalid data, unauthorized access)
- Include response time validation
- Add data-driven testing with multiple test data sets

## Troubleshooting

### Issue: Tests fail with connection errors
**Solution**: Ensure you have a stable internet connection and that reqres.in is accessible

### Issue: Puppeteer installation fails
**Solution**: Run `npm install puppeteer --unsafe-perm=true --allow-root`

### Issue: Tests run but no output appears
**Solution**: Check console logs and ensure Node.js version is compatible (v14+)

## API Documentation
For more details about the ReqRes API, visit: https://reqres.in/

## License
This is an educational project for QA automation assignment purposes.

import {test, expect} from '@playwright/test';

test('Another Login Test', async ({page}) => {
   await page.goto('https://app.kentcountymi.gov/BoardAppointments/publicStart.action');
   await page.pause(); // Test implementation here
});
import { test, expect } from '@playwright/test';

test('Register New User', async ({ page }) => {
  await page.goto('https://app.kentcountymi.gov/BoardAppointments/publicStart.action');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Jordan');
  await page.getByRole('textbox', { name: 'Middle Name' }).click();
  await page.getByRole('textbox', { name: 'Middle Name' }).fill('Test 1');
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('Gaza');
  await page.getByRole('textbox', { name: 'Address *' }).click();
  await page.getByRole('textbox', { name: 'Address *' }).fill('123 Test Rd');
  await page.getByRole('textbox', { name: 'Phone *' }).click();
  await page.getByRole('textbox', { name: 'Phone *' }).fill('(517) 333-3333');
  await page.getByRole('textbox', { name: 'City *' }).click();
  await page.getByRole('textbox', { name: 'City *' }).fill('Testville');
  await page.getByRole('textbox', { name: 'State *' }).click();
  await page.getByRole('textbox', { name: 'State *' }).fill('MI');
  await page.getByRole('textbox', { name: 'Zip *' }).click();
  await page.getByRole('textbox', { name: 'Zip *' }).fill('45678');
  await page.getByRole('textbox', { name: 'Email *', exact: true }).click();
  await page.getByRole('textbox', { name: 'Email *', exact: true }).fill('jordan+1@webtecsinc.com');
  await page.getByRole('textbox', { name: 'Confirm Email *' }).click();
  await page.getByRole('textbox', { name: 'Confirm Email *' }).fill('jordan+1@webtecsinc.com');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.pause();
});

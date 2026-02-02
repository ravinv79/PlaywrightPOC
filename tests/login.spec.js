import { test, expect } from '@playwright/test';

test('Login with valid credentials and verify URL', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  
  // Verify page loaded
  await expect(page).toHaveTitle('Learn Automation Courses');
  
  // Fill in email
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('ramesh@gmail.com');
  
  // Fill in password
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('abc123');
  
  // Click Sign In button
  await page.getByRole('button', { name: 'Sign in' }).click();
  
  // Wait for response
  await page.waitForTimeout(2000);
  
  // Verify the URL using assertions
  expect(page.url()).toBe('https://freelance-learn-automation.vercel.app/login');
  
  // Close the browser
  await page.close();
});

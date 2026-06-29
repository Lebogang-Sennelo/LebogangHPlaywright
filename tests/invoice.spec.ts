import { test, expect } from '@playwright/test';
import { loginAsAdmin } from './helpers/login';
import { navigateToAdminInvoices, createInvoice } from './helpers/invoice';

test.use({ viewport: { width: 390, height: 844 } });

test('create an invoice with four API Testing courses totalling R2800', async ({ page }) => {
  console.log('Starting invoice creation test...\n');

  // Step 1: Login
  console.log('Step 1: Logging in as admin...');
  await loginAsAdmin(page);
  await page.waitForTimeout(1000);
  console.log('Login successful\n');

  // Step 2: Navigate to Admin → Invoices
  console.log('Step 2: Navigating to Admin Panel → Invoices...');
  await navigateToAdminInvoices(page);
  await page.waitForTimeout(1500);
  console.log('Navigated to Invoices page\n');

  // Step 3: Create Invoice
  console.log('Step 3: Creating invoice...');
  await createInvoice(page, {
    clientName: 'Lebogang H PTY LTD',
    address: '123 Main Road, Johannesburg',
    dueDate: '2026-06-30',
    numCourses: 4,
    courseName: 'API Testing with Postman – Fundamentals',
    notes: 'Invoice created via Playwright automation.',
  });
  await page.waitForTimeout(2000);
  console.log('Invoice creation form submitted\n');

  // Verify invoice was created successfully
  console.log('Step 4: Verifying invoice was created...');
  await expect(page.getByText('Lebogang H PTY LTD')).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(1500);
  console.log('Invoice client name visible\n');

  const bodyText = await page.locator('body').innerText();
  const normalizedText = bodyText.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
  expect(normalizedText).toMatch(/R\s*2\s*800,00/);
  console.log('Invoice total R 2 800,00 confirmed\n');

  console.log('Invoice creation test completed successfully!');
});


import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

export async function navigateToAdminInvoices(page: Page) {
  await page.locator('.nav-burger').click();
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes('Admin Panel'));
    (button as HTMLButtonElement | undefined)?.click();
  });
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes('Invoices') && !candidate.textContent?.includes('GitHub'));
    (button as HTMLButtonElement | undefined)?.click();
  });
  await expect(page.getByRole('heading', { name: /invoices/i })).toBeVisible({ timeout: 10000 });
}

export async function openNewInvoiceModal(page: Page) {
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes('New Invoice'));
    (button as HTMLButtonElement | undefined)?.click();
  });
  await expect(page.getByRole('heading', { name: /create new invoice/i })).toBeVisible({ timeout: 10000 });
}

export async function createInvoice(page: Page, options: { clientName: string; address: string; dueDate: string; numCourses: number; courseName: string; notes: string }) {
  await openNewInvoiceModal(page);
  await page.waitForTimeout(1000);

  console.log(`  - Entering client name: ${options.clientName}`);
  await page.getByPlaceholder('Type client name or email...').fill(options.clientName);
  await page.waitForTimeout(800);

  console.log(`  - Entering address: ${options.address}`);
  await page.getByPlaceholder('Enter client address...').fill(options.address);
  await page.waitForTimeout(800);

  for (let i = 0; i < options.numCourses; i += 1) {
    console.log(`  - Adding course ${i + 1} of ${options.numCourses}: ${options.courseName}`);
    await page.evaluate(() => {
      const button = Array.from(document.querySelectorAll('button')).find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes('Add Course'));
      (button as HTMLButtonElement | undefined)?.click();
    });
    await page.waitForTimeout(600);
    const courseSelect = page.locator('select').filter({ hasText: /Testing Course|API Testing/i }).last();
    await expect(courseSelect).toBeVisible();
    await courseSelect.selectOption({ label: options.courseName });
    await page.waitForTimeout(600);
  }

  console.log(`  - Setting due date: ${options.dueDate}`);
  await page.getByText('Due Date').locator('..').locator('input').fill(options.dueDate);
  await page.waitForTimeout(600);

  console.log(`  - Setting payment status: Paid`);
  await page.locator('select').filter({ hasText: /Pending|Paid/ }).selectOption({ label: '✅ Paid' });
  await page.waitForTimeout(600);

  console.log(`  - Adding notes`);
  await page.getByPlaceholder('Additional notes...').fill(options.notes);
  await page.waitForTimeout(1000);

  console.log(`  - Clicking Create Invoice button...`);
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('button')).find((candidate) => candidate.textContent?.replace(/\s+/g, ' ').includes('Create Invoice'));
    (button as HTMLButtonElement | undefined)?.click();
  });
  await page.waitForTimeout(2000);
}

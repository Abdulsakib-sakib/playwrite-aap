// Main Test File

import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/login.js';
import { AdminPage } from '../Pages/admin.page.js';

test('Create Admin Test', async ({ page }) => {

  const login = new LoginPage(page);
  const admin = new AdminPage(page);

  await login.login('user@example.com', 'admin');

  await expect(page).toHaveURL(/dashboard/);

  await admin.selectDelhiFromDropdown();
  await admin.openAdminSummary();
  await admin.clickCreateAdmin();
  await admin.fillLocationDetails();
  await admin.fillAdminDetails();

  await page.pause(); // debug
});
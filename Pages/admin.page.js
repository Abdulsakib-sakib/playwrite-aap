// Admin Page Object → handles all admin-related actions

import { generateUserData } from '../utils/testData.js';

export class AdminPage {
  constructor(page) {
    this.page = page;
  }

  // ================= DASHBOARD FILTER =================
  async selectDelhiFromDropdown() {

    await this.page.getByText('Admin Dashboard').waitFor();

    const dropdown = this.page.locator('input[role="combobox"]').first();
    await dropdown.click();

    const panel = this.page.locator('.ng-dropdown-panel');
    await panel.waitFor({ state: 'visible' });

    await panel.getByText('Delhi').click();

    await this.page.getByRole('button', { name: 'Apply' }).click();
  }

  // ================= OPEN ADMIN LIST =================
  async openAdminSummary() {
    await this.page.locator('div[routerlink="/admin/list"]').click();
  }

  // ================= CLICK CREATE ADMIN =================
  async clickCreateAdmin() {
    await this.page.getByRole('button', { name: '+ Create Admin' }).click();
  }

  // ================= UNIVERSAL DROPDOWN =================
  async selectDropdown(label, option) {

    const dropdown = this.page
      .getByText(label)
      .locator('..')
      .locator('[role="combobox"]');

    // wait before interaction
    await dropdown.waitFor({ state: 'visible' });

    await dropdown.click();

    const panel = this.page.locator('.ng-dropdown-panel');
    await panel.waitFor({ state: 'visible' });

    // wait for dynamic options
    await panel.locator('.ng-option').first().waitFor();

    await panel.getByText(option).click();

    // close dropdown
    await this.page.keyboard.press('Escape');
  }

  // ================= LOCATION DETAILS =================
  async fillLocationDetails() {

    // STATE
    await this.selectDropdown('State', 'Delhi');

    // ✅ wait for dependent dropdown after state selection
    const lokSabhaDropdown = this.page
      .getByText('Lok Sabha')
      .locator('..')
      .locator('[role="combobox"]');

    await lokSabhaDropdown.waitFor({ state: 'visible' });

    // ================= ZONE =================
    // open-close only (no data scenario)

    const zone = this.page
      .getByText('Zone')
      .locator('..')
      .locator('[role="combobox"]');

    await zone.waitFor({ state: 'visible' });

    await zone.click();
    await this.page.keyboard.press('Escape');

    // ================= DEPENDENT DROPDOWNS =================

    await this.selectDropdown('Lok Sabha', 'Chandni Chowk');

    // wait for district to load
    await this.page
      .getByText('District')
      .locator('..')
      .locator('[role="combobox"]')
      .waitFor({ state: 'visible' });

    await this.selectDropdown('District', 'Adarsh Nagar');

    // wait for assembly to load
    await this.page
      .getByText('Assembly')
      .locator('..')
      .locator('[role="combobox"]')
      .waitFor({ state: 'visible' });

    await this.selectDropdown('Assembly', 'Adarsh Nagar');
  }

  // ================= ADMIN FORM =================
  async fillAdminDetails() {

    const user = generateUserData();

    // ================= BASIC DETAILS =================

    await this.page
      .locator('input[formcontrolname="full_name"]')
      .fill(user.name);

    await this.page
      .locator('input[formcontrolname="email"]')
      .fill(user.email);

    // ================= ROLE =================

    await this.selectDropdown('Role', 'State Admin');

    // ensure dropdown fully closed
    await this.page.keyboard.press('Escape');

    // ================= MODULES =================

    const moduleDropdown = this.page
      .getByText('Modules')
      .locator('..')
      .locator('[role="combobox"]');

    await moduleDropdown.scrollIntoViewIfNeeded();

    await moduleDropdown.waitFor({ state: 'visible' });

    await moduleDropdown.click();

    const panel = this.page.locator('.ng-dropdown-panel');

    await panel.waitFor({ state: 'visible' });

    await panel.locator('.ng-option').first().waitFor();

    await panel.getByText('Dashboard').click();
    await panel.getByText('Admin Management').click();
    await panel.getByText('User Management').click();

    await this.page.keyboard.press('Escape');

    // ================= OTHER FIELDS =================

    await this.page
      .getByPlaceholder('Enter Mobile Number')
      .fill(user.phone);

    await this.page
      .getByPlaceholder('Enter Password')
      .fill(user.password);

    await this.page
      .getByPlaceholder('Enter Confirm Password')
      .fill(user.password);
  }
}
// Login Page Object → handles only login functionality

export class LoginPage {
  constructor(page) {
    this.page = page; // Playwright page instance
  }

  // ================= LOGIN FUNCTION =================
  async login(email, password) {

    // Set browser size (like maximize)
    //await this.page.setViewportSize({ width: 1920, height: 1080 });

    // Open login page URL
    await this.page.goto('https://admin.globaltechanalytics.in/login');

    // Fill email field
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);

    // Fill password field
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);

    // Click login and wait until dashboard loads
       await Promise.all([
      this.page.waitForURL(/dashboard/),
      this.page.getByRole('button', { name: 'Login' }).click()
    ]);
  }
}
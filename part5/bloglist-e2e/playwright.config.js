const { defineConfig, devices } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5174',
    trace: 'on-first-retry'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  webServer: [
    {
      command: 'npm run start:test',
      cwd: '../../part4/bloglist',
      url: 'http://localhost:3003',
      reuseExistingServer: !process.env.CI
    },
    {
      command: 'npm run dev -- --port 5174',
      cwd: '../bloglist-frontend',
      url: 'http://localhost:5174',
      reuseExistingServer: !process.env.CI
    }
  ]
})

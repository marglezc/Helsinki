const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.locator('input[name="Username"]')).toBeVisible()
    await expect(page.locator('input[name="Password"]')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.locator('input[name="Username"]').fill('mluukkai')
      await page.locator('input[name="Password"]').fill('salainen')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.locator('input[name="Username"]').fill('mluukkai')
      await page.locator('input[name="Password"]').fill('wrong')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Playwright E2E testing',
        'Edsger W. Dijkstra',
        'https://playwright.dev'
      )

      await expect(
        page.locator('.blog', { hasText: 'Playwright E2E testing Edsger W. Dijkstra' })
      ).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(
        page,
        'Blog to be liked',
        'Robert C. Martin',
        'https://example.com/like'
      )

      const blogElement = page.locator('.blog', { hasText: 'Blog to be liked Robert C. Martin' })
      await blogElement.getByRole('button', { name: 'view' }).click()
      await expect(blogElement.getByText('likes 0')).toBeVisible()

      await blogElement.getByRole('button', { name: 'like' }).click()
      await expect(blogElement.getByText('likes 1')).toBeVisible()
    })

    test('the user who added the blog can delete it', async ({ page }) => {
      await createBlog(
        page,
        'Blog to be deleted',
        'Robert C. Martin',
        'https://example.com/delete'
      )

      const blogElement = page.locator('.blog', { hasText: 'Blog to be deleted Robert C. Martin' })
      await blogElement.getByRole('button', { name: 'view' }).click()

      page.on('dialog', async dialog => {
        await dialog.accept()
      })

      await blogElement.getByRole('button', { name: 'remove' }).click()
      await expect(blogElement).not.toBeVisible()
    })

    test('only the creator can see the delete button of a blog', async ({ page, request }) => {
      await createBlog(
        page,
        'Creator only blog',
        'Matti Luukkainen',
        'https://example.com/creator'
      )

      await page.getByRole('button', { name: 'logout' }).click()

      await request.post('http://localhost:3003/api/users', {
        data: {
          name: 'Another User',
          username: 'another',
          password: 'password123'
        }
      })

      await loginWith(page, 'another', 'password123')
      await expect(page.getByText('Another User logged in')).toBeVisible()

      const blogElement = page.locator('.blog', { hasText: 'Creator only blog Matti Luukkainen' })
      await blogElement.getByRole('button', { name: 'view' }).click()
      await expect(blogElement.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })
  })
})

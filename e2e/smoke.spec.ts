import { expect, test } from '@playwright/test'

/*
  Checks that should hold for any site built from this boilerplate, so they
  don't depend on the homepage's content. Add a spec per user journey for the
  project's own features, e.g. contact.spec.ts.
*/

test('the homepage loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
    })

    const response = await page.goto('/', { waitUntil: 'networkidle' })

    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(/\S/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    expect(errors).toEqual([])
})

test('an unknown page returns a 404 with a way back to the homepage', async ({
    page,
}) => {
    const response = await page.goto('/this-page-does-not-exist')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await page.getByRole('main').getByRole('link').first().click()
    await expect(page).toHaveURL('/')
})

test('security headers are sent', async ({ request }) => {
    const headers = (await request.get('/')).headers()
    expect(headers).toMatchObject({
        'strict-transport-security': expect.stringContaining('max-age='),
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'SAMEORIGIN',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': expect.stringContaining('camera='),
    })
    expect(headers).not.toHaveProperty('x-powered-by')
})

test('robots.txt points to a sitemap that lists the homepage', async ({
    request,
    baseURL,
}) => {
    const robots = await (await request.get('/robots.txt')).text()
    const sitemapURL = robots.match(/^Sitemap: (.+)$/m)?.[1]
    expect(sitemapURL).toBe(`${baseURL}/sitemap.xml`)

    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.ok()).toBe(true)
    expect(await sitemap.text()).toContain(`<loc>${baseURL}`)
})

test('every icon in the manifest loads', async ({ page, request }) => {
    await page.goto('/')
    const manifestURL = await page
        .locator('link[rel="manifest"]')
        .getAttribute('href')
    const manifest = await (await request.get(manifestURL!)).json()

    expect(manifest.name).toBeTruthy()
    expect(manifest.icons.length).toBeGreaterThan(0)
    for (const { src, type } of manifest.icons) {
        const icon = await request.get(src)
        expect(icon.status(), src).toBe(200)
        expect(icon.headers()['content-type'], src).toBe(type)
    }
})

test('the Open Graph image loads', async ({ page, request }) => {
    await page.goto('/')
    const imageURL = await page
        .locator('meta[property="og:image"]')
        .getAttribute('content')
    const image = await request.get(imageURL!)
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toMatch(/^image\//)
})

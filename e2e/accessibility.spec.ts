import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/*
  Automated checks find common problems such as poor contrast and missing
  labels, but not everything: still test with a keyboard and a screen reader.
  Add the project's main pages to this list.
*/
const pages = [
    { name: 'homepage', path: '/' },
    { name: '404 page', path: '/this-page-does-not-exist' },
]

for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`${colorScheme} mode`, () => {
        test.use({ colorScheme })

        for (const { name, path } of pages) {
            test(`the ${name} has no accessibility violations`, async ({
                page,
            }) => {
                await page.goto(path)
                // Text that is still fading in would fail the contrast check
                await page.evaluate(() =>
                    Promise.all(
                        document
                            .getAnimations()
                            .filter(
                                ({ effect }) =>
                                    effect?.getComputedTiming().endTime !==
                                    Infinity
                            )
                            .map(({ finished }) => finished)
                    )
                )

                const { violations } = await new AxeBuilder({ page })
                    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                    .analyze()

                expect(violations).toEqual([])
            })
        }
    })
}

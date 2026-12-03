import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/example-stateful-card?mode=test&canvas-tool=select&rightpanel=events',
  setup: async (page: Page) => {
    // Wait for the Live state panel to finish rendering
    await page.waitForTimeout(500)
    const like = () =>
      page
        .locator('iframe[title="Editor canvas"]')
        .contentFrame()
        .getByRole('button', { name: 'Like' })
        .click()
    const shuffle = () =>
      page
        .locator('iframe[title="Editor canvas"]')
        .contentFrame()
        .getByRole('button', { name: 'Shuffle' })
        .click()
    await like()
    await like()
    await like()
    await shuffle()
    await shuffle()
    await page.waitForTimeout(200)
  },
  annotations: [
    // Example highlight around the Live state panel on the right.
    // Refine coordinates in Annotation Studio (`bun run screenshots:annotate live-state`).
    {
      type: 'box',
      x: 689,
      y: 19,
      width: 111,
      height: 431,
      rx: 4,
      strokeWidth: 2,
    },
  ],
})

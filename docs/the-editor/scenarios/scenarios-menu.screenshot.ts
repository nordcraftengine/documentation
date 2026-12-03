import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/example-scenarios?mode=design&canvas-tool=select&canvas-width=800&canvas-height=800',
  setup: async (page: Page) => {
    await page.waitForTimeout(500)
    await page.locator('#scenario-selector').click()
    await page.waitForTimeout(200)
  },
  annotations: [
    {
      type: 'box',
      x: 227,
      y: 23,
      width: 89,
      height: 84,
      rx: 4
    }
  ],
})

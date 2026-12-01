import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/screenshot-page?mode=design&rightpanel=style&canvas-tool=select&leftpanel=config',
  setup: async (page: Page) => {
    await page.getByText('Default canvas styles').click()
    await page.waitForTimeout(200)
  },
  annotations: [
    {
      type: 'box',
      x: 19,
      y: 155,
      width: 116,
      height: 171,
      rx: 4,
      strokeWidth: 2
    }
  ],
})

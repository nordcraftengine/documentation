import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/composed-card?mode=test&canvas-tool=select&rightpanel=style&canvas-height=740',
  setup: async (page: Page) => {
    // Wait for the Live state panel to finish rendering
    await page.waitForTimeout(500)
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

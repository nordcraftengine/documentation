import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/screenshot-page?mode=design&canvas-tool=select&canvas-width=800&canvas-height=800',
  setup: async (page: Page) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.waitForTimeout(500)

    // Deselect any element and copy the open page with its dependencies
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
    await page.keyboard.press('ControlOrMeta+c')
    await page.waitForTimeout(400)

    // Modify the copied payload so one dependency is missing and another has a name conflict
    const copiedText = await page.evaluate(() => navigator.clipboard.readText())
    const parsed = JSON.parse(copiedText)

    const firstDepName = parsed.dependencies[0]?.data?.name
    let modifiedText = JSON.stringify(parsed)
    if (firstDepName) {
      modifiedText = modifiedText
        .replaceAll(`"components/${firstDepName}"`, '"components/price-badge"')
        .replaceAll(`"name":"${firstDepName}"`, '"name":"price-badge"')
        .replaceAll(`"component":"${firstDepName}"`, '"component":"price-badge"')
    }

    const modified = JSON.parse(modifiedText)
    if (modified.dependencies[1]?.data?.nodes?.root) {
      modified.dependencies[1].data.nodes.root.style = {
        ...(modified.dependencies[1].data.nodes.root.style || {}),
        opacity: '0.9',
      }
    }

    await page.evaluate(async (text) => {
      await navigator.clipboard.writeText(text)
    }, JSON.stringify(modified))

    // Paste to open the Paste dependencies dialog
    await page.keyboard.press('ControlOrMeta+v')
    await page.locator('[role="dialog"]').waitFor({ state: 'visible' })
    await page.waitForTimeout(300)
  },
})

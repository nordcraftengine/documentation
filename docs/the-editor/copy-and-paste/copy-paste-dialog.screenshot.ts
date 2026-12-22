import { defineScreenshot } from '@/scripts/capture-screenshots'
import type { Page } from 'playwright'

const MISSING_COMPONENT_NAME = 'price-badge'

export default defineScreenshot({
  path: '/projects/docs_examples/branches/screenshots/components/screenshot-page?mode=design&canvas-tool=select&canvas-width=800&canvas-height=800',
  setup: async (page: Page) => {
    await page.setViewportSize({ width: 1280, height: 720 })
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

    if (!Array.isArray(parsed.dependencies) || parsed.dependencies.length < 2) {
      throw new Error(
        `Expected at least 2 dependencies on screenshot-page, found ${parsed.dependencies?.length ?? 0}`,
      )
    }

    const firstDepName: string | undefined = parsed.dependencies[0]?.data?.name
    const secondDepName: string | undefined = parsed.dependencies[1]?.data?.name
    if (!firstDepName || !secondDepName) {
      throw new Error(
        'Expected first two dependencies on screenshot-page to have component names',
      )
    }

    const hasMissingName = parsed.dependencies.some(
      (dep: { data?: { name?: string } }) =>
        dep?.data?.name === MISSING_COMPONENT_NAME,
    )
    if (hasMissingName) {
      throw new Error(
        `Component "${MISSING_COMPONENT_NAME}" already exists in dependencies; choose a different name`,
      )
    }

    const modifiedText = JSON.stringify(parsed)
      .replaceAll(
        `"components/${firstDepName}"`,
        `"components/${MISSING_COMPONENT_NAME}"`,
      )
      .replaceAll(`"name":"${firstDepName}"`, `"name":"${MISSING_COMPONENT_NAME}"`)
      .replaceAll(
        `"component":"${firstDepName}"`,
        `"component":"${MISSING_COMPONENT_NAME}"`,
      )

    const modified = JSON.parse(modifiedText)
    if (!modified.dependencies[1]?.data?.nodes?.root) {
      throw new Error(
        `Expected dependency "${secondDepName}" to have a root node`,
      )
    }

    modified.dependencies[1].data.nodes.root.style = {
      ...(modified.dependencies[1].data.nodes.root.style || {}),
      opacity: '0.9',
    }

    await page.evaluate(async (text) => {
      await navigator.clipboard.writeText(text)
    }, JSON.stringify(modified))

    // Paste to open the Paste dependencies dialog and verify expected rows
    await page.keyboard.press('ControlOrMeta+v')
    const dialog = page
      .getByRole('dialog')
      .filter({ has: page.getByRole('heading', { name: 'Paste', exact: true }) })
    await dialog.waitFor({ state: 'visible' })
    await dialog.getByText(MISSING_COMPONENT_NAME).waitFor({ state: 'visible' })
    await dialog
      .getByText(`added as Copy of ${secondDepName}`)
      .waitFor({ state: 'visible' })
    await page.waitForTimeout(300)
  },
})

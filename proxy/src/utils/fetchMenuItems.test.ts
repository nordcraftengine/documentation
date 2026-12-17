import { describe, expect, test } from 'bun:test'
import * as fs from 'fs'
import path from 'path'
import type { MenuItemsStructure } from '../types'
import { getMenuItemsFromRepoItems } from './fetchMenuItems'

describe('docs/index.json menu structure', () => {
  test('every doc entry path matches its generated menu id', () => {
    const indexPath = path.resolve(import.meta.dir, '../../../docs/index.json')
    const structure = JSON.parse(
      fs.readFileSync(indexPath, 'utf-8'),
    ) as MenuItemsStructure

    const menuItems = getMenuItemsFromRepoItems({
      items: structure,
      parentPath: 'docs',
      owner: 'nordcraftengine',
      repository: 'documentation',
      branch: 'main',
    })

    for (let i = 0; i < structure.length; i++) {
      const entry = structure[i]
      const menuItem = menuItems[i]
      expect(menuItem.id).toBe(entry.path)

      if (entry.children && menuItem.type === 'folder') {
        for (let j = 0; j < entry.children.length; j++) {
          expect(menuItem.children[j].id).toBe(entry.children[j].path)
        }
      }
    }
  })
})

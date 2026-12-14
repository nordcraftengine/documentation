import { describe, expect, test } from 'bun:test'
import { parseRawContent } from './fetchPageData'

describe('parseRawContent', () => {
  test('parses markdown and custom extensions into expected token tree', () => {
    const markdown = `---
title: Sample page
description: Testing marked token output
---

# Welcome to Nordcraft

Press [kbd]Cmd[kbd] + [kbd]K[kbd] to open the [command palette](/the-editor/command-palette) with **bold**, *italic*, and \`inlineCode\`.

- First item
- Second item

> Quoted note

\`\`\`ts
const answer = 42
\`\`\`

| Key | Value |
| --- | --- |
| Foo | Bar |

## Custom extensions

::: tip
Use **callouts** to highlight helpful info.
:::

![Hero image|16/9](hero.webp 'Hero title'){https://editor.nordcraft.com/example}

@@@ image-static
![Static image|4/3](static.webp 'Static title')
@@@

@@@ example
componentUrl: https://example.nordcraft.com/demo
editorUrl: https://editor.nordcraft.com/demo
height: 300px

Interactive example description.
@@@

@@@ youtube
videoId: abc123_XYZ
title: Demo video
start: 10
@@@

@@@ project-example
title: Starter project
description: A starter template
linkUrl: https://nordcraft.com/starter
imageUrl: starter.webp
imageAltText: Starter preview
@@@
`

    const result = parseRawContent({
      path: 'guides/sample/index.md',
      title: 'nordcraft sample',
      text: markdown,
    })

    expect(result).toMatchSnapshot()
  })

  test('strips space tokens after heading, table, hr, and def while keeping space between paragraphs', () => {
    const markdown = `---
title: Spacing
---

# Section

First paragraph.

Second paragraph.

| A | B |
| --- | --- |
| 1 | 2 |

---

[ref]: https://nordcraft.com

Final paragraph.
`

    const result = parseRawContent({
      path: 'guides/spacing/index.md',
      title: 'Spacing',
      text: markdown,
    })

    const section = result.content[0]
    expect(section.type).toBe('section')
    expect(section.tokens.map((t: { type: string }) => t.type)).toEqual([
      'paragraph',
      'space',
      'paragraph',
      'space',
      'table',
      'hr',
      'def',
      'paragraph',
    ])
  })
})

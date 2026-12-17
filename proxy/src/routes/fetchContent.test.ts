import { afterEach, describe, expect, spyOn, test } from 'bun:test'
import type { Context } from 'hono'
import type { Env } from '../types'
import * as jsonLoader from '../utils/jsonLoader'
import * as markdownLoader from '../utils/markdownLoader'
import { fetchContent } from './fetchContent'

describe('fetchContent', () => {
  let fetchSpy: ReturnType<typeof spyOn> | undefined
  let jsonLoaderSpy: ReturnType<typeof spyOn> | undefined
  let markdownLoaderSpy: ReturnType<typeof spyOn> | undefined

  afterEach(() => {
    fetchSpy?.mockRestore()
    jsonLoaderSpy?.mockRestore()
    markdownLoaderSpy?.mockRestore()
  })

  test('should return page content with CDN-Cache-Control header when fetched locally', async () => {
    jsonLoaderSpy = spyOn(jsonLoader, 'loadJsonFile').mockResolvedValue([
      {
        id: 'test-item',
        name: 'Test Item',
        path: '01-test/index.md',
        localPath: './docs/01-test/index.md',
        contributorsPath: './contributors/01-test/index.json',
        type: 'file',
      },
    ])
    markdownLoaderSpy = spyOn(markdownLoader, 'loadMarkdownFile')
      .mockResolvedValue(`---
title: Local Test
description: Local Description
---

# Local Content`)

    const response = await fetchContent({
      params: {
        owner: 'nordcraftengine',
        repository: 'documentation',
        branch: 'main',
        path: 'test-item',
      },
      ctx: {} as Context<{ Bindings: Env }>,
    })

    expect(response.status).toBe(200)
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=300')
    expect(response.headers.get('CDN-Cache-Control')).toBe(
      'public, max-age=86400',
    )
    expect(response.headers.get('X-Lookup-Method')).toBe('local')
  })

  test('should return page content with Cache-Control header when fetched from remote', async () => {
    const mockRepoItems = [
      {
        path: 'test',
        label: 'Test Item',
      },
    ]

    const mockMarkdown = `---
title: Remote Test
description: Remote Description
---

# Remote Content
This is remote content.`

    const mockFetch = Object.assign(
      async (input: RequestInfo | URL) => {
        const url = typeof input === 'string' ? input : input.toString()
        if (url.endsWith('docs/index.json')) {
          return new Response(JSON.stringify(mockRepoItems), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        }
        return new Response(mockMarkdown, {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        })
      },
      { preconnect: () => {} },
    )

    fetchSpy = spyOn(globalThis, 'fetch').mockImplementation(mockFetch)

    const response = await fetchContent({
      params: {
        owner: 'other',
        repository: 'repo',
        branch: 'feat',
        path: 'test-item',
      },
      ctx: {} as Context<{ Bindings: Env }>,
    })

    expect(response.status).toBe(200)
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=600')
    expect(response.headers.get('CDN-Cache-Control')).toBeNull()
    const body = (await response.json()) as {
      seo: { title?: string }
      meta: { title?: string }
    }
    expect(body.seo.title).toBe('Remote Test')
    expect(body.meta.title).toBe('Test Item')
  })

  test('should return 404 without logging when page is not found in menu', async () => {
    const consoleSpy = spyOn(console, 'log').mockImplementation(() => {})
    jsonLoaderSpy = spyOn(jsonLoader, 'loadJsonFile').mockResolvedValue([
      {
        id: 'test-item',
        name: 'Test Item',
        path: '01-test/index.md',
        localPath: './docs/01-test/index.md',
        contributorsPath: './contributors/01-test/index.json',
        type: 'file',
      },
    ])

    const response = await fetchContent({
      params: {
        owner: 'nordcraftengine',
        repository: 'documentation',
        branch: 'main',
        path: 'non-existent-page',
      },
      ctx: {} as Context<{ Bindings: Env }>,
    })

    expect(response.status).toBe(404)
    expect(consoleSpy).not.toHaveBeenCalled()
    consoleSpy.mockRestore()
  })

  test('should return 500 when remote fetch fails', async () => {
    const consoleSpy = spyOn(console, 'log').mockImplementation(() => {})

    fetchSpy = spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('Not Found', { status: 404 }),
    )

    const response = await fetchContent({
      params: {
        owner: 'other',
        repository: 'repo',
        branch: 'feat',
        path: 'test',
      },
      ctx: {} as Context<{ Bindings: Env }>,
    })

    expect(response.status).toBe(500)
    consoleSpy.mockRestore()
  })
})

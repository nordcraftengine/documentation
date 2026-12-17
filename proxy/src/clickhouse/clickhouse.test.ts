import * as clickhouseClient from '@clickhouse/client-web'
import { afterEach, describe, expect, spyOn, test } from 'bun:test'
import { Hono } from 'hono'
import type { Env } from '../types'
import { handleFeedback } from './clickhouse'

const createApp = () => {
  const app = new Hono<{ Bindings: Env }>()
  app.post('/feedback', handleFeedback)
  return app
}

const createExecutionCtx = () => {
  const pending: Array<Promise<unknown>> = []
  const executionCtx = {
    waitUntil: (promise: Promise<unknown>) => {
      pending.push(promise)
    },
    passThroughOnException: () => {},
  } as unknown as ExecutionContext
  return { executionCtx, pending }
}

const testEnv = {
  CLICKHOUSE_HOST: 'https://clickhouse.example.com',
  CLICKHOUSE_USER: 'user',
  CLICKHOUSE_PASSWORD: 'password',
} as Env

describe('handleFeedback', () => {
  let createClientSpy: ReturnType<typeof spyOn> | undefined
  let consoleErrorSpy: ReturnType<typeof spyOn> | undefined

  afterEach(() => {
    createClientSpy?.mockRestore()
    consoleErrorSpy?.mockRestore()
  })

  test('returns 200 and inserts feedback with a 20s request timeout', async () => {
    const insertCalls: unknown[] = []
    createClientSpy = spyOn(clickhouseClient, 'createClient').mockReturnValue({
      insert: async (params: unknown) => {
        insertCalls.push(params)
        return { executed: true, query_id: '1', response_headers: {} }
      },
    } as unknown as ReturnType<typeof clickhouseClient.createClient>)

    const app = createApp()
    const { executionCtx, pending } = createExecutionCtx()

    const response = await app.fetch(
      new Request('http://localhost/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.1',
        },
        body: JSON.stringify({
          path: '/about',
          rating: 3,
          message: 'Helpful page',
        }),
      }),
      testEnv,
      executionCtx,
    )

    expect(response.status).toBe(200)
    expect(pending.length).toBe(1)
    await Promise.all(pending)

    expect(createClientSpy).toHaveBeenCalledWith({
      url: 'https://clickhouse.example.com',
      username: 'user',
      password: 'password',
      request_timeout: 20_000,
    })
    expect(insertCalls.length).toBe(1)
  })

  test('catches and logs ClickHouse errors inside waitUntil without rejecting', async () => {
    consoleErrorSpy = spyOn(console, 'error').mockImplementation(() => {})
    createClientSpy = spyOn(clickhouseClient, 'createClient').mockReturnValue({
      insert: async () => {
        throw new Error('Request timed out')
      },
    } as unknown as ReturnType<typeof clickhouseClient.createClient>)

    const app = createApp()
    const { executionCtx, pending } = createExecutionCtx()

    const response = await app.fetch(
      new Request('http://localhost/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: '/about',
          rating: 2,
          message: 'Timeout test',
        }),
      }),
      testEnv,
      executionCtx,
    )

    expect(response.status).toBe(200)
    expect(pending.length).toBe(1)
    await Promise.all(pending)
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error saving feedback to ClickHouse:',
      expect.any(Error),
    )
  })

  test('returns 400 for invalid feedback input', async () => {
    const app = createApp()
    const { executionCtx } = createExecutionCtx()

    const response = await app.fetch(
      new Request('http://localhost/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: '/about',
          rating: 5,
          message: 'Out of range',
        }),
      }),
      testEnv,
      executionCtx,
    )

    expect(response.status).toBe(400)
  })
})

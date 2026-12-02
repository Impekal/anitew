import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { createWebCoach } from '../../src/platform/web/coach.ts'
import {
  DEFAULT_MODELS, checkKey, chatModel, isModelGone, isModelLimit, isOverloaded, listModels, modelFor,
  orderModels, rememberModels, replacementOrder, tooSmall, verdictFor, versionOf,
} from '../../src/platform/web/coachModels.ts'
import { cleanCoachKeys } from '../../src/platform/web/coachKeys.ts'

/** Nach AKIYES (aiModels.ts, aiKeyCheck.ts): fragen statt raten, ordnen, automatisch ausweichen. */

const memory = new Map<string, string>()
beforeEach(() => {
  memory.clear()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => void memory.set(key, value),
    removeItem: (key: string) => void memory.delete(key),
  })
})
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

const answer = (text: string) => new Response(JSON.stringify({ choices: [{ message: { content: text } }] }))
const question = { system: 'system', question: 'question' }

it('reads versions the way the providers write them', () => {
  expect(versionOf('gemini-3.6-flash')).toBe(3.6)
  expect(versionOf('claude-haiku-4-5')).toBe(4.5)
  expect(versionOf('gpt-4o-2024-08-06')).toBe(4)
  expect(versionOf('gpt-5-mini')).toBe(5)
})

it('keeps only chat models and puts the newest everyday model first', () => {
  expect(chatModel('text-embedding-3-large')).toBe(false)
  expect(chatModel('whisper-1')).toBe(false)
  expect(chatModel('nvidia/nemotron-3.5-content-safety')).toBe(false)
  expect(chatModel('gemini-3.6-flash')).toBe(true)
  expect(orderModels(['gemini-2.5-pro', 'gemini-3.6-flash-preview', 'gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-embedding-001']))
    .toEqual(['gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-3.6-flash-preview'])
})

it('picks the explicit choice, then the remembered best, then the default — OpenRouter only free', () => {
  expect(modelFor('gemini', undefined)).toBe(DEFAULT_MODELS.gemini)
  rememberModels('gemini', ['gemini-4.0-flash', 'gemini-3.6-flash'])
  expect(modelFor('gemini', undefined)).toBe('gemini-4.0-flash')
  expect(modelFor('gemini', 'gemini-2.5-pro')).toBe('gemini-2.5-pro')
  expect(modelFor('openrouter', 'openai/gpt-5')).toBe('openrouter/free')
  expect(modelFor('openrouter', 'qwen/qwen3:free')).toBe('qwen/qwen3:free')
})

it('recognises retired models, overload and per-model limits — but not a bad key', () => {
  expect(isModelGone('models/gemini-2.5-flash is no longer available to new users')).toBe(true)
  expect(isModelGone('Invalid API key provided')).toBe(false)
  expect(isOverloaded(503, '')).toBe(true)
  expect(isOverloaded(500, 'The model is overloaded')).toBe(true)
  expect(isModelLimit('gemini', 429, 'RESOURCE_EXHAUSTED: quota exceeded for model')).toBe(true)
  expect(isModelLimit('groq', 429, 'rate limit')).toBe(false)
  expect(isModelLimit('openrouter', 429, 'free-models-per-day')).toBe(false)
  expect(isModelLimit('openrouter', 429, 'temporarily rate-limited upstream')).toBe(true)
})

it('orders replacements like AKIYES and never offers tiny models', () => {
  expect(tooSmall('liquid/lfm-3-1.7b:free')).toBe(true)
  expect(replacementOrder('gemini', ['gemma-3-27b', 'gemini-3.6-pro', 'gemini-3.6-flash-lite', 'gemini-3.6-flash'], 'x'))
    .toEqual(['gemini-3.6-flash', 'gemini-3.6-flash-lite', 'gemini-3.6-pro', 'gemma-3-27b'])
  expect(replacementOrder('openrouter', ['openrouter/free', 'a/b:free', 'paid/model', 'c/d-1b:free'], 'a/b:free'))
    .toEqual(['openrouter/free'])
})

it('lists only free OpenRouter models, router first', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: [
    { id: 'openai/gpt-5', pricing: { prompt: '0.1', completion: '0.2' } },
    { id: 'qwen/qwen3-235b:free', pricing: { prompt: '0', completion: '0' } },
    { id: 'openrouter/free' },
  ] }))))
  expect(await listModels('openrouter', 'k')).toEqual(['openrouter/free', 'qwen/qwen3-235b:free'])
})

it('lists NVIDIA through ANITEW without sending the key', async () => {
  const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: [{ id: 'nvidia/nemotron-3.5-70b' }] })))
  vi.stubGlobal('fetch', fetcher)
  expect(await listModels('nvidia', 'nvapi-secret')).toEqual(['nvidia/nemotron-3.5-70b'])
  expect(fetcher.mock.calls[0]![0]).toBe('/api/nvidia/models')
  expect(JSON.stringify(fetcher.mock.calls[0]![1].headers)).not.toContain('nvapi-secret')
})

it('turns key checks into ok, rejected and unchecked — 429 means recognised', async () => {
  expect(verdictFor(401)).toBe('rejected')
  expect(verdictFor(403)).toBe('rejected')
  expect(verdictFor(429)).toBe('ok')
  expect(verdictFor(503)).toBe('unchecked')
  expect(verdictFor(undefined)).toBe('unchecked')
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 401 })))
  expect((await checkKey('groq', 'bad')).verdict).toBe('rejected')
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
  expect((await checkKey('groq', 'x')).verdict).toBe('unchecked')
  // OpenRouter's model list is public: only /key proves the key.
  const fetcher = vi.fn().mockResolvedValueOnce(new Response('{}', { status: 401 }))
  vi.stubGlobal('fetch', fetcher)
  expect((await checkKey('openrouter', 'typo')).verdict).toBe('rejected')
  expect(fetcher.mock.calls[0]![0]).toBe('https://openrouter.ai/api/v1/key')
})

it('lets another model of the same key take over when one is overloaded, before the next key', async () => {
  rememberModels('groq', ['llama-4-70b', 'qwen-3-32b'])
  const fetcher = vi.fn()
    .mockResolvedValueOnce(new Response('overloaded', { status: 503 }))
    .mockResolvedValueOnce(answer('from the second model'))
  vi.stubGlobal('fetch', fetcher)
  const switches: unknown[] = []
  const coach = createWebCoach(async () => [{ provider: 'groq', key: 'a' }, { provider: 'groq', key: 'b' }])
  expect(await coach.ask({ ...question, onModelSwitch: change => switches.push(change) })).toBe('from the second model')
  const models = fetcher.mock.calls.map(([, options]) => JSON.parse(options.body).model)
  expect(models).toEqual(['llama-4-70b', 'qwen-3-32b'])
  expect(fetcher.mock.calls.map(([, options]) => options.headers.authorization)).toEqual(['Bearer a', 'Bearer a'])
  expect(switches).toEqual([{ from: 'llama-4-70b', to: 'qwen-3-32b' }])
})

it('asks for a fresh list when a model is retired and uses the replacement', async () => {
  const fetcher = vi.fn()
    .mockResolvedValueOnce(new Response('{"error":{"message":"models/gemini-3.6-flash is not found"}}', { status: 404 }))
    .mockResolvedValueOnce(new Response(JSON.stringify({ models: [
      { name: 'models/gemini-3.6-flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-4.0-flash', supportedGenerationMethods: ['generateContent'] },
    ] })))
    .mockResolvedValueOnce(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] })))
  vi.stubGlobal('fetch', fetcher)
  const coach = createWebCoach(async () => [{ provider: 'gemini', key: 'g' }])
  expect(await coach.ask(question)).toBe('ok')
  expect(String(fetcher.mock.calls[2]![0])).toContain('gemini-4.0-flash')
})

it('sends NVIDIA through the relay and OpenRouter with its free fallback', async () => {
  const fetcher = vi.fn().mockImplementation(async () => answer('ok'))
  vi.stubGlobal('fetch', fetcher)
  await createWebCoach(async () => [{ provider: 'nvidia', key: 'nvapi-x' }]).ask(question)
  expect(fetcher.mock.calls[0]![0]).toBe('/api/nvidia/chat/completions')
  await createWebCoach(async () => [{ provider: 'openrouter', key: 'or', model: 'qwen/qwen3:free' }]).ask(question)
  expect(JSON.parse(fetcher.mock.calls[1]![1].body)).toMatchObject({ model: 'qwen/qwen3:free', models: ['qwen/qwen3:free', 'openrouter/free'] })
})

it('keeps a valid chosen model on a stored key and drops a malformed one', () => {
  expect(cleanCoachKeys([{ id: 'a', provider: 'nvidia', key: 'nvapi-1', label: '', model: 'meta/llama-4:70b' }])[0]?.model).toBe('meta/llama-4:70b')
  expect(cleanCoachKeys([{ id: 'b', provider: 'groq', key: 'k', label: '', model: 'https://evil.example/?x=<y>' }])[0]?.model).toBeUndefined()
})

it('uses a stored NVIDIA key only while forwarding through ANITEW is allowed', async () => {
  const { loadUsableCoachKeys } = await import('../../src/platform/web/coachKeys.ts')
  const values: Record<string, unknown> = { 'coach.keys': [
    { id: 'n', provider: 'nvidia', key: 'nvapi-1', label: '' }, { id: 'g', provider: 'gemini', key: 'g', label: '' },
  ] }
  const store = { read: async <T,>(key: string) => values[key] as T | undefined, write: async () => undefined, remove: async () => undefined }
  expect((await loadUsableCoachKeys(store)).map((key) => key.provider)).toEqual(['gemini'])
  values['coach.nvidiaRelay'] = true
  expect((await loadUsableCoachKeys(store)).map((key) => key.provider)).toEqual(['nvidia', 'gemini'])
})

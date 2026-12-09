import { describe, expect, it } from 'vitest'

import { providersOf, routeState } from '../../src/app/DataRoutes.tsx'

describe('Datenwege (Punkt 6)', () => {
  it('zeigt nur an, was auf diesem Gerät wirklich eingeschaltet ist', () => {
    const off = { drive: false, push: false, share: false, aiProviders: [] }
    expect(routeState('device', off)).toBe('always')
    expect(routeState('server', off)).toBe('always')
    expect(routeState('drive', off)).toBe('off')
    expect(routeState('push', off)).toBe('off')
    expect(routeState('share', off)).toBe('off')
    expect(routeState('ai', off)).toBe('off')
    expect(routeState('payment', off)).toBe('onTap')
    expect(routeState('files', off)).toBe('onTap')
    const on = { drive: true, push: true, share: true, aiProviders: ['Gemini'] }
    expect(routeState('drive', on)).toBe('on')
    expect(routeState('push', on)).toBe('on')
    expect(routeState('share', on)).toBe('on')
    expect(routeState('ai', on)).toBe('on')
  })

  it('liest aus gespeicherten Schlüsseln nur die Anbieter, nie den Schlüssel', () => {
    const names = providersOf([
      { id: 'a', provider: 'gemini', key: 'AIza-geheim', label: 'privat' },
      { id: 'b', provider: 'gemini', key: 'zweiter' },
      { id: 'c', provider: 'anthropic', key: 'sk-ant-geheim' },
      { id: 'd', provider: 'erfunden', key: 'x' },
      null,
    ])
    expect(names).toEqual(['Gemini', 'Claude'])
    expect(JSON.stringify(names)).not.toMatch(/geheim|privat|AIza|sk-ant/)
    expect(providersOf(undefined)).toEqual([])
    expect(providersOf('kaputt')).toEqual([])
  })
})

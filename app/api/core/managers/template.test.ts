import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Template } from 'core/collections'
import { DEMO_TEMPLATES } from './demo-templates'
import { TemplateManager } from './template'

vi.mock('shared/utils', async importOriginal => ({
  ...(await importOriginal<typeof import('shared/utils')>()),
  delay: () => Promise.resolve()
}))

const TEMPLATES_KEY = 'bead-loop-templates'
const PROJECTS_KEY = 'bead-loop-projects'
const SEEDED_KEY = 'bead-loop-seeded'

const userTemplate: Template = {
  id: 'user-template',
  title: 'My bracelet',
  type: 'loom',
  schema: [['#FF0000', '']],
  isPublished: false
}

const createStorage = () => {
  const data = new Map<string, string>()
  return {
    getItem: vi.fn((key: string) => data.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
      data.set(key, value)
    })
  }
}

describe('TemplateManager demo templates', () => {
  let storage: ReturnType<typeof createStorage>

  beforeEach(() => {
    storage = createStorage()
    vi.stubGlobal('window', {})
    vi.stubGlobal('localStorage', storage)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should seed templates on the first launch', async () => {
    const templates = await new TemplateManager().getByUser()

    expect(templates.map(({ title }) => title)).toEqual(
      DEMO_TEMPLATES.map(({ title }) => title)
    )
    expect(new Set(templates.map(({ id }) => id)).size).toBe(templates.length)
    expect(storage.getItem(SEEDED_KEY)).toBe('true')
  })

  it('should not seed again on the next launch', async () => {
    const first = await new TemplateManager().getByUser()
    const second = await new TemplateManager().getByUser()

    expect(second).toEqual(first)
  })

  it('should not bring deleted templates back', async () => {
    const manager = new TemplateManager()
    const [deleted, ...rest] = await manager.getByUser()

    await manager.deleteTemplates({ ids: [deleted.id] })
    expect(await new TemplateManager().getByUser()).toEqual(rest)

    await manager.deleteTemplates({ ids: rest.map(({ id }) => id) })
    expect(await new TemplateManager().getByUser()).toEqual([])
  })

  it('should not change existing templates', async () => {
    const stored = JSON.stringify([userTemplate])
    storage.setItem(TEMPLATES_KEY, stored)

    expect(await new TemplateManager().getByUser()).toEqual([userTemplate])
    expect(storage.getItem(TEMPLATES_KEY)).toBe(stored)
  })

  it('should not seed when the user has deleted all own templates', async () => {
    storage.setItem(TEMPLATES_KEY, '[]')

    expect(await new TemplateManager().getByUser()).toEqual([])
  })

  it('should not seed when the user has only projects', async () => {
    storage.setItem(PROJECTS_KEY, '[]')

    expect(await new TemplateManager().getByUser()).toEqual([])
    expect(storage.getItem(PROJECTS_KEY)).toBe('[]')
  })

  it('should return templates when the storage is not writable', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    storage.setItem.mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })

    expect(await new TemplateManager().getByUser()).toEqual([])
  })
})

describe('DEMO_TEMPLATES', () => {
  it('should contain every technique', () => {
    expect(DEMO_TEMPLATES.map(({ type }) => type).sort()).toEqual([
      'cross',
      'loom',
      'peyote'
    ])
  })

  it.each(DEMO_TEMPLATES)(
    '$title should be a fully painted grid',
    ({ type, schema }) => {
      const columns = schema[0].length

      schema.forEach((row, i) => {
        const isShortRow = type === 'cross' && i % 2 === 0
        expect(row).toHaveLength(columns)
        expect(row.filter(Boolean)).toHaveLength(
          isShortRow ? columns - 1 : columns
        )
      })
      if (type === 'cross') {
        expect(schema.length % 2).toBe(1)
        expect(columns % 2).toBe(1)
      }
    }
  )
})

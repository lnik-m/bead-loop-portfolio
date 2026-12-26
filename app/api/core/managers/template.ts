import { delay, parseErrorMessage } from 'shared/utils'
import type { Template, SchemaType } from '../collections/template'
import { DEMO_TEMPLATES } from './demo-templates'

type TemplateRes = {
  id: Template['id']
  title: Template['title']
  type: Template['type']
  schema: Template['schema']
  isPublished: Template['isPublished']
}

export type CreateTemplateArgs = Pick<Template, 'title' | 'type' | 'schema'>
export type UpdateTemplateArgs = Pick<
  Template,
  'id' | 'title' | 'type' | 'schema'
>
export type DeleteTemplateArgs = {
  ids: Template['id'][]
}

export const NEW_TEMPLATE = {
  id: '',
  title: 'New Template',
  type: 'loom' as SchemaType,
  schema: [
    ['', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['', '', '', '', '', '']
  ],
  isPublished: false
}

export class TemplateManager {
  private static readonly STORAGE_KEY = 'bead-loop-templates'
  private static readonly PROJECTS_STORAGE_KEY = 'bead-loop-projects'
  private static readonly SEEDED_KEY = 'bead-loop-seeded'

  toDto(res: TemplateRes[]): Template[] {
    return res.map(template => ({
      id: template.id,
      title: template.title,
      type: template.type,
      schema: (Array.isArray(template.schema)
        ? template.schema
        : [
            ['', '', ''],
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
          ]) as string[][],
      isPublished: template.isPublished
    }))
  }

  private getTemplatesFromStorage(): Template[] {
    console.debug('LS: get templates')
    if (typeof window === 'undefined') return []

    try {
      const data = localStorage.getItem(TemplateManager.STORAGE_KEY)
      return data ? this.toDto(JSON.parse(data)) : []
    } catch (error) {
      console.error(error)
      const errorMessage = parseErrorMessage(error)
      throw new Error(`LS: get templates failed ${errorMessage}`)
    }
  }

  private saveTemplatesToStorage(templates: Template[]): void {
    console.debug('LS: save templates')
    if (typeof window === 'undefined') return

    try {
      localStorage.setItem(
        TemplateManager.STORAGE_KEY,
        JSON.stringify(templates)
      )
    } catch (error) {
      console.error(error)
      const errorMessage = parseErrorMessage(error)
      throw new Error(`LS: save templates failed ${errorMessage}`)
    }
  }

  // Gives a new user several examples instead of an empty page. Runs once:
  // deleted examples do not come back, and those who already have any data
  // in the storage are not considered new
  private seedDemoTemplates(): void {
    if (typeof window === 'undefined') return

    try {
      if (localStorage.getItem(TemplateManager.SEEDED_KEY)) return

      const isNewUser =
        localStorage.getItem(TemplateManager.STORAGE_KEY) === null &&
        localStorage.getItem(TemplateManager.PROJECTS_STORAGE_KEY) === null

      if (isNewUser) {
        console.debug('LS: seed demo templates')
        this.saveTemplatesToStorage(
          DEMO_TEMPLATES.map(template => ({
            ...template,
            id: crypto.randomUUID(),
            isPublished: NEW_TEMPLATE['isPublished']
          }))
        )
      }
      localStorage.setItem(TemplateManager.SEEDED_KEY, 'true')
    } catch (error) {
      // Examples are optional, the app must work without them
      console.error(error)
    }
  }

  async getById(id: string): Promise<Template> {
    console.debug(`DB: Fetch template with id ${id}`)
    await delay()

    if (id === 'new') return NEW_TEMPLATE

    const res = this.getTemplatesFromStorage() || []
    const template = res.find(template => template.id === id)
    if (!template) throw new Error(`Template with id ${id} not found`)

    return template
  }

  async getByUser(): Promise<Template[]> {
    console.debug(`DB: Fetch user templates`)
    await delay()

    this.seedDemoTemplates()
    return this.getTemplatesFromStorage() || []
  }

  async createTemplate(data: CreateTemplateArgs): Promise<Template> {
    console.debug(`DB: Create new template`)
    await delay()

    const newId = crypto.randomUUID()
    const templateInput = [
      {
        ...data,
        id: newId,
        isPublished: NEW_TEMPLATE['isPublished']
      },
      ...(this.getTemplatesFromStorage() || [])
    ]
    this.saveTemplatesToStorage(templateInput)

    const res = this.getTemplatesFromStorage() || []
    const template = res.find(template => template.id === newId)
    if (!template) throw new Error('Template not created')

    return template
  }

  async updateTemplate({ id, ...data }: UpdateTemplateArgs): Promise<Template> {
    console.debug(`DB: Update template with id ${id}`)
    await delay()

    const templates = this.getTemplatesFromStorage() || []
    const templateInput = templates.map(template => {
      if (template.id !== id) return template
      return {
        ...template,
        ...data
      }
    })
    this.saveTemplatesToStorage(templateInput)

    const res = this.getTemplatesFromStorage() || []
    const template = res.find(template => template.id === id)
    if (!template) throw new Error(`Template with id ${id} not updated`)

    return template
  }

  async deleteTemplates({ ids }: DeleteTemplateArgs): Promise<void> {
    console.debug(`DB: Delete templates ${JSON.stringify(ids)}`)
    await delay()

    const templates = this.getTemplatesFromStorage() || []
    const templateInput = templates.filter(
      template => !ids.includes(template.id)
    )
    this.saveTemplatesToStorage(templateInput)
  }
}

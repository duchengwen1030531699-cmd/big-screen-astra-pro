import { computed, inject, provide, shallowRef, type ComputedRef, type InjectionKey, type ShallowRef } from 'vue'
import { createDefaultScadaProject, newView, readProject, withView, type DataSource, type Project, type View } from './project'

export const published = false

export interface ScadaStore {
  current: ComputedRef<Project>
  imported: ShallowRef<Project | null>
  load: (nextProject?: Project | null) => void
  importFile: (text: string) => void
  saveView: (view: View) => Promise<void>
  deleteView: (viewId: string) => void
  saveDataSources: (dataSources: DataSource[]) => Promise<void>
  applyImport: () => Promise<void>
  discardImport: () => void
  exportFile: () => void
  getSnapshot: () => Project
}

function cloneProject(project: Project): Project {
  return JSON.parse(JSON.stringify(project)) as Project
}

export function createScadaStore(initialProject?: Project | null): ScadaStore {
  const initial =
    initialProject && initialProject.hmi && Array.isArray(initialProject.hmi.views) && initialProject.hmi.views.length
      ? cloneProject(initialProject)
      : createDefaultScadaProject()

  const local = shallowRef<Project>(initial)
  const imported = shallowRef<Project | null>(null)
  const current = computed(() => imported.value ?? local.value)

  function load(nextProject?: Project | null) {
    if (nextProject && nextProject.hmi && Array.isArray(nextProject.hmi.views) && nextProject.hmi.views.length) {
      local.value = cloneProject(nextProject)
    } else if (!local.value?.hmi?.views?.length) {
      local.value = createDefaultScadaProject()
    } else {
      local.value = cloneProject(local.value)
    }
    imported.value = null
  }

  function importFile(text: string) {
    imported.value = readProject(text)
  }

  async function saveView(view: View) {
    const project = current.value
    if (project.hmi.views.some((other) => other.id !== view.id && other.name === view.name)) {
      throw new Error('已有同名画面，请更换名称。')
    }
    const next = withView(project, cloneProject(view as unknown as Project) as unknown as View)
    if (imported.value) {
      imported.value = next
      return
    }
    local.value = next
  }

  function deleteView(viewId: string) {
    const project = current.value
    const remaining = project.hmi.views.filter((v) => v.id !== viewId)
    const nextViews = remaining.length ? remaining : [newView('主组态画面')]
    const startId = project.hmi.layout?.start === viewId ? nextViews[0].id : project.hmi.layout?.start
    const next: Project = {
      ...project,
      hmi: {
        ...project.hmi,
        views: nextViews,
        layout: { ...project.hmi.layout, start: startId },
      },
    }
    if (imported.value) {
      imported.value = next
      return
    }
    local.value = next
  }

  async function saveDataSources(dataSources: DataSource[]) {
    const project = current.value
    const next: Project = { ...project, dataSources: JSON.parse(JSON.stringify(dataSources)) }
    if (imported.value) {
      imported.value = next
      return
    }
    local.value = next
  }

  async function applyImport() {
    if (!imported.value) return
    local.value = imported.value
    imported.value = null
  }

  function discardImport() {
    imported.value = null
  }

  function exportFile() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(current.value, null, 2)], { type: 'application/json' }),
    )
    const link = document.createElement('a')
    link.download = (current.value.name || 'scada-project').replace(/[\\/:*?"<>|]/g, '_') + '.fuxap'
    link.href = url
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function getSnapshot(): Project {
    return cloneProject(current.value)
  }

  return {
    current,
    imported,
    load,
    importFile,
    saveView,
    deleteView,
    saveDataSources,
    applyImport,
    discardImport,
    exportFile,
    getSnapshot,
  }
}

export const SCADA_STORE_KEY: InjectionKey<ScadaStore> = Symbol('aw-scada-store')

export function provideScadaStore(store: ScadaStore): ScadaStore {
  provide(SCADA_STORE_KEY, store)
  return store
}

let fallbackStore: ScadaStore | null = null

export function useScadaStore(): ScadaStore {
  const injected = inject(SCADA_STORE_KEY, null)
  if (injected) return injected
  if (!fallbackStore) fallbackStore = createScadaStore()
  return fallbackStore
}

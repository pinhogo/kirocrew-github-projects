import { describe, it, expect, vi } from 'vitest'

vi.mock('@kirocrew/app-sdk', () => ({
  activeLocale: () => 'en',
  useLanguageGeneration: () => 0,
}))

import {
  buildTaskAgentActions,
  buildColumnAgentActions,
  AgentProjectInfo,
} from './agentPrompts'
import { GitHubTask } from '../types'

const baseProjectInfo: AgentProjectInfo = {
  owner: 'pinhogo',
  projectTitle: 'Kiro Crew Roadmap',
  projectNumber: 1,
}

const sampleIssue: GitHubTask = {
  id: 'item-1',
  title: 'Add unit tests for UI utils',
  status: 'In Progress',
  number: 16,
  url: 'https://github.com/pinhogo/kirocrew-github-projects/issues/16',
  body: 'We need Vitest unit tests for status, unicode, and agentPrompts.',
  repository: 'pinhogo/kirocrew-github-projects',
  type: 'ISSUE',
}

const samplePr: GitHubTask = {
  ...sampleIssue,
  id: 'item-2',
  title: 'feat: add vitest',
  number: 25,
  type: 'PULL_REQUEST',
}

describe('buildTaskAgentActions', () => {
  it('returns 6 actions with expected flags and targets for an Issue', () => {
    const actions = buildTaskAgentActions(sampleIssue, baseProjectInfo, 'en')
    expect(actions).toHaveLength(6)

    const ask = actions.find((a) => a.id === 'ask-agent')
    expect(ask).toBeDefined()
    expect(ask?.autoSend).toBe(false)

    const pm = actions.find((a) => a.id === 'assign-project-manager')
    expect(pm).toBeDefined()
    expect(pm?.agent).toBe('project-manager')
    expect(pm?.autoSend).toBe(true)

    const investigate = actions.find((a) => a.id === 'investigate-code')
    expect(investigate).toBeDefined()
    expect(actions.find((a) => a.id === 'review-pr')).toBeUndefined()
  })

  it('uses Review PR action for PULL_REQUEST tasks instead of Investigate in code', () => {
    const actions = buildTaskAgentActions(samplePr, baseProjectInfo, 'en')
    expect(actions).toHaveLength(6)
    expect(actions.find((a) => a.id === 'review-pr')).toBeDefined()
    expect(actions.find((a) => a.id === 'investigate-code')).toBeUndefined()
  })

  it('truncates very long task bodies', () => {
    const longBody = 'A'.repeat(3500)
    const actions = buildTaskAgentActions(
      { ...sampleIssue, body: longBody },
      baseProjectInfo,
      'en'
    )
    const message = actions[0].message
    expect(message).toContain('[... truncated after 3000 characters]')
    expect(message).not.toContain(longBody)
  })

  it('supports EN, ES, and PT-BR locales', () => {
    const enActions = buildTaskAgentActions(sampleIssue, baseProjectInfo, 'en')
    const esActions = buildTaskAgentActions(sampleIssue, baseProjectInfo, 'es')
    const ptActions = buildTaskAgentActions(sampleIssue, baseProjectInfo, 'pt-BR')

    expect(enActions[0].message).toContain('Regarding this GitHub Project task:')
    expect(esActions[0].message).toContain('Respecto a esta tarea de GitHub Projects:')
    expect(ptActions[0].message).toContain('Sobre esta tarefa do GitHub Projects:')
  })
})

describe('buildColumnAgentActions', () => {
  it('returns 4 actions including parallel subagents and ask-column with autoSend: false', () => {
    const tasks: GitHubTask[] = [sampleIssue, samplePr]
    const actions = buildColumnAgentActions('In Progress', tasks, baseProjectInfo, 'en')

    expect(actions).toHaveLength(4)

    const parallel = actions.find((a) => a.id === 'run-parallel-subagents')
    expect(parallel).toBeDefined()
    expect(parallel?.autoSend).toBe(true)
    expect(parallel?.message).toContain('2 task(s)')
    expect(parallel?.message).toContain('Column: In Progress (2 tasks)')
    expect(parallel?.message).toContain('Add unit tests for UI utils')
    expect(parallel?.message).toContain('feat: add vitest')

    const askColumn = actions.find((a) => a.id === 'ask-column')
    expect(askColumn).toBeDefined()
    expect(askColumn?.autoSend).toBe(false)
    expect(askColumn?.message).toContain('Column: In Progress (2 tasks)')
  })
})

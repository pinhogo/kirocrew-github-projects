import { GitHubTask } from '../types'
import { SupportedLocale, translate } from '../i18n'
import { decodeUnicodeEscapes } from './unicode'

const MAX_BODY_LENGTH = 3000
const MAX_COLUMN_BODY_PREVIEW = 240

export interface AgentProjectInfo {
  projectTitle?: string
  projectNumber?: number
  owner?: string
}

export interface AgentAction {
  id: string
  label: string
  description: string
  agent?: string
  autoSend: boolean
  message: string
}

function formatProjectLine(projectInfo?: AgentProjectInfo): string | null {
  if (!projectInfo) return null
  const { owner, projectTitle, projectNumber } = projectInfo
  const parts: string[] = []
  if (owner) parts.push(owner)
  if (projectTitle) parts.push(projectTitle)
  let line = parts.join(' / ')
  if (projectNumber && projectNumber > 0) {
    line = line ? `${line} (#${projectNumber})` : `#${projectNumber}`
  }
  return line || null
}

function truncateBody(rawBody: string | undefined, maxLength: number): string | null {
  const decoded = decodeUnicodeEscapes(rawBody).trim()
  if (!decoded) return null
  if (decoded.length <= maxLength) return decoded
  return `${decoded.slice(0, maxLength).trimEnd()}\n\n[... truncated after ${maxLength} characters]`
}

export function buildTaskContext(
  task: GitHubTask,
  projectInfo?: AgentProjectInfo
): string {
  const title = decodeUnicodeEscapes(task.title).trim() || '(Untitled)'
  const identifier = task.number ? `#${task.number}` : 'DRAFT'
  const lines: string[] = [`Task: ${title} (${identifier})`]

  const projectLine = formatProjectLine(projectInfo)
  if (projectLine) {
    lines.push(`Project: ${projectLine}`)
  }
  if (task.repository) {
    lines.push(`Repository: ${task.repository}`)
  }
  if (task.status) {
    lines.push(`Status: ${task.status}`)
  }
  if (task.type) {
    lines.push(`Type: ${task.type}`)
  }
  if (task.url) {
    lines.push(`URL: ${task.url}`)
  }

  const body = truncateBody(task.body, MAX_BODY_LENGTH)
  if (body) {
    lines.push('', 'Description:', body)
  }

  return lines.join('\n')
}

export function buildColumnContext(
  columnName: string,
  tasks: GitHubTask[],
  projectInfo?: AgentProjectInfo
): string {
  const lines: string[] = [`Column: ${columnName} (${tasks.length} tasks)`]
  const projectLine = formatProjectLine(projectInfo)
  if (projectLine) {
    lines.push(`Project: ${projectLine}`)
  }
  lines.push('', 'Tasks:')

  tasks.forEach((task, index) => {
    const title = decodeUnicodeEscapes(task.title).trim() || '(Untitled)'
    const identifier = task.number ? `#${task.number}` : 'DRAFT'
    const meta: string[] = [identifier]
    if (task.repository) meta.push(task.repository)
    if (task.type) meta.push(task.type)

    let entry = `${index + 1}. ${title} [${meta.join(' · ')}]`
    if (task.url) {
      entry += `\n   URL: ${task.url}`
    }
    const preview = truncateBody(task.body, MAX_COLUMN_BODY_PREVIEW)
    if (preview) {
      const singleLine = preview.replace(/\s+/g, ' ')
      entry += `\n   Summary: ${singleLine}`
    }
    lines.push(entry)
  })

  return lines.join('\n')
}

interface PromptTemplates {
  askTask: (ctx: string) => string
  createPlan: (ctx: string) => string
  workNewBranch: (ctx: string) => string
  assignProjectManager: (ctx: string) => string
  breakSubtasks: (ctx: string) => string
  reviewPr: (ctx: string) => string
  investigateCode: (ctx: string) => string
  runParallelSubagents: (columnName: string, count: number, ctx: string) => string
  planPrioritizeColumn: (columnName: string, ctx: string) => string
  summarizeColumn: (columnName: string, ctx: string) => string
  askColumn: (columnName: string, ctx: string) => string
}

const PROMPTS: Record<SupportedLocale, PromptTemplates> = {
  en: {
    askTask: (ctx) => `Regarding this GitHub Project task:\n\n${ctx}\n\n`,
    createPlan: (ctx) =>
      `Create a clear, step-by-step implementation plan for the following GitHub Project task. Include affected files, architectural decisions, edge cases, and a verification checklist.\n\n${ctx}`,
    workNewBranch: (ctx) =>
      `Work on the following GitHub Project task in a new git branch. Inspect the codebase, create an appropriately named branch, implement the required changes cleanly, run relevant tests/checks, and summarize what was done.\n\n${ctx}`,
    assignProjectManager: (ctx) =>
      `Review and refine the following GitHub Project task. Clarify scope, acceptance criteria, priority, dependencies, and recommended status/next steps on the board.\n\n${ctx}`,
    breakSubtasks: (ctx) =>
      `Break down the following GitHub Project task into small, independent, actionable subtasks with clear acceptance criteria and suggested execution order.\n\n${ctx}`,
    reviewPr: (ctx) =>
      `Review the following Pull Request from GitHub Projects. Inspect the diff, check correctness, edge cases, security/performance risks, and test coverage, and provide actionable review feedback.\n\n${ctx}`,
    investigateCode: (ctx) =>
      `Investigate the codebase for the following GitHub Project task. Locate the relevant files, trace the current behavior or root cause, and explain what needs to change.\n\n${ctx}`,
    runParallelSubagents: (columnName, count, ctx) =>
      `Coordinate parallel execution of the ${count} task(s) in the "${columnName}" column using isolated subagents and separate git branches/worktrees. First identify any shared-file conflicts or dependencies, then spawn independent subagents to implement and verify each task, and report consolidated status and branch/commit results.\n\n${ctx}`,
    planPrioritizeColumn: (columnName, ctx) =>
      `Analyze and prioritize all tasks in the "${columnName}" column. Recommend execution order based on impact, dependencies, and risk, flag any ambiguous items needing refinement, and suggest which tasks can be parallelized.\n\n${ctx}`,
    summarizeColumn: (columnName, ctx) =>
      `Summarize the current status, themes, potential blockers, and recommended next actions for the "${columnName}" column.\n\n${ctx}`,
    askColumn: (columnName, ctx) =>
      `Regarding the "${columnName}" column in GitHub Projects:\n\n${ctx}\n\n`,
  },
  es: {
    askTask: (ctx) => `Respecto a esta tarea de GitHub Projects:\n\n${ctx}\n\n`,
    createPlan: (ctx) =>
      `Crea un plan de implementación claro paso a paso para la siguiente tarea de GitHub Projects. Incluye archivos afectados, decisiones técnicas, casos borde y lista de verificación.\n\n${ctx}`,
    workNewBranch: (ctx) =>
      `Trabaja en la siguiente tarea de GitHub Projects en una nueva rama de git. Inspecciona el código, crea una rama con un nombre adecuado, implementa los cambios de forma limpia, ejecuta pruebas/verificaciones y resume el resultado.\n\n${ctx}`,
    assignProjectManager: (ctx) =>
      `Revisa y refina la siguiente tarea de GitHub Projects. Aclara el alcance, criterios de aceptación, prioridad, dependencias y el estado/próximos pasos recomendados en el tablero.\n\n${ctx}`,
    breakSubtasks: (ctx) =>
      `Divide la siguiente tarea de GitHub Projects en subtareas pequeñas, independientes y accionables, con criterios de aceptación claros y orden de ejecución sugerido.\n\n${ctx}`,
    reviewPr: (ctx) =>
      `Revisa el siguiente Pull Request de GitHub Projects. Inspecciona el diff, verifica la corrección, casos borde, riesgos de seguridad/rendimiento y cobertura de pruebas, y entrega comentarios accionables.\n\n${ctx}`,
    investigateCode: (ctx) =>
      `Investiga el código fuente para la siguiente tarea de GitHub Projects. Ubica los archivos relevantes, rastrea el comportamiento actual o la causa raíz y explica qué debe cambiar.\n\n${ctx}`,
    runParallelSubagents: (columnName, count, ctx) =>
      `Coordina la ejecución en paralelo de las ${count} tarea(s) de la columna "${columnName}" usando subagentes aislados y ramas/worktrees independientes. Primero identifica conflictos de archivos compartidos o dependencias, luego lanza subagentes independientes para implementar y verificar cada tarea, y entrega un reporte consolidado con ramas y commits.\n\n${ctx}`,
    planPrioritizeColumn: (columnName, ctx) =>
      `Analiza y prioriza todas las tareas de la columna "${columnName}". Recomienda un orden de ejecución según impacto, dependencias y riesgo, señala elementos ambiguos que requieran refinamiento e indica cuáles pueden ejecutarse en paralelo.\n\n${ctx}`,
    summarizeColumn: (columnName, ctx) =>
      `Resume el estado actual, temas principales, posibles bloqueos y próximos pasos recomendados para la columna "${columnName}".\n\n${ctx}`,
    askColumn: (columnName, ctx) =>
      `Respecto a la columna "${columnName}" en GitHub Projects:\n\n${ctx}\n\n`,
  },
  'pt-BR': {
    askTask: (ctx) => `Sobre esta tarefa do GitHub Projects:\n\n${ctx}\n\n`,
    createPlan: (ctx) =>
      `Crie um plano de implementação claro, passo a passo, para a tarefa abaixo do GitHub Projects. Inclua arquivos afetados, decisões técnicas, casos de borda e checklist de verificação.\n\n${ctx}`,
    workNewBranch: (ctx) =>
      `Trabalhe na tarefa abaixo do GitHub Projects em uma nova branch git. Inspecione o código, crie uma branch com nome adequado, implemente as alterações de forma limpa, execute testes/verificações e resuma o que foi feito.\n\n${ctx}`,
    assignProjectManager: (ctx) =>
      `Revise e refine a tarefa abaixo do GitHub Projects. Esclareça escopo, critérios de aceitação, prioridade, dependências e status/próximos passos recomendados no quadro.\n\n${ctx}`,
    breakSubtasks: (ctx) =>
      `Quebre a tarefa abaixo do GitHub Projects em subtarefas pequenas, independentes e acionáveis, com critérios de aceitação claros e ordem sugerida de execução.\n\n${ctx}`,
    reviewPr: (ctx) =>
      `Revise o Pull Request abaixo do GitHub Projects. Inspecione o diff, verifique corretude, casos de borda, riscos de segurança/performance e cobertura de testes, e forneça feedback acionável.\n\n${ctx}`,
    investigateCode: (ctx) =>
      `Investigue o código-fonte para a tarefa abaixo do GitHub Projects. Localize os arquivos relevantes, rastreie o comportamento atual ou a causa raiz e explique o que precisa mudar.\n\n${ctx}`,
    runParallelSubagents: (columnName, count, ctx) =>
      `Coordene a execução em paralelo das ${count} tarefa(s) da coluna "${columnName}" usando subagentes isolados e branches/worktrees separados. Primeiro identifique conflitos de arquivos compartilhados ou dependências, depois acione subagentes independentes para implementar e verificar cada tarefa, e apresente um resumo consolidado com branches e commits.\n\n${ctx}`,
    planPrioritizeColumn: (columnName, ctx) =>
      `Analise e priorize todas as tarefas da coluna "${columnName}". Recomende a ordem de execução com base em impacto, dependências e risco, sinalize itens ambíguos que precisam de refinamento e indique quais podem rodar em paralelo.\n\n${ctx}`,
    summarizeColumn: (columnName, ctx) =>
      `Resuma o status atual, temas principais, possíveis bloqueios e próximas ações recomendadas para a coluna "${columnName}".\n\n${ctx}`,
    askColumn: (columnName, ctx) =>
      `Sobre a coluna "${columnName}" no GitHub Projects:\n\n${ctx}\n\n`,
  },
}

export function buildTaskAgentActions(
  task: GitHubTask,
  projectInfo?: AgentProjectInfo,
  locale: SupportedLocale = 'en'
): AgentAction[] {
  const ctx = buildTaskContext(task, projectInfo)
  const templates = PROMPTS[locale] || PROMPTS.en
  const isPullRequest = task.type === 'PULL_REQUEST'

  return [
    {
      id: 'ask-agent',
      label: translate('agentMenu.askAgent', undefined, locale),
      description: translate('agentMenu.askAgentDesc', undefined, locale),
      autoSend: false,
      message: templates.askTask(ctx),
    },
    {
      id: 'create-plan',
      label: translate('agentMenu.createPlan', undefined, locale),
      description: translate('agentMenu.createPlanDesc', undefined, locale),
      autoSend: true,
      message: templates.createPlan(ctx),
    },
    {
      id: 'work-new-branch',
      label: translate('agentMenu.workNewBranch', undefined, locale),
      description: translate('agentMenu.workNewBranchDesc', undefined, locale),
      autoSend: true,
      message: templates.workNewBranch(ctx),
    },
    {
      id: 'assign-project-manager',
      label: translate('agentMenu.assignProjectManager', undefined, locale),
      description: translate('agentMenu.assignProjectManagerDesc', undefined, locale),
      agent: 'project-manager',
      autoSend: true,
      message: templates.assignProjectManager(ctx),
    },
    {
      id: 'break-subtasks',
      label: translate('agentMenu.breakSubtasks', undefined, locale),
      description: translate('agentMenu.breakSubtasksDesc', undefined, locale),
      autoSend: true,
      message: templates.breakSubtasks(ctx),
    },
    isPullRequest
      ? {
          id: 'review-pr',
          label: translate('agentMenu.reviewPr', undefined, locale),
          description: translate('agentMenu.reviewPrDesc', undefined, locale),
          autoSend: true,
          message: templates.reviewPr(ctx),
        }
      : {
          id: 'investigate-code',
          label: translate('agentMenu.investigateCode', undefined, locale),
          description: translate('agentMenu.investigateCodeDesc', undefined, locale),
          autoSend: true,
          message: templates.investigateCode(ctx),
        },
  ]
}

export function buildColumnAgentActions(
  columnName: string,
  tasks: GitHubTask[],
  projectInfo?: AgentProjectInfo,
  locale: SupportedLocale = 'en'
): AgentAction[] {
  const ctx = buildColumnContext(columnName, tasks, projectInfo)
  const templates = PROMPTS[locale] || PROMPTS.en

  return [
    {
      id: 'run-parallel-subagents',
      label: translate('agentMenu.runParallelSubagents', undefined, locale),
      description: translate('agentMenu.runParallelSubagentsDesc', undefined, locale),
      autoSend: true,
      message: templates.runParallelSubagents(columnName, tasks.length, ctx),
    },
    {
      id: 'plan-prioritize-column',
      label: translate('agentMenu.planPrioritizeColumn', undefined, locale),
      description: translate('agentMenu.planPrioritizeColumnDesc', undefined, locale),
      agent: 'project-manager',
      autoSend: true,
      message: templates.planPrioritizeColumn(columnName, ctx),
    },
    {
      id: 'summarize-column',
      label: translate('agentMenu.summarizeColumn', undefined, locale),
      description: translate('agentMenu.summarizeColumnDesc', undefined, locale),
      autoSend: true,
      message: templates.summarizeColumn(columnName, ctx),
    },
    {
      id: 'ask-column',
      label: translate('agentMenu.askColumn', undefined, locale),
      description: translate('agentMenu.askColumnDesc', undefined, locale),
      autoSend: false,
      message: templates.askColumn(columnName, ctx),
    },
  ]
}

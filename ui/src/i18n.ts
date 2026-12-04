import { useMemo } from 'react'
import { activeLocale, useLanguageGeneration } from '@kirocrew/app-sdk'

export type SupportedLocale = 'en' | 'es' | 'pt-BR'

const en = {
  // App header & global messages
  'app.title': 'GitHub Projects',
  'app.noProjectsFound': 'No projects found',
  'app.noTasksFound': 'No tasks found.',
  'app.backendError': 'Failed to connect to the GitHub Projects backend.',
  'app.moveTaskError': 'Failed to move task: {error}',
  'app.deleteTaskError': 'Failed to delete task: {error}',
  'app.ownerTooltip': 'Owner',
  'app.projectNumberTooltip': 'Project number',
  'app.totalTasksTooltip': 'Total tasks in project',
  'app.openProjectOnGitHub': 'Open project on GitHub',
  'app.tabBoard': 'Board',
  'app.tabTable': 'Issues Table',
  'app.searchPlaceholder': 'Search tasks...',
  'app.visibleColumnsTooltip': 'Visible columns',
  'app.columns1': '1 Column',
  'app.columns2': '2 Columns',
  'app.columns3': '3 Columns',
  'app.columns4': '4 Columns',
  'app.columnsAll': 'All',
  'app.newTask': 'New Task',
  'app.refreshTasks': 'Refresh tasks',
  'app.truncatedWarning': 'Showing first {shown} of {total} tasks. Some items were omitted by the fetch limit.',

  // KanbanBoard
  'kanban.prevColumn': 'Previous column',
  'kanban.nextColumn': 'Next column',
  'kanban.columnOf': 'Column {current} of {total}',
  'kanban.addTaskInColumn': 'Add task in {column}',
  'kanban.emptyColumn': 'No tasks in this column',
  'kanban.createTaskHere': '+ Create task here',
  'kanban.noStatus': 'No Status',
  'kanban.dropHere': 'Drop task here',
  'kanban.addColumn': 'New Column',
  'kanban.newColumnPlaceholder': 'Column name...',
  'kanban.columnColor': 'Color',
  'kanban.saveColumn': 'Save',
  'kanban.renameColumn': 'Rename column',
  'kanban.columnCreateError': 'Failed to create column: {error}',
  'kanban.columnRenameError': 'Failed to rename column: {error}',
  'kanban.duplicateColumn': 'A column with this name already exists.',
  'kanban.columnOptions': 'Column options',
  'kanban.changeColor': 'Change color',
  'kanban.hideColumn': 'Hide column',
  'kanban.hiddenColumns': 'Hidden ({count}):',
  'kanban.showAllColumns': 'Show all',
  'kanban.deleteColumn': 'Delete column',
  'kanban.deleteColumnConfirm': 'Delete column "{column}" from this GitHub Project? Tasks in it will lose their status.',
  'kanban.columnColorError': 'Failed to update column color: {error}',
  'kanban.columnReorderError': 'Failed to reorder columns: {error}',
  'kanban.columnDeleteError': 'Failed to delete column: {error}',

  // TableView
  'table.emptyFilter': 'No tasks found with the current filters.',
  'table.headerTitle': 'Title',
  'table.headerStatus': 'Status',
  'table.headerRepository': 'Repository',
  'table.headerActions': 'Actions',
  'table.openOnGitHub': 'Open on GitHub',
  'table.complete': 'Complete',
  'table.deleteConfirm': 'Delete task "{title}"?',
  'table.deleteTask': 'Delete task',

  // CreateTaskModal
  'createModal.title': 'New Task in GitHub Project',
  'createModal.titleLabel': 'Task Title *',
  'createModal.titlePlaceholder': 'e.g. [FEAT-101] Implement milestone filter',
  'createModal.bodyLabel': 'Description (optional)',
  'createModal.bodyPlaceholder': 'Acceptance criteria, context, or task details...',
  'createModal.statusLabel': 'Initial Column / Status',
  'createModal.cancel': 'Cancel',
  'createModal.creating': 'Creating...',
  'createModal.create': 'Create Task',
  'createModal.errorFallback': 'Failed to create task in GitHub Projects.',

  // TaskCard
  'taskCard.draft': 'DRAFT',
  'taskCard.openOnGitHub': 'Open on GitHub',
  'taskCard.moveToAnotherStatus': 'Move to another status',
  'taskCard.moveTaskTo': 'Move task to:',
  'taskCard.completeTask': 'Complete task',
  'taskCard.deleteConfirm': 'Remove task "{title}" from the project?',
  'taskCard.removeFromProject': 'Remove from project',

  // TaskDetailModal
  'taskDetail.noDescription': 'No description provided.',
  'taskDetail.description': 'Description',
  'taskDetail.comments': 'Comments',
  'taskDetail.noComments': 'No comments yet.',
  'taskDetail.addCommentPlaceholder': 'Add a comment...',
  'taskDetail.comment': 'Comment',
  'taskDetail.posting': 'Posting...',
  'taskDetail.closeIssue': 'Close issue',
  'taskDetail.reopenIssue': 'Reopen issue',
  'taskDetail.closingIssue': 'Closing...',
  'taskDetail.reopeningIssue': 'Reopening...',
  'taskDetail.removeFromProject': 'Remove from project',
  'taskDetail.deleteIssueOnGitHub': 'Delete issue on GitHub',
  'taskDetail.deleteIssueConfirm':
    'Permanently delete issue #{number} ("{title}") on GitHub? This cannot be undone.',
  'taskDetail.badgeOpen': 'Open',
  'taskDetail.badgeClosed': 'Closed',
  'taskDetail.badgeMerged': 'Merged',
  'taskDetail.badgeDraft': 'Draft',
  'taskDetail.loading': 'Loading issue details...',
  'taskDetail.loadError': 'Failed to load issue details.',
  'taskDetail.commentError': 'Failed to post comment.',
  'taskDetail.stateError': 'Failed to update issue state.',
  'taskDetail.deleteError': 'Failed to delete issue on GitHub.',
  'taskDetail.openOnGitHub': 'Open on GitHub',
  'taskDetail.close': 'Close',
  'taskDetail.labels': 'Labels',
  'taskDetail.assignees': 'Assignees',
  'taskDetail.status': 'Status',
  'taskDetail.repository': 'Repository',

  // AgentActionMenu
  'agentMenu.taskTriggerTooltip': 'Launch agent for this task',
  'agentMenu.columnTriggerTooltip': 'Launch agent for column "{column}"',
  'agentMenu.taskHeader': 'Agent Actions',
  'agentMenu.columnHeader': '{column}',
  'agentMenu.columnTaskCount': '{count} tasks',
  'agentMenu.columnTaskCountSingular': '1 task',
  'agentMenu.askAgent': 'Ask agent',
  'agentMenu.askAgentDesc': 'Open chat prefilled with task context',
  'agentMenu.createPlan': 'Create implementation plan',
  'agentMenu.createPlanDesc': 'Define steps, edge cases, and verification',
  'agentMenu.workNewBranch': 'Work on a new branch',
  'agentMenu.workNewBranchDesc': 'Create a branch, implement, and test',
  'agentMenu.assignProjectManager': 'Assign / refine with project-manager',
  'agentMenu.assignProjectManagerDesc': 'Triage scope, acceptance criteria, and status',
  'agentMenu.breakSubtasks': 'Break into subtasks',
  'agentMenu.breakSubtasksDesc': 'Split into actionable, independent items',
  'agentMenu.reviewPr': 'Review PR',
  'agentMenu.reviewPrDesc': 'Inspect diff, risks, tests, and feedback',
  'agentMenu.investigateCode': 'Investigate in code',
  'agentMenu.investigateCodeDesc': 'Locate relevant files and root cause',
  'agentMenu.runParallelSubagents': 'Run tasks in parallel with subagents',
  'agentMenu.runParallelSubagentsDesc': 'Spawn isolated subagents and branches for this column',
  'agentMenu.planPrioritizeColumn': 'Plan & prioritize column',
  'agentMenu.planPrioritizeColumnDesc': 'Order tasks by impact, dependencies, and risk',
  'agentMenu.summarizeColumn': 'Summarize column status',
  'agentMenu.summarizeColumnDesc': 'Highlight progress, blockers, and next actions',
  'agentMenu.askColumn': 'Ask about this column',
  'agentMenu.askColumnDesc': 'Open chat prefilled with all column tasks',
} as const

export type TranslationKey = keyof typeof en

const es: Record<TranslationKey, string> = {
  // App header & global messages
  'app.title': 'GitHub Projects',
  'app.noProjectsFound': 'No se encontraron proyectos',
  'app.noTasksFound': 'No se encontraron tareas.',
  'app.backendError': 'No se pudo conectar con el backend de GitHub Projects.',
  'app.moveTaskError': 'Error al mover la tarea: {error}',
  'app.deleteTaskError': 'Error al eliminar la tarea: {error}',
  'app.ownerTooltip': 'Propietario',
  'app.projectNumberTooltip': 'Número de proyecto',
  'app.totalTasksTooltip': 'Total de tareas en el proyecto',
  'app.openProjectOnGitHub': 'Abrir proyecto en GitHub',
  'app.tabBoard': 'Tablero',
  'app.tabTable': 'Tabla de issues',
  'app.searchPlaceholder': 'Buscar tareas...',
  'app.visibleColumnsTooltip': 'Columnas visibles',
  'app.columns1': '1 Columna',
  'app.columns2': '2 Columnas',
  'app.columns3': '3 Columnas',
  'app.columns4': '4 Columnas',
  'app.columnsAll': 'Todas',
  'app.newTask': 'Nueva tarea',
  'app.refreshTasks': 'Actualizar tareas',
  'app.truncatedWarning': 'Mostrando las primeras {shown} de {total} tareas. Algunos elementos se omitieron por el límite de carga.',

  // KanbanBoard
  'kanban.prevColumn': 'Columna anterior',
  'kanban.nextColumn': 'Siguiente columna',
  'kanban.columnOf': 'Columna {current} de {total}',
  'kanban.addTaskInColumn': 'Agregar tarea en {column}',
  'kanban.emptyColumn': 'Sin tareas en esta columna',
  'kanban.createTaskHere': '+ Crear tarea aquí',
  'kanban.noStatus': 'Sin estado',
  'kanban.dropHere': 'Soltar tarea aquí',
  'kanban.addColumn': 'Nueva columna',
  'kanban.newColumnPlaceholder': 'Nombre de la columna...',
  'kanban.columnColor': 'Color',
  'kanban.saveColumn': 'Guardar',
  'kanban.renameColumn': 'Renombrar columna',
  'kanban.columnCreateError': 'Error al crear la columna: {error}',
  'kanban.columnRenameError': 'Error al renombrar la columna: {error}',
  'kanban.duplicateColumn': 'Ya existe una columna con ese nombre.',
  'kanban.columnOptions': 'Opciones de columna',
  'kanban.changeColor': 'Cambiar color',
  'kanban.hideColumn': 'Ocultar columna',
  'kanban.hiddenColumns': 'Ocultas ({count}):',
  'kanban.showAllColumns': 'Mostrar todas',
  'kanban.deleteColumn': 'Eliminar columna',
  'kanban.deleteColumnConfirm': '¿Eliminar la columna "{column}" de este GitHub Project? Las tareas en ella perderán su estado.',
  'kanban.columnColorError': 'Error al cambiar el color de la columna: {error}',
  'kanban.columnReorderError': 'Error al reordenar las columnas: {error}',
  'kanban.columnDeleteError': 'Error al eliminar la columna: {error}',

  // TableView
  'table.emptyFilter': 'No se encontraron tareas con los filtros actuales.',
  'table.headerTitle': 'Título',
  'table.headerStatus': 'Estado',
  'table.headerRepository': 'Repositorio',
  'table.headerActions': 'Acciones',
  'table.openOnGitHub': 'Abrir en GitHub',
  'table.complete': 'Completar',
  'table.deleteConfirm': '¿Eliminar la tarea "{title}"?',
  'table.deleteTask': 'Eliminar tarea',

  // CreateTaskModal
  'createModal.title': 'Nueva tarea en GitHub Project',
  'createModal.titleLabel': 'Título de la tarea *',
  'createModal.titlePlaceholder': 'Ej: [FEAT-101] Implementar filtro por milestone',
  'createModal.bodyLabel': 'Descripción (opcional)',
  'createModal.bodyPlaceholder': 'Criterios de aceptación, contexto o detalles de la tarea...',
  'createModal.statusLabel': 'Columna / Estado inicial',
  'createModal.cancel': 'Cancelar',
  'createModal.creating': 'Creando...',
  'createModal.create': 'Crear tarea',
  'createModal.errorFallback': 'Error al crear la tarea en GitHub Projects.',

  // TaskCard
  'taskCard.draft': 'BORRADOR',
  'taskCard.openOnGitHub': 'Abrir en GitHub',
  'taskCard.moveToAnotherStatus': 'Mover a otro estado',
  'taskCard.moveTaskTo': 'Mover tarea a:',
  'taskCard.completeTask': 'Completar tarea',
  'taskCard.deleteConfirm': '¿Quitar la tarea "{title}" del proyecto?',
  'taskCard.removeFromProject': 'Quitar del proyecto',

  // TaskDetailModal
  'taskDetail.noDescription': 'Sin descripción.',
  'taskDetail.description': 'Descripción',
  'taskDetail.comments': 'Comentarios',
  'taskDetail.noComments': 'Aún no hay comentarios.',
  'taskDetail.addCommentPlaceholder': 'Agregar un comentario...',
  'taskDetail.comment': 'Comentar',
  'taskDetail.posting': 'Publicando...',
  'taskDetail.closeIssue': 'Cerrar issue',
  'taskDetail.reopenIssue': 'Reabrir issue',
  'taskDetail.closingIssue': 'Cerrando...',
  'taskDetail.reopeningIssue': 'Reabriendo...',
  'taskDetail.removeFromProject': 'Quitar del proyecto',
  'taskDetail.deleteIssueOnGitHub': 'Eliminar issue en GitHub',
  'taskDetail.deleteIssueConfirm':
    '¿Eliminar permanentemente el issue #{number} ("{title}") en GitHub? Esta acción no se puede deshacer.',
  'taskDetail.badgeOpen': 'Abierto',
  'taskDetail.badgeClosed': 'Cerrado',
  'taskDetail.badgeMerged': 'Fusionado',
  'taskDetail.badgeDraft': 'Borrador',
  'taskDetail.loading': 'Cargando detalles del issue...',
  'taskDetail.loadError': 'Error al cargar los detalles del issue.',
  'taskDetail.commentError': 'Error al publicar el comentario.',
  'taskDetail.stateError': 'Error al actualizar el estado del issue.',
  'taskDetail.deleteError': 'Error al eliminar el issue en GitHub.',
  'taskDetail.openOnGitHub': 'Abrir en GitHub',
  'taskDetail.close': 'Cerrar',
  'taskDetail.labels': 'Etiquetas',
  'taskDetail.assignees': 'Asignados',
  'taskDetail.status': 'Estado',
  'taskDetail.repository': 'Repositorio',

  // AgentActionMenu
  'agentMenu.taskTriggerTooltip': 'Lanzar agente para esta tarea',
  'agentMenu.columnTriggerTooltip': 'Lanzar agente para la columna "{column}"',
  'agentMenu.taskHeader': 'Acciones del agente',
  'agentMenu.columnHeader': '{column}',
  'agentMenu.columnTaskCount': '{count} tareas',
  'agentMenu.columnTaskCountSingular': '1 tarea',
  'agentMenu.askAgent': 'Preguntar al agente',
  'agentMenu.askAgentDesc': 'Abrir chat precargado con el contexto de la tarea',
  'agentMenu.createPlan': 'Crear plan de implementación',
  'agentMenu.createPlanDesc': 'Definir pasos, casos borde y verificación',
  'agentMenu.workNewBranch': 'Trabajar en una nueva rama',
  'agentMenu.workNewBranchDesc': 'Crear una rama, implementar y probar',
  'agentMenu.assignProjectManager': 'Asignar / refinar con project-manager',
  'agentMenu.assignProjectManagerDesc': 'Triar alcance, criterios de aceptación y estado',
  'agentMenu.breakSubtasks': 'Dividir en subtareas',
  'agentMenu.breakSubtasksDesc': 'Separar en elementos accionables e independientes',
  'agentMenu.reviewPr': 'Revisar PR',
  'agentMenu.reviewPrDesc': 'Inspeccionar diff, riesgos, pruebas y comentarios',
  'agentMenu.investigateCode': 'Investigar en el código',
  'agentMenu.investigateCodeDesc': 'Ubicar archivos relevantes y causa raíz',
  'agentMenu.runParallelSubagents': 'Ejecutar tareas en paralelo con subagentes',
  'agentMenu.runParallelSubagentsDesc': 'Lanzar subagentes y ramas aisladas para esta columna',
  'agentMenu.planPrioritizeColumn': 'Planificar y priorizar columna',
  'agentMenu.planPrioritizeColumnDesc': 'Ordenar tareas por impacto, dependencias y riesgo',
  'agentMenu.summarizeColumn': 'Resumir estado de la columna',
  'agentMenu.summarizeColumnDesc': 'Destacar progreso, bloqueos y próximos pasos',
  'agentMenu.askColumn': 'Preguntar sobre esta columna',
  'agentMenu.askColumnDesc': 'Abrir chat precargado con todas las tareas de la columna',
}

const ptBR: Record<TranslationKey, string> = {
  // App header & global messages
  'app.title': 'GitHub Projects',
  'app.noProjectsFound': 'Nenhum projeto encontrado',
  'app.noTasksFound': 'Nenhuma tarefa encontrada.',
  'app.backendError': 'Falha ao conectar com o backend do GitHub Projects.',
  'app.moveTaskError': 'Falha ao mover tarefa: {error}',
  'app.deleteTaskError': 'Falha ao excluir tarefa: {error}',
  'app.ownerTooltip': 'Proprietário',
  'app.projectNumberTooltip': 'Número do projeto',
  'app.totalTasksTooltip': 'Total de tarefas no projeto',
  'app.openProjectOnGitHub': 'Abrir projeto no GitHub',
  'app.tabBoard': 'Quadro',
  'app.tabTable': 'Tabela de issues',
  'app.searchPlaceholder': 'Buscar tarefas...',
  'app.visibleColumnsTooltip': 'Colunas visíveis',
  'app.columns1': '1 Coluna',
  'app.columns2': '2 Colunas',
  'app.columns3': '3 Colunas',
  'app.columns4': '4 Colunas',
  'app.columnsAll': 'Todas',
  'app.newTask': 'Nova Tarefa',
  'app.refreshTasks': 'Atualizar tarefas',
  'app.truncatedWarning': 'Exibindo as primeiras {shown} de {total} tarefas. Alguns itens foram omitidos pelo limite de carregamento.',

  // KanbanBoard
  'kanban.prevColumn': 'Coluna anterior',
  'kanban.nextColumn': 'Próxima coluna',
  'kanban.columnOf': 'Coluna {current} de {total}',
  'kanban.addTaskInColumn': 'Adicionar tarefa em {column}',
  'kanban.emptyColumn': 'Sem tarefas nesta coluna',
  'kanban.createTaskHere': '+ Criar tarefa aqui',
  'kanban.noStatus': 'Sem status',
  'kanban.dropHere': 'Soltar tarefa aqui',
  'kanban.addColumn': 'Nova coluna',
  'kanban.newColumnPlaceholder': 'Nome da coluna...',
  'kanban.columnColor': 'Cor',
  'kanban.saveColumn': 'Salvar',
  'kanban.renameColumn': 'Renomear coluna',
  'kanban.columnCreateError': 'Falha ao criar coluna: {error}',
  'kanban.columnRenameError': 'Falha ao renomear coluna: {error}',
  'kanban.duplicateColumn': 'Já existe uma coluna com esse nome.',
  'kanban.columnOptions': 'Opções da coluna',
  'kanban.changeColor': 'Alterar cor',
  'kanban.hideColumn': 'Ocultar coluna',
  'kanban.hiddenColumns': 'Ocultas ({count}):',
  'kanban.showAllColumns': 'Mostrar todas',
  'kanban.deleteColumn': 'Excluir coluna',
  'kanban.deleteColumnConfirm': 'Excluir a coluna "{column}" deste GitHub Project? As tarefas nela ficarão sem status.',
  'kanban.columnColorError': 'Falha ao alterar cor da coluna: {error}',
  'kanban.columnReorderError': 'Falha ao reordenar colunas: {error}',
  'kanban.columnDeleteError': 'Falha ao excluir coluna: {error}',

  // TableView
  'table.emptyFilter': 'Nenhuma tarefa encontrada com os filtros atuais.',
  'table.headerTitle': 'Título',
  'table.headerStatus': 'Status',
  'table.headerRepository': 'Repositório',
  'table.headerActions': 'Ações',
  'table.openOnGitHub': 'Abrir no GitHub',
  'table.complete': 'Concluir',
  'table.deleteConfirm': 'Deseja excluir a tarefa "{title}"?',
  'table.deleteTask': 'Excluir tarefa',

  // CreateTaskModal
  'createModal.title': 'Nova Tarefa no GitHub Project',
  'createModal.titleLabel': 'Título da Tarefa *',
  'createModal.titlePlaceholder': 'Ex: [FEAT-101] Implementar filtro por milestone',
  'createModal.bodyLabel': 'Descrição (opcional)',
  'createModal.bodyPlaceholder': 'Critérios de aceitação, contexto ou detalhes da task...',
  'createModal.statusLabel': 'Coluna / Status Inicial',
  'createModal.cancel': 'Cancelar',
  'createModal.creating': 'Criando...',
  'createModal.create': 'Criar Tarefa',
  'createModal.errorFallback': 'Erro ao criar tarefa no GitHub Projects.',

  // TaskCard
  'taskCard.draft': 'RASCUNHO',
  'taskCard.openOnGitHub': 'Abrir no GitHub',
  'taskCard.moveToAnotherStatus': 'Mover para outro status',
  'taskCard.moveTaskTo': 'Mover tarefa para:',
  'taskCard.completeTask': 'Concluir tarefa',
  'taskCard.deleteConfirm': 'Deseja realmente remover a tarefa "{title}" do projeto?',
  'taskCard.removeFromProject': 'Remover do projeto',

  // TaskDetailModal
  'taskDetail.noDescription': 'Sem descrição.',
  'taskDetail.description': 'Descrição',
  'taskDetail.comments': 'Comentários',
  'taskDetail.noComments': 'Nenhum comentário ainda.',
  'taskDetail.addCommentPlaceholder': 'Adicionar um comentário...',
  'taskDetail.comment': 'Comentar',
  'taskDetail.posting': 'Publicando...',
  'taskDetail.closeIssue': 'Fechar issue',
  'taskDetail.reopenIssue': 'Reabrir issue',
  'taskDetail.closingIssue': 'Fechando...',
  'taskDetail.reopeningIssue': 'Reabrindo...',
  'taskDetail.removeFromProject': 'Remover do projeto',
  'taskDetail.deleteIssueOnGitHub': 'Excluir issue no GitHub',
  'taskDetail.deleteIssueConfirm':
    'Excluir permanentemente a issue #{number} ("{title}") no GitHub? Esta ação não pode ser desfeita.',
  'taskDetail.badgeOpen': 'Aberta',
  'taskDetail.badgeClosed': 'Fechada',
  'taskDetail.badgeMerged': 'Mesclada',
  'taskDetail.badgeDraft': 'Rascunho',
  'taskDetail.loading': 'Carregando detalhes da issue...',
  'taskDetail.loadError': 'Falha ao carregar detalhes da issue.',
  'taskDetail.commentError': 'Falha ao publicar comentário.',
  'taskDetail.stateError': 'Falha ao atualizar estado da issue.',
  'taskDetail.deleteError': 'Falha ao excluir issue no GitHub.',
  'taskDetail.openOnGitHub': 'Abrir no GitHub',
  'taskDetail.close': 'Fechar',
  'taskDetail.labels': 'Rótulos',
  'taskDetail.assignees': 'Responsáveis',
  'taskDetail.status': 'Status',
  'taskDetail.repository': 'Repositório',

  // AgentActionMenu
  'agentMenu.taskTriggerTooltip': 'Acionar agente para esta tarefa',
  'agentMenu.columnTriggerTooltip': 'Acionar agente para a coluna "{column}"',
  'agentMenu.taskHeader': 'Ações do agente',
  'agentMenu.columnHeader': '{column}',
  'agentMenu.columnTaskCount': '{count} tarefas',
  'agentMenu.columnTaskCountSingular': '1 tarefa',
  'agentMenu.askAgent': 'Perguntar ao agente',
  'agentMenu.askAgentDesc': 'Abrir chat preenchido com o contexto da tarefa',
  'agentMenu.createPlan': 'Criar plano de implementação',
  'agentMenu.createPlanDesc': 'Definir etapas, casos de borda e verificação',
  'agentMenu.workNewBranch': 'Trabalhar em uma nova branch',
  'agentMenu.workNewBranchDesc': 'Criar uma branch, implementar e testar',
  'agentMenu.assignProjectManager': 'Atribuir / refinar com project-manager',
  'agentMenu.assignProjectManagerDesc': 'Triar escopo, critérios de aceitação e status',
  'agentMenu.breakSubtasks': 'Quebrar em subtarefas',
  'agentMenu.breakSubtasksDesc': 'Dividir em itens acionáveis e independentes',
  'agentMenu.reviewPr': 'Revisar PR',
  'agentMenu.reviewPrDesc': 'Inspecionar diff, riscos, testes e feedback',
  'agentMenu.investigateCode': 'Investigar no código',
  'agentMenu.investigateCodeDesc': 'Localizar arquivos relevantes e causa raiz',
  'agentMenu.runParallelSubagents': 'Executar tarefas em paralelo com subagentes',
  'agentMenu.runParallelSubagentsDesc': 'Acionar subagentes e branches isoladas para esta coluna',
  'agentMenu.planPrioritizeColumn': 'Planejar e priorizar coluna',
  'agentMenu.planPrioritizeColumnDesc': 'Ordenar tarefas por impacto, dependências e risco',
  'agentMenu.summarizeColumn': 'Resumir status da coluna',
  'agentMenu.summarizeColumnDesc': 'Destacar progresso, bloqueios e próximos passos',
  'agentMenu.askColumn': 'Perguntar sobre esta coluna',
  'agentMenu.askColumnDesc': 'Abrir chat preenchido com todas as tarefas da coluna',
}

const TRANSLATIONS: Record<SupportedLocale, Record<TranslationKey, string>> = {
  en,
  es,
  'pt-BR': ptBR,
}

export function resolveLocale(rawLocale?: string): SupportedLocale {
  let candidate = rawLocale
  if (candidate === undefined) {
    try {
      candidate = activeLocale()
    } catch {
      candidate = 'en'
    }
  }
  const normalized = (candidate || '').trim().toLowerCase()
  if (normalized.startsWith('pt')) return 'pt-BR'
  if (normalized.startsWith('es')) return 'es'
  return 'en'
}

export function translate(
  key: TranslationKey,
  params?: Record<string, string | number>,
  locale?: SupportedLocale
): string {
  const resolved = locale ?? resolveLocale()
  const dict = TRANSLATIONS[resolved] || TRANSLATIONS.en
  let text = dict[key] ?? TRANSLATIONS.en[key] ?? key
  if (params) {
    for (const [paramKey, value] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(value))
    }
  }
  return text
}

export function useI18n(): {
  locale: SupportedLocale
  t: (key: TranslationKey, params?: Record<string, string | number>) => string
} {
  const generation = useLanguageGeneration()

  const locale = useMemo(() => {
    void generation
    return resolveLocale()
  }, [generation])

  const t = useMemo(() => {
    return (key: TranslationKey, params?: Record<string, string | number>) =>
      translate(key, params, locale)
  }, [locale])

  return { locale, t }
}

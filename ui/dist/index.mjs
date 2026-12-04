import { jsx as t, jsxs as o, Fragment as lt } from "react/jsx-runtime";
import { useMemo as le, useRef as $e, useState as f, useLayoutEffect as ht, useEffect as me, useCallback as Re } from "react";
import { AlertTriangle as et, X as Fe, ExternalLink as Be, ArrowRight as ft, CheckCircle2 as He, Trash2 as qe, EyeOff as rt, Eye as xt, ChevronLeft as vt, ChevronRight as kt, Loader2 as Se, Check as yt, Plus as Le, MoreHorizontal as Ct, Pencil as wt, Circle as Nt, CircleDot as Dt, RotateCcw as Pt, MessageSquare as Mt, RefreshCw as ct, Send as Tt, FolderMinus as jt, Ghost as nt, FolderGit2 as St, Search as Et, Columns as At, AlertCircle as It } from "lucide-react";
import { useLanguageGeneration as zt, activeLocale as Rt, useNotify as dt, useAppApi as ut, fmtDateTime as Ht, useChatLauncher as $t } from "@kirocrew/app-sdk";
import { createPortal as tt } from "react-dom";
import { MarkdownRenderer as ot } from "@kirocrew/app-sdk/ui";
const Gt = [
  "done",
  "completed",
  "concluído",
  "concluido",
  "closed",
  "hecho",
  "completado",
  "finalizado"
];
function Ue(e) {
  return e ? Gt.includes(e.trim().toLowerCase()) : !1;
}
function at(e) {
  const s = e.find((n) => Ue(n.name));
  return (s == null ? void 0 : s.name) || "Done";
}
function ge(e) {
  if (!e) return "";
  try {
    return e.replace(/\\u([0-9a-fA-F]{4})/g, (s, n) => String.fromCharCode(parseInt(n, 16)));
  } catch {
    return e;
  }
}
const Lt = {
  // App header & global messages
  "app.title": "GitHub Projects",
  "app.noProjectsFound": "No projects found",
  "app.noTasksFound": "No tasks found.",
  "app.backendError": "Failed to connect to the GitHub Projects backend.",
  "app.moveTaskError": "Failed to move task: {error}",
  "app.deleteTaskError": "Failed to delete task: {error}",
  "app.ownerTooltip": "Owner",
  "app.projectNumberTooltip": "Project number",
  "app.totalTasksTooltip": "Total tasks in project",
  "app.openProjectOnGitHub": "Open project on GitHub",
  "app.tabBoard": "Board",
  "app.tabTable": "Issues Table",
  "app.searchPlaceholder": "Search tasks...",
  "app.visibleColumnsTooltip": "Visible columns",
  "app.columns1": "1 Column",
  "app.columns2": "2 Columns",
  "app.columns3": "3 Columns",
  "app.columns4": "4 Columns",
  "app.columnsAll": "All",
  "app.newTask": "New Task",
  "app.refreshTasks": "Refresh tasks",
  // KanbanBoard
  "kanban.prevColumn": "Previous column",
  "kanban.nextColumn": "Next column",
  "kanban.columnOf": "Column {current} of {total}",
  "kanban.addTaskInColumn": "Add task in {column}",
  "kanban.emptyColumn": "No tasks in this column",
  "kanban.createTaskHere": "+ Create task here",
  "kanban.noStatus": "No Status",
  "kanban.dropHere": "Drop task here",
  "kanban.addColumn": "New Column",
  "kanban.newColumnPlaceholder": "Column name...",
  "kanban.columnColor": "Color",
  "kanban.saveColumn": "Save",
  "kanban.renameColumn": "Rename column",
  "kanban.columnCreateError": "Failed to create column: {error}",
  "kanban.columnRenameError": "Failed to rename column: {error}",
  "kanban.duplicateColumn": "A column with this name already exists.",
  "kanban.columnOptions": "Column options",
  "kanban.changeColor": "Change color",
  "kanban.hideColumn": "Hide column",
  "kanban.hiddenColumns": "Hidden ({count}):",
  "kanban.showAllColumns": "Show all",
  "kanban.deleteColumn": "Delete column",
  "kanban.deleteColumnConfirm": 'Delete column "{column}" from this GitHub Project? Tasks in it will lose their status.',
  "kanban.columnColorError": "Failed to update column color: {error}",
  "kanban.columnReorderError": "Failed to reorder columns: {error}",
  "kanban.columnDeleteError": "Failed to delete column: {error}",
  // TableView
  "table.emptyFilter": "No tasks found with the current filters.",
  "table.headerTitle": "Title",
  "table.headerStatus": "Status",
  "table.headerRepository": "Repository",
  "table.headerActions": "Actions",
  "table.openOnGitHub": "Open on GitHub",
  "table.complete": "Complete",
  "table.deleteConfirm": 'Delete task "{title}"?',
  "table.deleteTask": "Delete task",
  // CreateTaskModal
  "createModal.title": "New Task in GitHub Project",
  "createModal.titleLabel": "Task Title *",
  "createModal.titlePlaceholder": "e.g. [FEAT-101] Implement milestone filter",
  "createModal.bodyLabel": "Description (optional)",
  "createModal.bodyPlaceholder": "Acceptance criteria, context, or task details...",
  "createModal.statusLabel": "Initial Column / Status",
  "createModal.cancel": "Cancel",
  "createModal.creating": "Creating...",
  "createModal.create": "Create Task",
  "createModal.errorFallback": "Failed to create task in GitHub Projects.",
  // TaskCard
  "taskCard.draft": "DRAFT",
  "taskCard.openOnGitHub": "Open on GitHub",
  "taskCard.moveToAnotherStatus": "Move to another status",
  "taskCard.moveTaskTo": "Move task to:",
  "taskCard.completeTask": "Complete task",
  "taskCard.deleteConfirm": 'Remove task "{title}" from the project?',
  "taskCard.removeFromProject": "Remove from project",
  // TaskDetailModal
  "taskDetail.noDescription": "No description provided.",
  "taskDetail.description": "Description",
  "taskDetail.comments": "Comments",
  "taskDetail.noComments": "No comments yet.",
  "taskDetail.addCommentPlaceholder": "Add a comment...",
  "taskDetail.comment": "Comment",
  "taskDetail.posting": "Posting...",
  "taskDetail.closeIssue": "Close issue",
  "taskDetail.reopenIssue": "Reopen issue",
  "taskDetail.closingIssue": "Closing...",
  "taskDetail.reopeningIssue": "Reopening...",
  "taskDetail.removeFromProject": "Remove from project",
  "taskDetail.deleteIssueOnGitHub": "Delete issue on GitHub",
  "taskDetail.deleteIssueConfirm": 'Permanently delete issue #{number} ("{title}") on GitHub? This cannot be undone.',
  "taskDetail.badgeOpen": "Open",
  "taskDetail.badgeClosed": "Closed",
  "taskDetail.badgeMerged": "Merged",
  "taskDetail.badgeDraft": "Draft",
  "taskDetail.loading": "Loading issue details...",
  "taskDetail.loadError": "Failed to load issue details.",
  "taskDetail.commentError": "Failed to post comment.",
  "taskDetail.stateError": "Failed to update issue state.",
  "taskDetail.deleteError": "Failed to delete issue on GitHub.",
  "taskDetail.openOnGitHub": "Open on GitHub",
  "taskDetail.close": "Close",
  "taskDetail.labels": "Labels",
  "taskDetail.assignees": "Assignees",
  "taskDetail.status": "Status",
  "taskDetail.repository": "Repository",
  // AgentActionMenu
  "agentMenu.taskTriggerTooltip": "Launch agent for this task",
  "agentMenu.columnTriggerTooltip": 'Launch agent for column "{column}"',
  "agentMenu.taskHeader": "Agent Actions",
  "agentMenu.columnHeader": "{column}",
  "agentMenu.columnTaskCount": "{count} tasks",
  "agentMenu.columnTaskCountSingular": "1 task",
  "agentMenu.askAgent": "Ask agent",
  "agentMenu.askAgentDesc": "Open chat prefilled with task context",
  "agentMenu.createPlan": "Create implementation plan",
  "agentMenu.createPlanDesc": "Define steps, edge cases, and verification",
  "agentMenu.workNewBranch": "Work on a new branch",
  "agentMenu.workNewBranchDesc": "Create a branch, implement, and test",
  "agentMenu.assignProjectManager": "Assign / refine with project-manager",
  "agentMenu.assignProjectManagerDesc": "Triage scope, acceptance criteria, and status",
  "agentMenu.breakSubtasks": "Break into subtasks",
  "agentMenu.breakSubtasksDesc": "Split into actionable, independent items",
  "agentMenu.reviewPr": "Review PR",
  "agentMenu.reviewPrDesc": "Inspect diff, risks, tests, and feedback",
  "agentMenu.investigateCode": "Investigate in code",
  "agentMenu.investigateCodeDesc": "Locate relevant files and root cause",
  "agentMenu.runParallelSubagents": "Run tasks in parallel with subagents",
  "agentMenu.runParallelSubagentsDesc": "Spawn isolated subagents and branches for this column",
  "agentMenu.planPrioritizeColumn": "Plan & prioritize column",
  "agentMenu.planPrioritizeColumnDesc": "Order tasks by impact, dependencies, and risk",
  "agentMenu.summarizeColumn": "Summarize column status",
  "agentMenu.summarizeColumnDesc": "Highlight progress, blockers, and next actions",
  "agentMenu.askColumn": "Ask about this column",
  "agentMenu.askColumnDesc": "Open chat prefilled with all column tasks"
}, _t = {
  // App header & global messages
  "app.title": "GitHub Projects",
  "app.noProjectsFound": "No se encontraron proyectos",
  "app.noTasksFound": "No se encontraron tareas.",
  "app.backendError": "No se pudo conectar con el backend de GitHub Projects.",
  "app.moveTaskError": "Error al mover la tarea: {error}",
  "app.deleteTaskError": "Error al eliminar la tarea: {error}",
  "app.ownerTooltip": "Propietario",
  "app.projectNumberTooltip": "Número de proyecto",
  "app.totalTasksTooltip": "Total de tareas en el proyecto",
  "app.openProjectOnGitHub": "Abrir proyecto en GitHub",
  "app.tabBoard": "Tablero",
  "app.tabTable": "Tabla de issues",
  "app.searchPlaceholder": "Buscar tareas...",
  "app.visibleColumnsTooltip": "Columnas visibles",
  "app.columns1": "1 Columna",
  "app.columns2": "2 Columnas",
  "app.columns3": "3 Columnas",
  "app.columns4": "4 Columnas",
  "app.columnsAll": "Todas",
  "app.newTask": "Nueva tarea",
  "app.refreshTasks": "Actualizar tareas",
  // KanbanBoard
  "kanban.prevColumn": "Columna anterior",
  "kanban.nextColumn": "Siguiente columna",
  "kanban.columnOf": "Columna {current} de {total}",
  "kanban.addTaskInColumn": "Agregar tarea en {column}",
  "kanban.emptyColumn": "Sin tareas en esta columna",
  "kanban.createTaskHere": "+ Crear tarea aquí",
  "kanban.noStatus": "Sin estado",
  "kanban.dropHere": "Soltar tarea aquí",
  "kanban.addColumn": "Nueva columna",
  "kanban.newColumnPlaceholder": "Nombre de la columna...",
  "kanban.columnColor": "Color",
  "kanban.saveColumn": "Guardar",
  "kanban.renameColumn": "Renombrar columna",
  "kanban.columnCreateError": "Error al crear la columna: {error}",
  "kanban.columnRenameError": "Error al renombrar la columna: {error}",
  "kanban.duplicateColumn": "Ya existe una columna con ese nombre.",
  "kanban.columnOptions": "Opciones de columna",
  "kanban.changeColor": "Cambiar color",
  "kanban.hideColumn": "Ocultar columna",
  "kanban.hiddenColumns": "Ocultas ({count}):",
  "kanban.showAllColumns": "Mostrar todas",
  "kanban.deleteColumn": "Eliminar columna",
  "kanban.deleteColumnConfirm": '¿Eliminar la columna "{column}" de este GitHub Project? Las tareas en ella perderán su estado.',
  "kanban.columnColorError": "Error al cambiar el color de la columna: {error}",
  "kanban.columnReorderError": "Error al reordenar las columnas: {error}",
  "kanban.columnDeleteError": "Error al eliminar la columna: {error}",
  // TableView
  "table.emptyFilter": "No se encontraron tareas con los filtros actuales.",
  "table.headerTitle": "Título",
  "table.headerStatus": "Estado",
  "table.headerRepository": "Repositorio",
  "table.headerActions": "Acciones",
  "table.openOnGitHub": "Abrir en GitHub",
  "table.complete": "Completar",
  "table.deleteConfirm": '¿Eliminar la tarea "{title}"?',
  "table.deleteTask": "Eliminar tarea",
  // CreateTaskModal
  "createModal.title": "Nueva tarea en GitHub Project",
  "createModal.titleLabel": "Título de la tarea *",
  "createModal.titlePlaceholder": "Ej: [FEAT-101] Implementar filtro por milestone",
  "createModal.bodyLabel": "Descripción (opcional)",
  "createModal.bodyPlaceholder": "Criterios de aceptación, contexto o detalles de la tarea...",
  "createModal.statusLabel": "Columna / Estado inicial",
  "createModal.cancel": "Cancelar",
  "createModal.creating": "Creando...",
  "createModal.create": "Crear tarea",
  "createModal.errorFallback": "Error al crear la tarea en GitHub Projects.",
  // TaskCard
  "taskCard.draft": "BORRADOR",
  "taskCard.openOnGitHub": "Abrir en GitHub",
  "taskCard.moveToAnotherStatus": "Mover a otro estado",
  "taskCard.moveTaskTo": "Mover tarea a:",
  "taskCard.completeTask": "Completar tarea",
  "taskCard.deleteConfirm": '¿Quitar la tarea "{title}" del proyecto?',
  "taskCard.removeFromProject": "Quitar del proyecto",
  // TaskDetailModal
  "taskDetail.noDescription": "Sin descripción.",
  "taskDetail.description": "Descripción",
  "taskDetail.comments": "Comentarios",
  "taskDetail.noComments": "Aún no hay comentarios.",
  "taskDetail.addCommentPlaceholder": "Agregar un comentario...",
  "taskDetail.comment": "Comentar",
  "taskDetail.posting": "Publicando...",
  "taskDetail.closeIssue": "Cerrar issue",
  "taskDetail.reopenIssue": "Reabrir issue",
  "taskDetail.closingIssue": "Cerrando...",
  "taskDetail.reopeningIssue": "Reabriendo...",
  "taskDetail.removeFromProject": "Quitar del proyecto",
  "taskDetail.deleteIssueOnGitHub": "Eliminar issue en GitHub",
  "taskDetail.deleteIssueConfirm": '¿Eliminar permanentemente el issue #{number} ("{title}") en GitHub? Esta acción no se puede deshacer.',
  "taskDetail.badgeOpen": "Abierto",
  "taskDetail.badgeClosed": "Cerrado",
  "taskDetail.badgeMerged": "Fusionado",
  "taskDetail.badgeDraft": "Borrador",
  "taskDetail.loading": "Cargando detalles del issue...",
  "taskDetail.loadError": "Error al cargar los detalles del issue.",
  "taskDetail.commentError": "Error al publicar el comentario.",
  "taskDetail.stateError": "Error al actualizar el estado del issue.",
  "taskDetail.deleteError": "Error al eliminar el issue en GitHub.",
  "taskDetail.openOnGitHub": "Abrir en GitHub",
  "taskDetail.close": "Cerrar",
  "taskDetail.labels": "Etiquetas",
  "taskDetail.assignees": "Asignados",
  "taskDetail.status": "Estado",
  "taskDetail.repository": "Repositorio",
  // AgentActionMenu
  "agentMenu.taskTriggerTooltip": "Lanzar agente para esta tarea",
  "agentMenu.columnTriggerTooltip": 'Lanzar agente para la columna "{column}"',
  "agentMenu.taskHeader": "Acciones del agente",
  "agentMenu.columnHeader": "{column}",
  "agentMenu.columnTaskCount": "{count} tareas",
  "agentMenu.columnTaskCountSingular": "1 tarea",
  "agentMenu.askAgent": "Preguntar al agente",
  "agentMenu.askAgentDesc": "Abrir chat precargado con el contexto de la tarea",
  "agentMenu.createPlan": "Crear plan de implementación",
  "agentMenu.createPlanDesc": "Definir pasos, casos borde y verificación",
  "agentMenu.workNewBranch": "Trabajar en una nueva rama",
  "agentMenu.workNewBranchDesc": "Crear una rama, implementar y probar",
  "agentMenu.assignProjectManager": "Asignar / refinar con project-manager",
  "agentMenu.assignProjectManagerDesc": "Triar alcance, criterios de aceptación y estado",
  "agentMenu.breakSubtasks": "Dividir en subtareas",
  "agentMenu.breakSubtasksDesc": "Separar en elementos accionables e independientes",
  "agentMenu.reviewPr": "Revisar PR",
  "agentMenu.reviewPrDesc": "Inspeccionar diff, riesgos, pruebas y comentarios",
  "agentMenu.investigateCode": "Investigar en el código",
  "agentMenu.investigateCodeDesc": "Ubicar archivos relevantes y causa raíz",
  "agentMenu.runParallelSubagents": "Ejecutar tareas en paralelo con subagentes",
  "agentMenu.runParallelSubagentsDesc": "Lanzar subagentes y ramas aisladas para esta columna",
  "agentMenu.planPrioritizeColumn": "Planificar y priorizar columna",
  "agentMenu.planPrioritizeColumnDesc": "Ordenar tareas por impacto, dependencias y riesgo",
  "agentMenu.summarizeColumn": "Resumir estado de la columna",
  "agentMenu.summarizeColumnDesc": "Destacar progreso, bloqueos y próximos pasos",
  "agentMenu.askColumn": "Preguntar sobre esta columna",
  "agentMenu.askColumnDesc": "Abrir chat precargado con todas las tareas de la columna"
}, Ot = {
  // App header & global messages
  "app.title": "GitHub Projects",
  "app.noProjectsFound": "Nenhum projeto encontrado",
  "app.noTasksFound": "Nenhuma tarefa encontrada.",
  "app.backendError": "Falha ao conectar com o backend do GitHub Projects.",
  "app.moveTaskError": "Falha ao mover tarefa: {error}",
  "app.deleteTaskError": "Falha ao excluir tarefa: {error}",
  "app.ownerTooltip": "Proprietário",
  "app.projectNumberTooltip": "Número do projeto",
  "app.totalTasksTooltip": "Total de tarefas no projeto",
  "app.openProjectOnGitHub": "Abrir projeto no GitHub",
  "app.tabBoard": "Quadro",
  "app.tabTable": "Tabela de issues",
  "app.searchPlaceholder": "Buscar tarefas...",
  "app.visibleColumnsTooltip": "Colunas visíveis",
  "app.columns1": "1 Coluna",
  "app.columns2": "2 Colunas",
  "app.columns3": "3 Colunas",
  "app.columns4": "4 Colunas",
  "app.columnsAll": "Todas",
  "app.newTask": "Nova Tarefa",
  "app.refreshTasks": "Atualizar tarefas",
  // KanbanBoard
  "kanban.prevColumn": "Coluna anterior",
  "kanban.nextColumn": "Próxima coluna",
  "kanban.columnOf": "Coluna {current} de {total}",
  "kanban.addTaskInColumn": "Adicionar tarefa em {column}",
  "kanban.emptyColumn": "Sem tarefas nesta coluna",
  "kanban.createTaskHere": "+ Criar tarefa aqui",
  "kanban.noStatus": "Sem status",
  "kanban.dropHere": "Soltar tarefa aqui",
  "kanban.addColumn": "Nova coluna",
  "kanban.newColumnPlaceholder": "Nome da coluna...",
  "kanban.columnColor": "Cor",
  "kanban.saveColumn": "Salvar",
  "kanban.renameColumn": "Renomear coluna",
  "kanban.columnCreateError": "Falha ao criar coluna: {error}",
  "kanban.columnRenameError": "Falha ao renomear coluna: {error}",
  "kanban.duplicateColumn": "Já existe uma coluna com esse nome.",
  "kanban.columnOptions": "Opções da coluna",
  "kanban.changeColor": "Alterar cor",
  "kanban.hideColumn": "Ocultar coluna",
  "kanban.hiddenColumns": "Ocultas ({count}):",
  "kanban.showAllColumns": "Mostrar todas",
  "kanban.deleteColumn": "Excluir coluna",
  "kanban.deleteColumnConfirm": 'Excluir a coluna "{column}" deste GitHub Project? As tarefas nela ficarão sem status.',
  "kanban.columnColorError": "Falha ao alterar cor da coluna: {error}",
  "kanban.columnReorderError": "Falha ao reordenar colunas: {error}",
  "kanban.columnDeleteError": "Falha ao excluir coluna: {error}",
  // TableView
  "table.emptyFilter": "Nenhuma tarefa encontrada com os filtros atuais.",
  "table.headerTitle": "Título",
  "table.headerStatus": "Status",
  "table.headerRepository": "Repositório",
  "table.headerActions": "Ações",
  "table.openOnGitHub": "Abrir no GitHub",
  "table.complete": "Concluir",
  "table.deleteConfirm": 'Deseja excluir a tarefa "{title}"?',
  "table.deleteTask": "Excluir tarefa",
  // CreateTaskModal
  "createModal.title": "Nova Tarefa no GitHub Project",
  "createModal.titleLabel": "Título da Tarefa *",
  "createModal.titlePlaceholder": "Ex: [FEAT-101] Implementar filtro por milestone",
  "createModal.bodyLabel": "Descrição (opcional)",
  "createModal.bodyPlaceholder": "Critérios de aceitação, contexto ou detalhes da task...",
  "createModal.statusLabel": "Coluna / Status Inicial",
  "createModal.cancel": "Cancelar",
  "createModal.creating": "Criando...",
  "createModal.create": "Criar Tarefa",
  "createModal.errorFallback": "Erro ao criar tarefa no GitHub Projects.",
  // TaskCard
  "taskCard.draft": "RASCUNHO",
  "taskCard.openOnGitHub": "Abrir no GitHub",
  "taskCard.moveToAnotherStatus": "Mover para outro status",
  "taskCard.moveTaskTo": "Mover tarefa para:",
  "taskCard.completeTask": "Concluir tarefa",
  "taskCard.deleteConfirm": 'Deseja realmente remover a tarefa "{title}" do projeto?',
  "taskCard.removeFromProject": "Remover do projeto",
  // TaskDetailModal
  "taskDetail.noDescription": "Sem descrição.",
  "taskDetail.description": "Descrição",
  "taskDetail.comments": "Comentários",
  "taskDetail.noComments": "Nenhum comentário ainda.",
  "taskDetail.addCommentPlaceholder": "Adicionar um comentário...",
  "taskDetail.comment": "Comentar",
  "taskDetail.posting": "Publicando...",
  "taskDetail.closeIssue": "Fechar issue",
  "taskDetail.reopenIssue": "Reabrir issue",
  "taskDetail.closingIssue": "Fechando...",
  "taskDetail.reopeningIssue": "Reabrindo...",
  "taskDetail.removeFromProject": "Remover do projeto",
  "taskDetail.deleteIssueOnGitHub": "Excluir issue no GitHub",
  "taskDetail.deleteIssueConfirm": 'Excluir permanentemente a issue #{number} ("{title}") no GitHub? Esta ação não pode ser desfeita.',
  "taskDetail.badgeOpen": "Aberta",
  "taskDetail.badgeClosed": "Fechada",
  "taskDetail.badgeMerged": "Mesclada",
  "taskDetail.badgeDraft": "Rascunho",
  "taskDetail.loading": "Carregando detalhes da issue...",
  "taskDetail.loadError": "Falha ao carregar detalhes da issue.",
  "taskDetail.commentError": "Falha ao publicar comentário.",
  "taskDetail.stateError": "Falha ao atualizar estado da issue.",
  "taskDetail.deleteError": "Falha ao excluir issue no GitHub.",
  "taskDetail.openOnGitHub": "Abrir no GitHub",
  "taskDetail.close": "Fechar",
  "taskDetail.labels": "Rótulos",
  "taskDetail.assignees": "Responsáveis",
  "taskDetail.status": "Status",
  "taskDetail.repository": "Repositório",
  // AgentActionMenu
  "agentMenu.taskTriggerTooltip": "Acionar agente para esta tarefa",
  "agentMenu.columnTriggerTooltip": 'Acionar agente para a coluna "{column}"',
  "agentMenu.taskHeader": "Ações do agente",
  "agentMenu.columnHeader": "{column}",
  "agentMenu.columnTaskCount": "{count} tarefas",
  "agentMenu.columnTaskCountSingular": "1 tarefa",
  "agentMenu.askAgent": "Perguntar ao agente",
  "agentMenu.askAgentDesc": "Abrir chat preenchido com o contexto da tarefa",
  "agentMenu.createPlan": "Criar plano de implementação",
  "agentMenu.createPlanDesc": "Definir etapas, casos de borda e verificação",
  "agentMenu.workNewBranch": "Trabalhar em uma nova branch",
  "agentMenu.workNewBranchDesc": "Criar uma branch, implementar e testar",
  "agentMenu.assignProjectManager": "Atribuir / refinar com project-manager",
  "agentMenu.assignProjectManagerDesc": "Triar escopo, critérios de aceitação e status",
  "agentMenu.breakSubtasks": "Quebrar em subtarefas",
  "agentMenu.breakSubtasksDesc": "Dividir em itens acionáveis e independentes",
  "agentMenu.reviewPr": "Revisar PR",
  "agentMenu.reviewPrDesc": "Inspecionar diff, riscos, testes e feedback",
  "agentMenu.investigateCode": "Investigar no código",
  "agentMenu.investigateCodeDesc": "Localizar arquivos relevantes e causa raiz",
  "agentMenu.runParallelSubagents": "Executar tarefas em paralelo com subagentes",
  "agentMenu.runParallelSubagentsDesc": "Acionar subagentes e branches isoladas para esta coluna",
  "agentMenu.planPrioritizeColumn": "Planejar e priorizar coluna",
  "agentMenu.planPrioritizeColumnDesc": "Ordenar tarefas por impacto, dependências e risco",
  "agentMenu.summarizeColumn": "Resumir status da coluna",
  "agentMenu.summarizeColumnDesc": "Destacar progresso, bloqueios e próximos passos",
  "agentMenu.askColumn": "Perguntar sobre esta coluna",
  "agentMenu.askColumnDesc": "Abrir chat preenchido com todas as tarefas da coluna"
}, Ye = {
  en: Lt,
  es: _t,
  "pt-BR": Ot
};
function mt(e) {
  let s = e;
  if (s === void 0)
    try {
      s = Rt();
    } catch {
      s = "en";
    }
  const n = (s || "").trim().toLowerCase();
  return n.startsWith("pt") ? "pt-BR" : n.startsWith("es") ? "es" : "en";
}
function F(e, s, n) {
  const l = n ?? mt();
  let i = (Ye[l] || Ye.en)[e] ?? Ye.en[e] ?? e;
  if (s)
    for (const [x, v] of Object.entries(s))
      i = i.replace(new RegExp(`\\{${x}\\}`, "g"), String(v));
  return i;
}
function Pe() {
  const e = zt(), s = le(() => mt(), [e]), n = le(() => (l, b) => F(l, b, s), [s]);
  return { locale: s, t: n };
}
const De = 8;
function _e({
  isOpen: e,
  anchorRef: s,
  onClose: n,
  children: l,
  className: b = "",
  align: i = "right",
  preferredPlacement: x = "bottom",
  offset: v = 6,
  minWidth: d = 180,
  width: C,
  role: N
}) {
  const S = $e(null), [j, M] = f(null);
  return ht(() => {
    if (!e) {
      M(null);
      return;
    }
    const z = () => {
      const W = s.current, E = S.current;
      if (!W) return;
      const k = W.getBoundingClientRect(), P = E == null ? void 0 : E.getBoundingClientRect(), g = C ?? Math.max((P == null ? void 0 : P.width) || 0, d), _ = (P == null ? void 0 : P.height) || 0, J = window.innerHeight - k.bottom - v - De, D = k.top - v - De;
      let B = x === "top";
      x === "bottom" && _ > 0 && J < _ && D > J ? B = !0 : x === "top" && _ > 0 && D < _ && J > D && (B = !1);
      let Q = B ? k.top - _ - v : k.bottom + v;
      if (_ > 0) {
        const Y = Math.max(De, window.innerHeight - _ - De);
        Q = Math.min(Math.max(De, Q), Y);
      }
      let X = i === "right" ? k.right - g : k.left;
      const oe = Math.max(De, window.innerWidth - g - De);
      X = Math.min(Math.max(De, X), oe), M({ top: Q, left: X });
    };
    z();
    const L = window.requestAnimationFrame(z);
    return () => window.cancelAnimationFrame(L);
  }, [e, s, i, x, v, d, C]), me(() => {
    if (!e) return;
    const z = (k) => {
      k.key === "Escape" && (k.stopPropagation(), n());
    }, L = (k) => {
      var g, _;
      const P = k.target;
      P && ((g = S.current) != null && g.contains(P) || (_ = s.current) != null && _.contains(P) || n());
    }, W = () => {
      n();
    }, E = (k) => {
      var g;
      const P = k.target;
      P && ((g = S.current) != null && g.contains(P)) || n();
    };
    return document.addEventListener("keydown", z), document.addEventListener("mousedown", L), window.addEventListener("resize", W), window.addEventListener("scroll", E, !0), () => {
      document.removeEventListener("keydown", z), document.removeEventListener("mousedown", L), window.removeEventListener("resize", W), window.removeEventListener("scroll", E, !0);
    };
  }, [e, s, n]), !e || typeof document > "u" ? null : tt(
    /* @__PURE__ */ t(
      "div",
      {
        ref: S,
        role: N,
        onClick: (z) => z.stopPropagation(),
        onMouseDown: (z) => z.stopPropagation(),
        style: {
          position: "fixed",
          top: j ? `${j.top}px` : "-9999px",
          left: j ? `${j.left}px` : "-9999px",
          zIndex: 9999,
          ...C !== void 0 ? { width: `${C}px` } : { minWidth: `${d}px` },
          backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
          borderColor: "var(--border)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
          visibility: j ? "visible" : "hidden"
        },
        className: `border border-border rounded-lg overflow-hidden text-xs ${b}`,
        children: l
      }
    ),
    document.body
  );
}
function We({
  isOpen: e,
  title: s,
  description: n,
  confirmLabel: l = "Confirmar",
  cancelLabel: b = "Cancelar",
  destructive: i = !1,
  onConfirm: x,
  onCancel: v
}) {
  return me(() => {
    if (!e) return;
    const d = (C) => {
      C.key === "Escape" && (C.stopPropagation(), v());
    };
    return document.addEventListener("keydown", d), () => document.removeEventListener("keydown", d);
  }, [e, v]), !e || typeof document > "u" ? null : tt(
    /* @__PURE__ */ t(
      "div",
      {
        style: { zIndex: 9995 },
        className: "fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4",
        onClick: (d) => {
          d.stopPropagation(), v();
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "confirm-dialog-title",
        children: /* @__PURE__ */ o(
          "div",
          {
            style: {
              backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
              boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)"
            },
            className: "w-full max-w-sm rounded-xl border border-border overflow-hidden text-text",
            onClick: (d) => d.stopPropagation(),
            children: [
              /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
                /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
                  i && /* @__PURE__ */ t(et, { size: 15, className: "text-red-400 shrink-0" }),
                  /* @__PURE__ */ t("h3", { id: "confirm-dialog-title", className: "text-sm font-semibold text-text", children: s })
                ] }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (d) => {
                      d.stopPropagation(), v();
                    },
                    className: "text-muted hover:text-text p-1 rounded-md hover:bg-border transition-colors",
                    "aria-label": "Fechar",
                    children: /* @__PURE__ */ t(Fe, { size: 14 })
                  }
                )
              ] }),
              n && /* @__PURE__ */ t("div", { className: "px-4 py-3 text-xs text-muted leading-relaxed break-words", children: n }),
              /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-2 px-4 py-3 border-t border-border/60", children: [
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (d) => {
                      d.stopPropagation(), v();
                    },
                    className: "px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-muted hover:text-text hover:bg-border/50 transition-colors",
                    children: b
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: x,
                    className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${i ? "bg-red-600 hover:bg-red-500 text-white" : "bg-accent text-accent-text hover:opacity-90"}`,
                    children: l
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Ft = 180;
function Bt({
  task: e,
  statusOptions: s,
  onMoveStatus: n,
  onDelete: l,
  onSelectTask: b,
  extraActions: i,
  dropPosition: x,
  onCardDragOver: v,
  onCardDrop: d
}) {
  const { t: C } = Pe(), [N, S] = f(!1), [j, M] = f(!1), [z, L] = f(!1), W = $e(null), E = Ue(e.status), k = at(s), P = ge(e.title), g = (D) => {
    D.stopPropagation(), S((B) => !B);
  };
  return /* @__PURE__ */ o(
    "div",
    {
      draggable: !0,
      onDragStart: (D) => {
        L(!0), S(!1), D.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ taskId: e.id, currentStatus: e.status })
        ), D.dataTransfer.effectAllowed = "move";
      },
      onDragEnd: () => {
        L(!1);
      },
      onDragOver: (D) => v == null ? void 0 : v(D, e),
      onDrop: (D) => d == null ? void 0 : d(D, e),
      onClick: () => b == null ? void 0 : b(e),
      style: {
        boxShadow: x === "before" ? "inset 0 2px 0 0 var(--accent)" : x === "after" ? "inset 0 -2px 0 0 var(--accent)" : void 0
      },
      className: `group relative flex flex-col gap-1.5 p-2.5 rounded-lg bg-bg border border-border hover:border-border-strong hover:shadow-md transition-all overflow-hidden ${b ? "cursor-pointer" : ""} ${z ? "opacity-50" : ""}`,
      children: [
        /* @__PURE__ */ o("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
          /* @__PURE__ */ t("span", { className: "text-xs font-semibold leading-snug line-clamp-2 text-text min-w-0 flex-1 break-words", children: ge(e.title) }),
          (i || e.url) && /* @__PURE__ */ o(
            "div",
            {
              className: "flex items-center gap-0.5 shrink-0",
              onClick: (D) => D.stopPropagation(),
              children: [
                i,
                e.url && /* @__PURE__ */ t(
                  "a",
                  {
                    href: e.url,
                    target: "_blank",
                    rel: "noreferrer",
                    draggable: !1,
                    onClick: (D) => D.stopPropagation(),
                    className: "text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-opacity p-0.5 shrink-0",
                    title: C("taskCard.openOnGitHub"),
                    children: /* @__PURE__ */ t(Be, { size: 12 })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2 text-[11px] text-muted pt-0.5 min-w-0", children: [
          /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden", children: [
            e.number ? /* @__PURE__ */ o("span", { className: "font-mono text-muted/80 shrink-0", children: [
              "#",
              e.number
            ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] bg-border px-1.5 py-0.2 rounded font-mono font-medium shrink-0", children: C("taskCard.draft") }),
            e.repository && /* @__PURE__ */ t("span", { className: "text-muted/60 text-[10px] truncate min-w-0", children: e.repository })
          ] }),
          /* @__PURE__ */ o("div", { className: "flex items-center gap-0.5 shrink-0", onClick: (D) => D.stopPropagation(), children: [
            /* @__PURE__ */ o("div", { className: "relative", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  ref: W,
                  type: "button",
                  onClick: g,
                  className: "p-1 rounded hover:bg-border text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-all",
                  title: C("taskCard.moveToAnotherStatus"),
                  children: /* @__PURE__ */ t(ft, { size: 13 })
                }
              ),
              /* @__PURE__ */ o(
                _e,
                {
                  isOpen: N,
                  anchorRef: W,
                  onClose: () => S(!1),
                  align: "right",
                  preferredPlacement: "top",
                  offset: 4,
                  minWidth: Ft,
                  className: "py-1",
                  children: [
                    /* @__PURE__ */ t(
                      "div",
                      {
                        style: { backgroundColor: "var(--bg, #16161c)" },
                        className: "px-2.5 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/60",
                        children: C("taskCard.moveTaskTo")
                      }
                    ),
                    /* @__PURE__ */ t("div", { className: "max-h-48 overflow-y-auto py-0.5", children: s.map((D) => /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: (B) => {
                          B.stopPropagation(), S(!1), D.name !== e.status && n(e.id, D.name);
                        },
                        className: `w-full text-left px-2.5 py-1.5 hover:bg-border transition-colors truncate ${D.name === e.status ? "text-accent font-semibold" : "text-text"}`,
                        children: D.name
                      },
                      D.id
                    )) })
                  ]
                }
              )
            ] }),
            !E && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (D) => {
                  D.stopPropagation(), n(e.id, k);
                },
                title: C("taskCard.completeTask"),
                className: "opacity-0 group-hover:opacity-100 hover:text-emerald-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t(He, { size: 13 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (D) => {
                  D.stopPropagation(), M(!0);
                },
                title: C("taskCard.removeFromProject"),
                className: "opacity-0 group-hover:opacity-100 hover:text-red-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t(qe, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ t(
          We,
          {
            isOpen: j,
            title: C("taskCard.removeFromProject"),
            description: C("taskCard.deleteConfirm", { title: P }),
            destructive: !0,
            onCancel: () => M(!1),
            onConfirm: () => {
              M(!1), l(e.id);
            }
          }
        )
      ]
    }
  );
}
const Ge = [
  { id: "GRAY", hex: "#71717a", border: "rgba(113,113,122,0.32)", bg: "rgba(113,113,122,0.10)" },
  { id: "BLUE", hex: "#3b82f6", border: "rgba(59,130,246,0.32)", bg: "rgba(59,130,246,0.10)" },
  { id: "GREEN", hex: "#10b981", border: "rgba(16,185,129,0.32)", bg: "rgba(16,185,129,0.10)" },
  { id: "YELLOW", hex: "#eab308", border: "rgba(234,179,8,0.32)", bg: "rgba(234,179,8,0.10)" },
  { id: "ORANGE", hex: "#f97316", border: "rgba(249,115,22,0.32)", bg: "rgba(249,115,22,0.10)" },
  { id: "RED", hex: "#ef4444", border: "rgba(239,68,68,0.32)", bg: "rgba(239,68,68,0.10)" },
  { id: "PINK", hex: "#ec4899", border: "rgba(236,72,153,0.32)", bg: "rgba(236,72,153,0.10)" },
  { id: "PURPLE", hex: "#a855f7", border: "rgba(168,85,247,0.32)", bg: "rgba(168,85,247,0.10)" }
], qt = {
  backlog: "#71717a",
  "to do": "#eab308",
  todo: "#eab308",
  "in progress": "#3b82f6",
  execucao: "#3b82f6",
  ejecucion: "#3b82f6",
  revisao: "#a855f7",
  revision: "#a855f7",
  review: "#a855f7",
  testes: "#06b6d4",
  pruebas: "#06b6d4",
  testing: "#06b6d4",
  done: "#10b981",
  completed: "#10b981",
  hecho: "#10b981",
  completado: "#10b981",
  freeze: "#64748b"
};
function Ut({
  tasks: e,
  statusOptions: s,
  columnCount: n,
  activeColIndex: l,
  onColIndexChange: b,
  onMoveStatus: i,
  onReorderTask: x,
  onDelete: v,
  onOpenCreate: d,
  onCreateColumn: C,
  onRenameColumn: N,
  onChangeColumnColor: S,
  onReorderColumns: j,
  onDeleteColumn: M,
  hiddenColumns: z = [],
  onToggleHideColumn: L,
  onShowAllColumns: W,
  onSelectTask: E,
  extraCardActions: k,
  renderColumnHeaderActions: P
}) {
  const { t: g } = Pe(), _ = dt(), [J, D] = f(null), [B, Q] = f(null), [X, oe] = f(null), [Y, he] = f(null), [fe, Ce] = f(!1), [pe, ee] = f(""), [se, xe] = f("BLUE"), [q, ie] = f(!1), [we, ve] = f(null), [Ne, ke] = f(""), [ye, Ee] = f(!1), [U, ce] = f(null), Me = $e(null), [V, de] = f(null), be = $e(null), [te, h] = f(null), I = (a, m, y) => {
    oe(m), ce(null), de(null), a.dataTransfer.setData(
      "text/plain",
      JSON.stringify({ kind: "column", optionId: m, colName: y })
    ), a.dataTransfer.effectAllowed = "move";
  }, ae = () => {
    oe(null), he(null);
  }, O = (a, m, y) => {
    if (a.preventDefault(), a.dataTransfer.dropEffect = "move", X && y && X !== y) {
      const G = a.currentTarget.getBoundingClientRect(), K = a.clientX < G.left + G.width / 2 ? "left" : "right";
      he(
        (H) => (H == null ? void 0 : H.optionId) === y && H.side === K ? H : { optionId: y, side: K }
      );
      return;
    }
    !X && J !== m && D(m);
  }, Ke = (a, m) => {
    a.currentTarget.contains(a.relatedTarget) || (D((y) => y === m ? null : y), Q(null), he(null));
  }, Je = (a, m, y) => {
    if (X) return;
    a.preventDefault(), a.stopPropagation(), a.dataTransfer.dropEffect = "move", J !== y && D(y);
    const G = a.currentTarget.getBoundingClientRect(), K = a.clientY < G.top + G.height / 2 ? "before" : "after";
    Q(
      (H) => (H == null ? void 0 : H.taskId) === m.id && H.position === K ? H : { taskId: m.id, position: K }
    );
  }, Qe = (a, m, y) => {
    if (X) return;
    a.preventDefault(), a.stopPropagation();
    const G = a.currentTarget.getBoundingClientRect(), K = a.clientY < G.top + G.height / 2 ? "before" : "after";
    D(null), Q(null);
    const H = a.dataTransfer.getData("text/plain");
    if (H)
      try {
        const re = JSON.parse(H);
        if (re.kind === "column" || !re.taskId || re.taskId === m.id) return;
        x ? x(re.taskId, y, m.id, K) : re.currentStatus !== y && i(re.taskId, y);
      } catch {
      }
  }, Xe = (a, m, y) => {
    a.preventDefault();
    const G = (Y == null ? void 0 : Y.side) ?? "right";
    D(null), Q(null), he(null), oe(null);
    const K = a.dataTransfer.getData("text/plain");
    if (K)
      try {
        const H = JSON.parse(K);
        if (H.kind === "column") {
          if (!H.optionId || !y || H.optionId === y || !j) return;
          const Te = s.map((je) => je.id).filter(Boolean).filter((je) => je !== H.optionId), ze = Te.indexOf(y);
          if (ze === -1) return;
          const $ = G === "left" ? ze : ze + 1, ne = [
            ...Te.slice(0, $),
            H.optionId,
            ...Te.slice($)
          ];
          j(ne);
          return;
        }
        if (!H.taskId) return;
        x ? x(H.taskId, m) : H.currentStatus !== m && i(H.taskId, m);
      } catch {
      }
  }, Ae = le(() => {
    const a = /* @__PURE__ */ new Map();
    return s.forEach(
      (m) => a.set(m.name, { optionId: m.id, color: m.color, items: [] })
    ), e.forEach((m) => {
      const y = m.status || g("kanban.noStatus");
      a.has(y) || a.set(y, { items: [] }), a.get(y).items.push(m);
    }), Array.from(a.entries()).map(([m, y]) => ({
      name: m,
      optionId: y.optionId,
      color: y.color,
      items: y.items,
      count: y.items.length
    }));
  }, [e, s, g]), Ie = le(() => new Set(z), [z]), ue = le(
    () => Ae.filter((a) => !Ie.has(a.name)),
    [Ae, Ie]
  ), r = le(
    () => Ae.filter((a) => Ie.has(a.name)),
    [Ae, Ie]
  ), c = le(() => {
    if (ue.length === 0) return [];
    if (n === "all") return ue;
    const a = Math.max(1, parseInt(n, 10) || 1), m = Math.min(l, Math.max(0, ue.length - a));
    return ue.slice(m, m + a);
  }, [ue, n, l]), u = l > 0, T = n !== "all" && l + (parseInt(n, 10) || 1) < ue.length, p = (a, m) => {
    if (m) {
      const G = Ge.find((K) => K.id === m.toUpperCase());
      if (G) return { hex: G.hex, border: G.border };
    }
    const y = a.toLowerCase();
    for (const [G, K] of Object.entries(qt))
      if (y.includes(G)) return { hex: K, border: "var(--border)" };
    return { hex: "#71717a", border: "var(--border)" };
  }, w = async (a) => {
    a.preventDefault();
    const m = pe.trim();
    if (!(!m || !C)) {
      if (s.some((y) => y.name.trim().toLowerCase() === m.toLowerCase())) {
        _(g("kanban.duplicateColumn"), { type: "error" });
        return;
      }
      ie(!0);
      try {
        await C(m, se), ee(""), Ce(!1);
      } finally {
        ie(!1);
      }
    }
  }, A = (a, m) => {
    ve(a), ke(m);
  }, R = () => {
    ve(null), ke("");
  }, Z = async (a, m) => {
    const y = Ne.trim();
    if (!y || y === m || !N) {
      R();
      return;
    }
    if (s.some(
      (G) => G.id !== a && G.name.trim().toLowerCase() === y.toLowerCase()
    )) {
      _(g("kanban.duplicateColumn"), { type: "error" });
      return;
    }
    Ee(!0);
    try {
      await N(a, m, y), R();
    } finally {
      Ee(!1);
    }
  };
  return /* @__PURE__ */ o("div", { className: "flex flex-col gap-3 h-full", children: [
    r.length > 0 && L && /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 flex-wrap px-1 text-[11px] text-muted select-none", children: [
      /* @__PURE__ */ t(rt, { size: 12, className: "shrink-0" }),
      /* @__PURE__ */ t("span", { className: "font-medium", children: g("kanban.hiddenColumns", { count: r.length }) }),
      r.map((a) => /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => L(a.name),
          className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border bg-bg hover:border-accent text-text transition-colors",
          children: [
            /* @__PURE__ */ t(xt, { size: 10 }),
            /* @__PURE__ */ t("span", { children: a.name }),
            /* @__PURE__ */ o("span", { className: "text-muted", children: [
              "(",
              a.count,
              ")"
            ] })
          ]
        },
        a.name
      )),
      W && r.length > 1 && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: W,
          className: "text-accent hover:underline font-medium ml-1",
          children: g("kanban.showAllColumns")
        }
      )
    ] }),
    n !== "all" && ue.length > 1 && /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-1 select-none", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !u,
            onClick: () => b(Math.max(0, l - 1)),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: g("kanban.prevColumn"),
            children: /* @__PURE__ */ t(vt, { size: 14 })
          }
        ),
        /* @__PURE__ */ t("span", { className: "text-xs text-muted font-medium", children: g("kanban.columnOf", { current: l + 1, total: ue.length }) }),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !T,
            onClick: () => b(l + 1),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: g("kanban.nextColumn"),
            children: /* @__PURE__ */ t(kt, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "hidden sm:flex items-center gap-1 overflow-x-auto max-w-[60%] py-0.5", children: ue.map((a, m) => /* @__PURE__ */ o(
        "button",
        {
          onClick: () => b(m),
          className: `px-2 py-0.5 rounded text-[10px] font-semibold transition-all whitespace-nowrap ${m === l ? "bg-accent text-accent-text" : "bg-surface border border-border text-muted hover:text-text"}`,
          children: [
            a.name,
            " (",
            a.count,
            ")"
          ]
        },
        a.name
      )) })
    ] }),
    /* @__PURE__ */ o("div", { className: "flex items-start gap-3 flex-1 overflow-x-auto pb-4", children: [
      c.map((a) => {
        const m = p(a.name, a.color), y = n === "1", G = J === a.name, K = !!(a.optionId && we === a.optionId), H = !!(a.optionId && N), re = !!(a.optionId && S), Te = !!(a.optionId && j && !K), ze = a.optionId && (Y == null ? void 0 : Y.optionId) === a.optionId ? Y.side : null;
        return /* @__PURE__ */ o(
          "div",
          {
            onDragOver: ($) => O($, a.name, a.optionId),
            onDragLeave: ($) => Ke($, a.name),
            onDrop: ($) => Xe($, a.name, a.optionId),
            style: {
              borderColor: G ? "var(--accent)" : m.border,
              boxShadow: ze === "left" ? "-3px 0 0 0 var(--accent)" : ze === "right" ? "3px 0 0 0 var(--accent)" : void 0,
              opacity: a.optionId && X === a.optionId ? 0.5 : 1
            },
            className: `flex flex-col rounded-xl border overflow-hidden shadow-xs flex-shrink-0 transition-all ${G ? "bg-accent/10 ring-1 ring-accent/40" : "bg-surface/90"} ${y ? "w-full min-w-0" : "w-[250px] sm:w-[272px]"}`,
            children: [
              /* @__PURE__ */ o(
                "div",
                {
                  draggable: Te,
                  onDragStart: ($) => Te && a.optionId && I($, a.optionId, a.name),
                  onDragEnd: ae,
                  className: `group/col flex items-center justify-between gap-1.5 px-3 py-2 border-b border-border bg-bg/50 select-none ${Te ? "cursor-grab active:cursor-grabbing" : ""}`,
                  children: [
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          disabled: !re,
                          onClick: ($) => {
                            $.stopPropagation(), !(!re || !a.optionId) && (Me.current = $.currentTarget, ce(
                              (ne) => (ne == null ? void 0 : ne.optionId) === a.optionId ? null : { optionId: a.optionId, name: a.name }
                            ));
                          },
                          title: re ? g("kanban.changeColor") : void 0,
                          style: {
                            width: "10px",
                            height: "10px",
                            borderRadius: "9999px",
                            backgroundColor: m.hex,
                            flexShrink: 0,
                            cursor: re ? "pointer" : "default"
                          },
                          className: re ? "hover:scale-125 transition-transform" : ""
                        }
                      ),
                      K && a.optionId ? /* @__PURE__ */ o("div", { className: "flex items-center gap-1 min-w-0 flex-1", children: [
                        /* @__PURE__ */ t(
                          "input",
                          {
                            type: "text",
                            autoFocus: !0,
                            value: Ne,
                            disabled: ye,
                            onChange: ($) => ke($.target.value),
                            onKeyDown: ($) => {
                              $.key === "Enter" ? ($.preventDefault(), Z(a.optionId, a.name)) : $.key === "Escape" && R();
                            },
                            className: "w-full min-w-0 bg-bg border border-accent rounded px-1.5 py-0.5 text-xs font-semibold text-text focus:outline-none"
                          }
                        ),
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            disabled: ye,
                            onClick: () => Z(a.optionId, a.name),
                            className: "p-0.5 rounded text-emerald-400 hover:bg-border shrink-0",
                            title: g("kanban.saveColumn"),
                            children: ye ? /* @__PURE__ */ t(Se, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ t(yt, { size: 12 })
                          }
                        ),
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            disabled: ye,
                            onClick: R,
                            className: "p-0.5 rounded text-muted hover:text-text hover:bg-border shrink-0",
                            title: g("createModal.cancel"),
                            children: /* @__PURE__ */ t(Fe, { size: 12 })
                          }
                        )
                      ] }) : /* @__PURE__ */ t(
                        "span",
                        {
                          onDoubleClick: () => H && a.optionId && A(a.optionId, a.name),
                          title: H ? `${a.name} (${g("kanban.renameColumn")})` : a.name,
                          className: "font-semibold text-xs tracking-tight uppercase truncate",
                          children: a.name
                        }
                      )
                    ] }),
                    !K && /* @__PURE__ */ o("div", { className: "flex items-center gap-0.5 shrink-0", children: [
                      /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded-full bg-border/80 text-[11px] font-bold text-muted", children: a.count }),
                      P == null ? void 0 : P(a.name, a.items),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: () => d(a.name),
                          className: "p-1 rounded text-muted hover:text-text hover:bg-border transition-colors",
                          title: g("kanban.addTaskInColumn", { column: a.name }),
                          children: /* @__PURE__ */ t(Le, { size: 13 })
                        }
                      ),
                      (H || L || a.optionId && M) && /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: ($) => {
                            $.stopPropagation(), be.current = $.currentTarget, de(
                              (ne) => (ne == null ? void 0 : ne.name) === a.name ? null : { optionId: a.optionId, name: a.name, color: a.color }
                            );
                          },
                          className: "p-1 rounded text-muted hover:text-text hover:bg-border transition-colors",
                          title: g("kanban.columnOptions"),
                          children: /* @__PURE__ */ t(Ct, { size: 13 })
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "flex flex-col gap-1.5 p-2 max-h-[calc(100vh-240px)] min-h-[120px] overflow-y-auto", children: a.items.length === 0 ? /* @__PURE__ */ o("div", { className: "flex flex-col items-center justify-center p-6 text-muted text-xs border border-dashed border-border/80 rounded-lg text-center", children: [
                /* @__PURE__ */ t("span", { children: g("kanban.emptyColumn") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => d(a.name),
                    className: "mt-2 text-accent hover:underline text-[11px] font-medium",
                    children: g("kanban.createTaskHere")
                  }
                )
              ] }) : a.items.map(($) => /* @__PURE__ */ t(
                Bt,
                {
                  task: $,
                  statusOptions: s,
                  onMoveStatus: i,
                  onDelete: v,
                  onSelectTask: E,
                  extraActions: k == null ? void 0 : k($),
                  dropPosition: (B == null ? void 0 : B.taskId) === $.id ? B.position : null,
                  onCardDragOver: (ne, je) => Je(ne, je, a.name),
                  onCardDrop: (ne, je) => Qe(ne, je, a.name)
                },
                $.id
              )) })
            ]
          },
          a.optionId || a.name
        );
      }),
      C && /* @__PURE__ */ t("div", { className: "flex-shrink-0 w-[230px]", children: fe ? /* @__PURE__ */ o(
        "form",
        {
          onSubmit: w,
          style: {
            backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))"
          },
          className: "flex flex-col gap-2.5 p-3 rounded-xl border border-border shadow-xs text-xs",
          children: [
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                autoFocus: !0,
                required: !0,
                disabled: q,
                placeholder: g("kanban.newColumnPlaceholder"),
                value: pe,
                onChange: (a) => ee(a.target.value),
                onKeyDown: (a) => {
                  a.key === "Escape" && (Ce(!1), ee(""));
                },
                className: "bg-bg border border-border rounded-lg px-2.5 py-1.5 text-xs text-text focus:outline-none focus:border-accent"
              }
            ),
            /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ o("span", { className: "text-[11px] text-muted", children: [
                g("kanban.columnColor"),
                ":"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: Ge.map((a) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => xe(a.id),
                  title: a.id,
                  style: {
                    width: "16px",
                    height: "16px",
                    borderRadius: "9999px",
                    backgroundColor: a.hex,
                    outline: se === a.id ? "2px solid var(--accent)" : "none",
                    outlineOffset: "2px",
                    opacity: se === a.id ? 1 : 0.72
                  },
                  className: "transition-transform hover:scale-110"
                },
                a.id
              )) })
            ] }),
            /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-1.5 pt-1", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  disabled: q,
                  onClick: () => {
                    Ce(!1), ee("");
                  },
                  className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text transition-colors",
                  children: g("createModal.cancel")
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "submit",
                  disabled: q || !pe.trim(),
                  className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-text hover:opacity-90 font-medium disabled:opacity-50",
                  children: [
                    q && /* @__PURE__ */ t(Se, { size: 12, className: "animate-spin" }),
                    /* @__PURE__ */ t("span", { children: g("kanban.saveColumn") })
                  ]
                }
              )
            ] })
          ]
        }
      ) : /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => Ce(!0),
          className: "w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-dashed border-border hover:border-accent text-muted hover:text-text bg-bg/30 hover:bg-bg/60 text-xs font-medium transition-all",
          children: [
            /* @__PURE__ */ t(Le, { size: 14 }),
            /* @__PURE__ */ t("span", { children: g("kanban.addColumn") })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ t(
      _e,
      {
        isOpen: !!U,
        anchorRef: Me,
        onClose: () => ce(null),
        align: "left",
        preferredPlacement: "bottom",
        minWidth: 172,
        className: "rounded-xl p-2.5 text-xs",
        children: U && /* @__PURE__ */ o("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t("span", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted", children: g("kanban.changeColor") }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: Ge.map((a) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              title: a.id,
              onClick: () => {
                const m = U;
                ce(null), S == null || S(m.optionId, m.name, a.id);
              },
              style: {
                width: "18px",
                height: "18px",
                borderRadius: "9999px",
                backgroundColor: a.hex
              },
              className: "hover:scale-115 transition-transform"
            },
            a.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ t(
      _e,
      {
        isOpen: !!V,
        anchorRef: be,
        onClose: () => de(null),
        align: "right",
        preferredPlacement: "bottom",
        minWidth: 196,
        className: "rounded-xl py-1 text-xs",
        children: V && /* @__PURE__ */ o("div", { className: "flex flex-col", children: [
          V.optionId && N && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = V;
                de(null), A(a.optionId, a.name);
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors",
              children: [
                /* @__PURE__ */ t(wt, { size: 12, className: "text-muted" }),
                /* @__PURE__ */ t("span", { children: g("kanban.renameColumn") })
              ]
            }
          ),
          V.optionId && S && /* @__PURE__ */ o("div", { className: "px-3 py-1.5 border-y border-border/50 my-0.5 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ t("span", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted", children: g("kanban.changeColor") }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: Ge.map((a) => {
              var m;
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  title: a.id,
                  onClick: () => {
                    const y = V;
                    de(null), S(y.optionId, y.name, a.id);
                  },
                  style: {
                    width: "15px",
                    height: "15px",
                    borderRadius: "9999px",
                    backgroundColor: a.hex,
                    outline: ((m = V.color) == null ? void 0 : m.toUpperCase()) === a.id ? "2px solid var(--accent)" : "none",
                    outlineOffset: "1px"
                  },
                  className: "hover:scale-115 transition-transform"
                },
                a.id
              );
            }) })
          ] }),
          L && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = V.name;
                de(null), L(a);
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors",
              children: [
                /* @__PURE__ */ t(rt, { size: 12, className: "text-muted" }),
                /* @__PURE__ */ t("span", { children: g("kanban.hideColumn") })
              ]
            }
          ),
          V.optionId && M && s.length > 1 && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = V;
                de(null), h({ optionId: a.optionId, name: a.name });
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-red-400 hover:bg-red-500/10 transition-colors",
              children: [
                /* @__PURE__ */ t(qe, { size: 12 }),
                /* @__PURE__ */ t("span", { children: g("kanban.deleteColumn") })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t(
      We,
      {
        isOpen: !!te,
        title: g("kanban.deleteColumn"),
        description: te ? g("kanban.deleteColumnConfirm", { column: te.name }) : "",
        confirmLabel: g("kanban.deleteColumn"),
        cancelLabel: g("createModal.cancel"),
        destructive: !0,
        onCancel: () => h(null),
        onConfirm: () => {
          te && (M == null || M(te.optionId, te.name)), h(null);
        }
      }
    )
  ] });
}
function Wt({
  tasks: e,
  statusOptions: s,
  onMoveStatus: n,
  onDelete: l,
  onSelectTask: b,
  extraRowActions: i
}) {
  const { t: x } = Pe(), [v, d] = f(null);
  if (e.length === 0)
    return /* @__PURE__ */ t("div", { className: "flex flex-col items-center justify-center p-12 text-muted text-xs border border-dashed border-border rounded-xl", children: x("table.emptyFilter") });
  const C = at(s);
  return /* @__PURE__ */ o("div", { className: "w-full bg-surface border border-border rounded-xl overflow-hidden shadow-xs text-xs flex flex-col max-h-[calc(100vh-170px)]", children: [
    /* @__PURE__ */ t("div", { className: "overflow-x-auto overflow-y-auto flex-1", children: /* @__PURE__ */ o("table", { className: "w-full text-left border-collapse", children: [
      /* @__PURE__ */ t("thead", { className: "sticky top-0 bg-surface border-b border-border z-10", children: /* @__PURE__ */ o("tr", { className: "text-muted font-semibold select-none bg-bg/80", children: [
        /* @__PURE__ */ t("th", { className: "p-3 w-1/2", children: x("table.headerTitle") }),
        /* @__PURE__ */ t("th", { className: "p-3 w-48", children: x("table.headerStatus") }),
        /* @__PURE__ */ t("th", { className: "p-3 w-40", children: x("table.headerRepository") }),
        /* @__PURE__ */ t("th", { className: "p-3 text-right w-32", children: x("table.headerActions") })
      ] }) }),
      /* @__PURE__ */ t("tbody", { className: "divide-y divide-border/60", children: e.map((N) => {
        const S = Ue(N.status);
        return /* @__PURE__ */ o("tr", { className: "hover:bg-bg/40 transition-colors group", children: [
          /* @__PURE__ */ t("td", { className: "p-3 font-medium text-text", children: /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
            S ? /* @__PURE__ */ t(He, { size: 15, className: "text-emerald-500 shrink-0" }) : /* @__PURE__ */ t(Nt, { size: 15, className: "text-muted shrink-0" }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => b == null ? void 0 : b(N),
                className: `font-semibold text-xs leading-relaxed text-left ${b ? "hover:text-accent cursor-pointer transition-colors" : ""}`,
                children: ge(N.title)
              }
            ),
            N.number && /* @__PURE__ */ o("span", { className: "font-mono text-[10px] text-muted shrink-0", children: [
              "#",
              N.number
            ] }),
            N.url && /* @__PURE__ */ t(
              "a",
              {
                href: N.url,
                target: "_blank",
                rel: "noreferrer",
                onClick: (j) => j.stopPropagation(),
                className: "text-muted hover:text-text p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0",
                title: x("table.openOnGitHub"),
                children: /* @__PURE__ */ t(Be, { size: 12 })
              }
            )
          ] }) }),
          /* @__PURE__ */ t("td", { className: "p-3", children: /* @__PURE__ */ t(
            "select",
            {
              value: N.status,
              onChange: (j) => n(N.id, j.target.value),
              className: "bg-bg border border-border rounded-lg px-2 py-1 text-[11px] text-text font-medium focus:outline-none focus:border-accent cursor-pointer max-w-[180px] truncate",
              children: s.map((j) => /* @__PURE__ */ t("option", { value: j.name, children: j.name }, j.id))
            }
          ) }),
          /* @__PURE__ */ t("td", { className: "p-3 text-muted", children: N.repository ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] truncate block max-w-[160px]", children: N.repository }) : /* @__PURE__ */ t("span", { className: "text-muted/50", children: "-" }) }),
          /* @__PURE__ */ t("td", { className: "p-3 text-right", children: /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-1.5", children: [
            i == null ? void 0 : i(N),
            !S && /* @__PURE__ */ t(
              "button",
              {
                onClick: () => n(N.id, C),
                className: "px-2.5 py-1 bg-surface border border-border hover:bg-border text-text rounded-md text-[11px] font-medium transition-all",
                children: x("table.complete")
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                onClick: () => d(N),
                className: "p-1 rounded text-muted hover:text-red-400 hover:bg-border transition-all",
                title: x("table.deleteTask"),
                children: /* @__PURE__ */ t(qe, { size: 13 })
              }
            )
          ] }) })
        ] }, N.id);
      }) })
    ] }) }),
    /* @__PURE__ */ t(
      We,
      {
        isOpen: v !== null,
        title: x("table.deleteTask"),
        description: v ? x("table.deleteConfirm", { title: ge(v.title) }) : void 0,
        destructive: !0,
        onCancel: () => d(null),
        onConfirm: () => {
          if (v) {
            const N = v.id;
            d(null), l(N);
          }
        }
      }
    )
  ] });
}
function Kt({
  isOpen: e,
  onClose: s,
  statusOptions: n,
  initialStatus: l,
  onSubmit: b
}) {
  var E;
  const { t: i } = Pe(), [x, v] = f(""), [d, C] = f(""), [N, S] = f(l || (((E = n[0]) == null ? void 0 : E.name) ?? "Todo")), [j, M] = f(!1), [z, L] = f(null);
  if (me(() => {
    if (l)
      S(l);
    else if (n.length > 0) {
      const k = n.find((P) => P.name.toLowerCase().includes("to do") || P.name.toLowerCase().includes("todo")) || n[0];
      S(k.name);
    }
  }, [l, n]), me(() => {
    const k = (P) => {
      P.key === "Escape" && e && s();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [e, s]), !e) return null;
  const W = async (k) => {
    if (k.preventDefault(), !!x.trim()) {
      M(!0), L(null);
      try {
        await b(x.trim(), d.trim(), N), v(""), C(""), s();
      } catch (P) {
        L((P == null ? void 0 : P.message) || i("createModal.errorFallback"));
      } finally {
        M(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4", children: /* @__PURE__ */ o("div", { className: "w-full max-w-md bg-surface border border-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150", children: [
    /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border bg-bg/80", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(Le, { size: 16, className: "text-accent" }),
        /* @__PURE__ */ t("span", { className: "font-semibold text-sm text-text", children: i("createModal.title") })
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          onClick: s,
          className: "text-muted hover:text-text p-1 rounded-md transition-colors",
          children: /* @__PURE__ */ t(Fe, { size: 15 })
        }
      )
    ] }),
    /* @__PURE__ */ o("form", { onSubmit: W, className: "flex flex-col gap-3.5 p-4 text-xs", children: [
      z && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs", children: z }),
      /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: i("createModal.titleLabel") }),
        /* @__PURE__ */ t(
          "input",
          {
            type: "text",
            required: !0,
            autoFocus: !0,
            placeholder: i("createModal.titlePlaceholder"),
            value: x,
            onChange: (k) => v(k.target.value),
            className: "bg-bg border border-border rounded-lg px-3 py-2 text-xs text-text focus:outline-none focus:border-accent transition-colors"
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: i("createModal.bodyLabel") }),
        /* @__PURE__ */ t(
          "textarea",
          {
            rows: 3,
            placeholder: i("createModal.bodyPlaceholder"),
            value: d,
            onChange: (k) => C(k.target.value),
            className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-none transition-colors"
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: i("createModal.statusLabel") }),
        /* @__PURE__ */ t(
          "select",
          {
            value: N,
            onChange: (k) => S(k.target.value),
            className: "bg-bg border border-border rounded-lg px-2.5 py-2 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
            children: n.map((k) => /* @__PURE__ */ t("option", { value: k.name, children: k.name }, k.id))
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-2 pt-2 border-t border-border mt-2", children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: s,
            disabled: j,
            className: "px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-all",
            children: i("createModal.cancel")
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "submit",
            disabled: j || !x.trim(),
            className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
            children: [
              j && /* @__PURE__ */ t(Se, { size: 13, className: "animate-spin" }),
              /* @__PURE__ */ t("span", { children: i(j ? "createModal.creating" : "createModal.create") })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function Jt(e) {
  if (!e) return "";
  try {
    return Ht(e) || e;
  } catch {
    return e;
  }
}
function Qt({
  task: e,
  statusOptions: s,
  onClose: n,
  onMoveStatus: l,
  onRemoveFromProject: b,
  onIssueDeleted: i,
  headerActions: x
}) {
  const v = ut(), { t: d } = Pe(), [C, N] = f(!1), [S, j] = f(null), [M, z] = f(null), [L, W] = f(null), [E, k] = f([]), [P, g] = f([]), [_, J] = f([]), [D, B] = f(""), [Q, X] = f(!1), [oe, Y] = f(!1), [he, fe] = f(!1), [Ce, pe] = f(!1), [ee, se] = f(!1), [xe, q] = f(null), ie = !!(e != null && e.repository && (e != null && e.number));
  me(() => {
    if (!e) return;
    const h = (I) => {
      I.key === "Escape" && n();
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [e, n]), me(() => {
    z(null), W(null), k([]), g([]), J([]), j(null), q(null), B(""), fe(!1);
  }, [e == null ? void 0 : e.id]);
  const we = Re(
    async (h, I, ae) => {
      N(!0), j(null);
      try {
        const O = await v.post(
          "/apps/github-projects/api/issue/details",
          { repository: h, number: I }
        );
        if (ae != null && ae()) return;
        O && O.ok ? (z((O.state || "OPEN").toUpperCase()), typeof O.body == "string" && W(O.body), k(Array.isArray(O.comments) ? O.comments : []), g(Array.isArray(O.labels) ? O.labels : []), J(Array.isArray(O.assignees) ? O.assignees : [])) : j((O == null ? void 0 : O.error) || "Failed to load issue details.");
      } catch (O) {
        if (ae != null && ae()) return;
        j((O == null ? void 0 : O.message) || "Failed to load issue details.");
      } finally {
        ae != null && ae() || N(!1);
      }
    },
    [v]
  );
  if (me(() => {
    if (!e || !e.repository || !e.number) return;
    let h = !1;
    return we(e.repository, e.number, () => h), () => {
      h = !0;
    };
  }, [e == null ? void 0 : e.id, e == null ? void 0 : e.repository, e == null ? void 0 : e.number, we]), !e) return null;
  const ve = ge(e.title), Ne = L !== null ? L : e.body || "", ke = ge(Ne).trim(), ye = Ue(e.status), Ee = at(s), U = M === "CLOSED", ce = s.some((h) => h.name === e.status) ? s : e.status ? [{ id: e.status, name: e.status }, ...s] : s, Me = async (h) => {
    if (h.preventDefault(), !(!e.repository || !e.number || !D.trim())) {
      X(!0), q(null);
      try {
        const I = await v.post(
          "/apps/github-projects/api/issue/comment",
          {
            repository: e.repository,
            number: e.number,
            body: D.trim()
          }
        );
        I && I.ok ? (B(""), await we(e.repository, e.number)) : q((I == null ? void 0 : I.error) || d("taskDetail.commentError"));
      } catch (I) {
        q((I == null ? void 0 : I.message) || d("taskDetail.commentError"));
      } finally {
        X(!1);
      }
    }
  }, V = async () => {
    if (!e.repository || !e.number) return;
    const h = U ? "reopen" : "close";
    Y(!0), q(null);
    try {
      const I = await v.post(
        "/apps/github-projects/api/issue/state",
        {
          repository: e.repository,
          number: e.number,
          action: h
        }
      );
      I && I.ok ? z((I.state || (h === "close" ? "CLOSED" : "OPEN")).toUpperCase()) : q((I == null ? void 0 : I.error) || d("taskDetail.stateError"));
    } catch (I) {
      q((I == null ? void 0 : I.message) || d("taskDetail.stateError"));
    } finally {
      Y(!1);
    }
  }, de = () => {
    pe(!0);
  }, be = async () => {
    if (!(!e.repository || !e.number)) {
      se(!0), q(null);
      try {
        const h = await v.post(
          "/apps/github-projects/api/issue/delete",
          {
            repository: e.repository,
            number: e.number
          }
        );
        h && h.ok ? (i == null || i(e.id), n()) : q((h == null ? void 0 : h.error) || d("taskDetail.deleteError"));
      } catch (h) {
        q((h == null ? void 0 : h.message) || d("taskDetail.deleteError"));
      } finally {
        se(!1);
      }
    }
  }, te = /* @__PURE__ */ o(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 9990,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        backgroundColor: "rgba(0, 0, 0, 0.68)",
        backdropFilter: "blur(4px)"
      },
      onClick: (h) => {
        h.target === h.currentTarget && n();
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-label": ve,
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              width: "100%",
              maxWidth: "680px",
              maxHeight: "84vh",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
              borderColor: "var(--border)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)"
            },
            className: "border border-border rounded-xl",
            children: [
              /* @__PURE__ */ o(
                "div",
                {
                  style: { flexShrink: 0, backgroundColor: "var(--bg, #16161c)" },
                  className: "flex items-start justify-between gap-3 px-4 py-3 border-b border-border",
                  children: [
                    /* @__PURE__ */ o("div", { className: "min-w-0 flex-1 flex flex-col gap-1", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
                        e.number ? /* @__PURE__ */ o("span", { className: "text-[11px] font-mono font-semibold text-muted bg-border/60 px-1.5 py-0.5 rounded", children: [
                          "#",
                          e.number
                        ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-semibold text-muted bg-border px-1.5 py-0.5 rounded uppercase", children: d("taskDetail.badgeDraft") }),
                        e.repository && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono text-muted truncate max-w-[260px]", children: e.repository }),
                        ie && M && /* @__PURE__ */ o(
                          "span",
                          {
                            className: `inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${U ? "bg-purple-500/10 text-purple-400 border-purple-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"}`,
                            children: [
                              U ? /* @__PURE__ */ t(He, { size: 11 }) : /* @__PURE__ */ t(Dt, { size: 11 }),
                              d(M === "MERGED" ? "taskDetail.badgeMerged" : U ? "taskDetail.badgeClosed" : "taskDetail.badgeOpen")
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t(
                        "h2",
                        {
                          style: { fontSize: "14px", lineHeight: 1.35 },
                          className: "font-semibold text-text break-words",
                          children: ve
                        }
                      )
                    ] }),
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      x,
                      e.url && /* @__PURE__ */ t(
                        "a",
                        {
                          href: e.url,
                          target: "_blank",
                          rel: "noreferrer",
                          title: d("taskDetail.openOnGitHub"),
                          className: "p-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-bg transition-colors",
                          children: /* @__PURE__ */ t(Be, { size: 14 })
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: n,
                          title: d("taskDetail.close"),
                          className: "p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg transition-colors",
                          children: /* @__PURE__ */ t(Fe, { size: 16 })
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: { flexShrink: 0 },
                  className: "flex items-center justify-between gap-3 flex-wrap px-4 py-2 border-b border-border/70 text-xs",
                  children: [
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ t("label", { htmlFor: "task-detail-status", className: "text-muted font-medium", children: d("taskDetail.status") }),
                      /* @__PURE__ */ t(
                        "select",
                        {
                          id: "task-detail-status",
                          value: e.status,
                          onChange: (h) => l(e.id, h.target.value),
                          className: "bg-bg border border-border rounded-lg px-2.5 py-1 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
                          children: ce.map((h) => /* @__PURE__ */ t("option", { value: h.name, children: h.name }, h.id))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      !ye && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          onClick: () => l(e.id, Ee),
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-medium transition-colors",
                          children: [
                            /* @__PURE__ */ t(He, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: d("table.complete") })
                          ]
                        }
                      ),
                      ie && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          onClick: V,
                          disabled: oe || C,
                          className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors disabled:opacity-50 ${U ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20" : "border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20"}`,
                          children: [
                            oe ? /* @__PURE__ */ t(Se, { size: 13, className: "animate-spin" }) : U ? /* @__PURE__ */ t(Pt, { size: 13 }) : /* @__PURE__ */ t(He, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: d(oe ? U ? "taskDetail.reopeningIssue" : "taskDetail.closingIssue" : U ? "taskDetail.reopenIssue" : "taskDetail.closeIssue") })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    overflowX: "hidden",
                    fontSize: "12px"
                  },
                  className: "px-4 py-3 flex flex-col gap-4 text-xs",
                  children: [
                    xe && /* @__PURE__ */ o("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2", children: [
                      /* @__PURE__ */ t(et, { size: 14, className: "shrink-0" }),
                      /* @__PURE__ */ t("span", { children: xe })
                    ] }),
                    ie && (P.length > 0 || _.length > 0) && /* @__PURE__ */ o("div", { className: "flex items-center gap-3 flex-wrap text-[11px]", children: [
                      P.length > 0 && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: P.map((h) => /* @__PURE__ */ t(
                        "span",
                        {
                          className: "px-2 py-0.5 rounded-full border border-border bg-bg text-text font-medium",
                          style: h.color ? {
                            borderColor: `#${h.color}55`,
                            backgroundColor: `#${h.color}18`
                          } : void 0,
                          children: h.name
                        },
                        h.name
                      )) }),
                      _.length > 0 && /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 text-muted", children: [
                        /* @__PURE__ */ o("span", { className: "font-medium", children: [
                          d("taskDetail.assignees"),
                          ":"
                        ] }),
                        /* @__PURE__ */ t("span", { className: "text-text font-mono", children: _.map((h) => `@${h}`).join(", ") })
                      ] })
                    ] }),
                    /* @__PURE__ */ o("section", { className: "flex flex-col gap-1.5", children: [
                      /* @__PURE__ */ t("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted", children: d("taskDetail.description") }),
                      /* @__PURE__ */ t(
                        "div",
                        {
                          style: {
                            backgroundColor: "var(--bg, #16161c)",
                            fontSize: "12px",
                            lineHeight: 1.5,
                            overflowX: "auto"
                          },
                          className: "p-3 rounded-lg border border-border text-text",
                          children: ke ? /* @__PURE__ */ t(ot, { content: ke }) : /* @__PURE__ */ t("p", { className: "text-muted italic", children: d("taskDetail.noDescription") })
                        }
                      )
                    ] }),
                    ie && /* @__PURE__ */ o("section", { className: "flex flex-col gap-3", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ o("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5", children: [
                          /* @__PURE__ */ t(Mt, { size: 13 }),
                          /* @__PURE__ */ o("span", { children: [
                            d("taskDetail.comments"),
                            " (",
                            E.length,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: () => e.repository && e.number && we(e.repository, e.number),
                            disabled: C,
                            className: "inline-flex items-center gap-1 text-[11px] text-muted hover:text-text transition-colors disabled:opacity-50",
                            children: [
                              /* @__PURE__ */ t(ct, { size: 11, className: C ? "animate-spin" : "" }),
                              /* @__PURE__ */ t("span", { children: d("app.refreshTasks") })
                            ]
                          }
                        )
                      ] }),
                      S && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400", children: S }),
                      C && E.length === 0 ? /* @__PURE__ */ o("div", { className: "flex items-center gap-2 text-muted py-3", children: [
                        /* @__PURE__ */ t(Se, { size: 14, className: "animate-spin" }),
                        /* @__PURE__ */ t("span", { children: d("taskDetail.loading") })
                      ] }) : E.length === 0 ? /* @__PURE__ */ t("p", { className: "text-muted italic py-1", children: d("taskDetail.noComments") }) : /* @__PURE__ */ t("div", { className: "flex flex-col gap-2.5", children: E.map((h, I) => /* @__PURE__ */ o(
                        "div",
                        {
                          className: "rounded-lg border border-border bg-bg overflow-hidden",
                          children: [
                            /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-surface/60 border-b border-border/60 text-[11px]", children: [
                              /* @__PURE__ */ o("span", { className: "font-semibold text-text", children: [
                                "@",
                                h.author
                              ] }),
                              h.createdAt && /* @__PURE__ */ t("span", { className: "text-muted", children: Jt(h.createdAt) })
                            ] }),
                            /* @__PURE__ */ t("div", { className: "p-3 text-text leading-relaxed", children: /* @__PURE__ */ t(ot, { content: ge(h.body) }) })
                          ]
                        },
                        h.id || `${h.author}-${h.createdAt}-${I}`
                      )) }),
                      /* @__PURE__ */ o("form", { onSubmit: Me, className: "flex flex-col gap-2 pt-1", children: [
                        /* @__PURE__ */ t(
                          "textarea",
                          {
                            rows: 3,
                            placeholder: d("taskDetail.addCommentPlaceholder"),
                            value: D,
                            onChange: (h) => B(h.target.value),
                            disabled: Q,
                            className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-y transition-colors disabled:opacity-60"
                          }
                        ),
                        /* @__PURE__ */ t("div", { className: "flex justify-end", children: /* @__PURE__ */ o(
                          "button",
                          {
                            type: "submit",
                            disabled: Q || !D.trim(),
                            className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
                            children: [
                              Q ? /* @__PURE__ */ t(Se, { size: 13, className: "animate-spin" }) : /* @__PURE__ */ t(Tt, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: d(Q ? "taskDetail.posting" : "taskDetail.comment") })
                            ]
                          }
                        ) })
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: { flexShrink: 0, backgroundColor: "var(--bg, #16161c)" },
                  className: "px-4 py-2.5 border-t border-border flex flex-col gap-2 text-xs",
                  children: [
                    ie && he && /* @__PURE__ */ o("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-between gap-3 flex-wrap", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 text-red-400", children: [
                        /* @__PURE__ */ t(et, { size: 14, className: "shrink-0" }),
                        /* @__PURE__ */ t("span", { children: d("taskDetail.deleteIssueConfirm", {
                          number: e.number ?? "",
                          title: ve
                        }) })
                      ] }),
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 shrink-0", children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            onClick: () => fe(!1),
                            disabled: ee,
                            className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text bg-surface transition-colors",
                            children: d("createModal.cancel")
                          }
                        ),
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: be,
                            disabled: ee,
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 text-white hover:bg-red-500 font-medium transition-colors disabled:opacity-50",
                            children: [
                              ee && /* @__PURE__ */ t(Se, { size: 12, className: "animate-spin" }),
                              /* @__PURE__ */ t("span", { children: d("taskDetail.deleteIssueOnGitHub") })
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: de,
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors",
                            children: [
                              /* @__PURE__ */ t(jt, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: d("taskDetail.removeFromProject") })
                            ]
                          }
                        ),
                        ie && !he && /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: () => fe(!0),
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-medium transition-colors",
                            children: [
                              /* @__PURE__ */ t(qe, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: d("taskDetail.deleteIssueOnGitHub") })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: n,
                          className: "px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors",
                          children: d("taskDetail.close")
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t(
          We,
          {
            isOpen: Ce,
            title: d("taskDetail.removeFromProject"),
            description: d("taskCard.deleteConfirm", { title: ve }),
            destructive: !0,
            onCancel: () => pe(!1),
            onConfirm: () => {
              pe(!1), b(e.id), n();
            }
          }
        )
      ]
    }
  );
  return typeof document < "u" ? tt(te, document.body) : te;
}
const Xt = 3e3, Yt = 240;
function pt(e) {
  if (!e) return null;
  const { owner: s, projectTitle: n, projectNumber: l } = e, b = [];
  s && b.push(s), n && b.push(n);
  let i = b.join(" / ");
  return l && l > 0 && (i = i ? `${i} (#${l})` : `#${l}`), i || null;
}
function bt(e, s) {
  const n = ge(e).trim();
  return n ? n.length <= s ? n : `${n.slice(0, s).trimEnd()}

[... truncated after ${s} characters]` : null;
}
function Vt(e, s) {
  const n = ge(e.title).trim() || "(Untitled)", l = e.number ? `#${e.number}` : "DRAFT", b = [`Task: ${n} (${l})`], i = pt(s);
  i && b.push(`Project: ${i}`), e.repository && b.push(`Repository: ${e.repository}`), e.status && b.push(`Status: ${e.status}`), e.type && b.push(`Type: ${e.type}`), e.url && b.push(`URL: ${e.url}`);
  const x = bt(e.body, Xt);
  return x && b.push("", "Description:", x), b.join(`
`);
}
function Zt(e, s, n) {
  const l = [`Column: ${e} (${s.length} tasks)`], b = pt(n);
  return b && l.push(`Project: ${b}`), l.push("", "Tasks:"), s.forEach((i, x) => {
    const v = ge(i.title).trim() || "(Untitled)", C = [i.number ? `#${i.number}` : "DRAFT"];
    i.repository && C.push(i.repository), i.type && C.push(i.type);
    let N = `${x + 1}. ${v} [${C.join(" · ")}]`;
    i.url && (N += `
   URL: ${i.url}`);
    const S = bt(i.body, Yt);
    if (S) {
      const j = S.replace(/\s+/g, " ");
      N += `
   Summary: ${j}`;
    }
    l.push(N);
  }), l.join(`
`);
}
const Oe = {
  en: {
    askTask: (e) => `Regarding this GitHub Project task:

${e}

`,
    createPlan: (e) => `Create a clear, step-by-step implementation plan for the following GitHub Project task. Include affected files, architectural decisions, edge cases, and a verification checklist.

${e}`,
    workNewBranch: (e) => `Work on the following GitHub Project task in a new git branch. Inspect the codebase, create an appropriately named branch, implement the required changes cleanly, run relevant tests/checks, and summarize what was done.

${e}`,
    assignProjectManager: (e) => `Review and refine the following GitHub Project task. Clarify scope, acceptance criteria, priority, dependencies, and recommended status/next steps on the board.

${e}`,
    breakSubtasks: (e) => `Break down the following GitHub Project task into small, independent, actionable subtasks with clear acceptance criteria and suggested execution order.

${e}`,
    reviewPr: (e) => `Review the following Pull Request from GitHub Projects. Inspect the diff, check correctness, edge cases, security/performance risks, and test coverage, and provide actionable review feedback.

${e}`,
    investigateCode: (e) => `Investigate the codebase for the following GitHub Project task. Locate the relevant files, trace the current behavior or root cause, and explain what needs to change.

${e}`,
    runParallelSubagents: (e, s, n) => `Coordinate parallel execution of the ${s} task(s) in the "${e}" column using isolated subagents and separate git branches/worktrees. First identify any shared-file conflicts or dependencies, then spawn independent subagents to implement and verify each task, and report consolidated status and branch/commit results.

${n}`,
    planPrioritizeColumn: (e, s) => `Analyze and prioritize all tasks in the "${e}" column. Recommend execution order based on impact, dependencies, and risk, flag any ambiguous items needing refinement, and suggest which tasks can be parallelized.

${s}`,
    summarizeColumn: (e, s) => `Summarize the current status, themes, potential blockers, and recommended next actions for the "${e}" column.

${s}`,
    askColumn: (e, s) => `Regarding the "${e}" column in GitHub Projects:

${s}

`
  },
  es: {
    askTask: (e) => `Respecto a esta tarea de GitHub Projects:

${e}

`,
    createPlan: (e) => `Crea un plan de implementación claro paso a paso para la siguiente tarea de GitHub Projects. Incluye archivos afectados, decisiones técnicas, casos borde y lista de verificación.

${e}`,
    workNewBranch: (e) => `Trabaja en la siguiente tarea de GitHub Projects en una nueva rama de git. Inspecciona el código, crea una rama con un nombre adecuado, implementa los cambios de forma limpia, ejecuta pruebas/verificaciones y resume el resultado.

${e}`,
    assignProjectManager: (e) => `Revisa y refina la siguiente tarea de GitHub Projects. Aclara el alcance, criterios de aceptación, prioridad, dependencias y el estado/próximos pasos recomendados en el tablero.

${e}`,
    breakSubtasks: (e) => `Divide la siguiente tarea de GitHub Projects en subtareas pequeñas, independientes y accionables, con criterios de aceptación claros y orden de ejecución sugerido.

${e}`,
    reviewPr: (e) => `Revisa el siguiente Pull Request de GitHub Projects. Inspecciona el diff, verifica la corrección, casos borde, riesgos de seguridad/rendimiento y cobertura de pruebas, y entrega comentarios accionables.

${e}`,
    investigateCode: (e) => `Investiga el código fuente para la siguiente tarea de GitHub Projects. Ubica los archivos relevantes, rastrea el comportamiento actual o la causa raíz y explica qué debe cambiar.

${e}`,
    runParallelSubagents: (e, s, n) => `Coordina la ejecución en paralelo de las ${s} tarea(s) de la columna "${e}" usando subagentes aislados y ramas/worktrees independientes. Primero identifica conflictos de archivos compartidos o dependencias, luego lanza subagentes independientes para implementar y verificar cada tarea, y entrega un reporte consolidado con ramas y commits.

${n}`,
    planPrioritizeColumn: (e, s) => `Analiza y prioriza todas las tareas de la columna "${e}". Recomienda un orden de ejecución según impacto, dependencias y riesgo, señala elementos ambiguos que requieran refinamiento e indica cuáles pueden ejecutarse en paralelo.

${s}`,
    summarizeColumn: (e, s) => `Resume el estado actual, temas principales, posibles bloqueos y próximos pasos recomendados para la columna "${e}".

${s}`,
    askColumn: (e, s) => `Respecto a la columna "${e}" en GitHub Projects:

${s}

`
  },
  "pt-BR": {
    askTask: (e) => `Sobre esta tarefa do GitHub Projects:

${e}

`,
    createPlan: (e) => `Crie um plano de implementação claro, passo a passo, para a tarefa abaixo do GitHub Projects. Inclua arquivos afetados, decisões técnicas, casos de borda e checklist de verificação.

${e}`,
    workNewBranch: (e) => `Trabalhe na tarefa abaixo do GitHub Projects em uma nova branch git. Inspecione o código, crie uma branch com nome adequado, implemente as alterações de forma limpa, execute testes/verificações e resuma o que foi feito.

${e}`,
    assignProjectManager: (e) => `Revise e refine a tarefa abaixo do GitHub Projects. Esclareça escopo, critérios de aceitação, prioridade, dependências e status/próximos passos recomendados no quadro.

${e}`,
    breakSubtasks: (e) => `Quebre a tarefa abaixo do GitHub Projects em subtarefas pequenas, independentes e acionáveis, com critérios de aceitação claros e ordem sugerida de execução.

${e}`,
    reviewPr: (e) => `Revise o Pull Request abaixo do GitHub Projects. Inspecione o diff, verifique corretude, casos de borda, riscos de segurança/performance e cobertura de testes, e forneça feedback acionável.

${e}`,
    investigateCode: (e) => `Investigue o código-fonte para a tarefa abaixo do GitHub Projects. Localize os arquivos relevantes, rastreie o comportamento atual ou a causa raiz e explique o que precisa mudar.

${e}`,
    runParallelSubagents: (e, s, n) => `Coordene a execução em paralelo das ${s} tarefa(s) da coluna "${e}" usando subagentes isolados e branches/worktrees separados. Primeiro identifique conflitos de arquivos compartilhados ou dependências, depois acione subagentes independentes para implementar e verificar cada tarefa, e apresente um resumo consolidado com branches e commits.

${n}`,
    planPrioritizeColumn: (e, s) => `Analise e priorize todas as tarefas da coluna "${e}". Recomende a ordem de execução com base em impacto, dependências e risco, sinalize itens ambíguos que precisam de refinamento e indique quais podem rodar em paralelo.

${s}`,
    summarizeColumn: (e, s) => `Resuma o status atual, temas principais, possíveis bloqueios e próximas ações recomendadas para a coluna "${e}".

${s}`,
    askColumn: (e, s) => `Sobre a coluna "${e}" no GitHub Projects:

${s}

`
  }
};
function ea(e, s, n = "en") {
  const l = Vt(e, s), b = Oe[n] || Oe.en, i = e.type === "PULL_REQUEST";
  return [
    {
      id: "ask-agent",
      label: F("agentMenu.askAgent", void 0, n),
      description: F("agentMenu.askAgentDesc", void 0, n),
      autoSend: !1,
      message: b.askTask(l)
    },
    {
      id: "create-plan",
      label: F("agentMenu.createPlan", void 0, n),
      description: F("agentMenu.createPlanDesc", void 0, n),
      autoSend: !0,
      message: b.createPlan(l)
    },
    {
      id: "work-new-branch",
      label: F("agentMenu.workNewBranch", void 0, n),
      description: F("agentMenu.workNewBranchDesc", void 0, n),
      autoSend: !0,
      message: b.workNewBranch(l)
    },
    {
      id: "assign-project-manager",
      label: F("agentMenu.assignProjectManager", void 0, n),
      description: F("agentMenu.assignProjectManagerDesc", void 0, n),
      agent: "project-manager",
      autoSend: !0,
      message: b.assignProjectManager(l)
    },
    {
      id: "break-subtasks",
      label: F("agentMenu.breakSubtasks", void 0, n),
      description: F("agentMenu.breakSubtasksDesc", void 0, n),
      autoSend: !0,
      message: b.breakSubtasks(l)
    },
    i ? {
      id: "review-pr",
      label: F("agentMenu.reviewPr", void 0, n),
      description: F("agentMenu.reviewPrDesc", void 0, n),
      autoSend: !0,
      message: b.reviewPr(l)
    } : {
      id: "investigate-code",
      label: F("agentMenu.investigateCode", void 0, n),
      description: F("agentMenu.investigateCodeDesc", void 0, n),
      autoSend: !0,
      message: b.investigateCode(l)
    }
  ];
}
function ta(e, s, n, l = "en") {
  const b = Zt(e, s, n), i = Oe[l] || Oe.en;
  return [
    {
      id: "run-parallel-subagents",
      label: F("agentMenu.runParallelSubagents", void 0, l),
      description: F("agentMenu.runParallelSubagentsDesc", void 0, l),
      autoSend: !0,
      message: i.runParallelSubagents(e, s.length, b)
    },
    {
      id: "plan-prioritize-column",
      label: F("agentMenu.planPrioritizeColumn", void 0, l),
      description: F("agentMenu.planPrioritizeColumnDesc", void 0, l),
      agent: "project-manager",
      autoSend: !0,
      message: i.planPrioritizeColumn(e, b)
    },
    {
      id: "summarize-column",
      label: F("agentMenu.summarizeColumn", void 0, l),
      description: F("agentMenu.summarizeColumnDesc", void 0, l),
      autoSend: !0,
      message: i.summarizeColumn(e, b)
    },
    {
      id: "ask-column",
      label: F("agentMenu.askColumn", void 0, l),
      description: F("agentMenu.askColumnDesc", void 0, l),
      autoSend: !1,
      message: i.askColumn(e, b)
    }
  ];
}
const aa = 272, ra = 6;
function gt({
  headerTitle: e,
  headerSubtitle: s,
  triggerTooltip: n,
  actions: l,
  className: b,
  size: i,
  disabled: x = !1
}) {
  const { openChat: v } = $t(), [d, C] = f(!1), N = $e(null), S = (M) => {
    M.stopPropagation(), M.preventDefault(), !x && C((z) => !z);
  }, j = (M, z) => {
    M.stopPropagation(), M.preventDefault(), C(!1), v({
      agent: z.agent,
      message: z.message,
      autoSend: z.autoSend
    });
  };
  return /* @__PURE__ */ o(lt, { children: [
    /* @__PURE__ */ t(
      "button",
      {
        ref: N,
        type: "button",
        disabled: x,
        onClick: S,
        onMouseDown: (M) => M.stopPropagation(),
        title: n,
        "aria-label": n,
        "aria-expanded": d,
        "aria-haspopup": "menu",
        className: b || "p-1 rounded hover:bg-border text-muted hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed",
        children: /* @__PURE__ */ t(nt, { size: i ?? 12 })
      }
    ),
    /* @__PURE__ */ o(
      _e,
      {
        isOpen: d,
        anchorRef: N,
        onClose: () => C(!1),
        align: "right",
        preferredPlacement: "bottom",
        offset: ra,
        width: aa,
        role: "menu",
        className: "rounded-xl select-none",
        children: [
          /* @__PURE__ */ o(
            "div",
            {
              style: { backgroundColor: "var(--bg, #16161c)" },
              className: "flex items-center justify-between gap-2 px-3 py-2 border-b border-border/60",
              children: [
                /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                  /* @__PURE__ */ t(nt, { size: 13, className: "text-accent shrink-0" }),
                  /* @__PURE__ */ t("span", { className: "font-semibold text-[11px] text-text truncate", children: e })
                ] }),
                s && /* @__PURE__ */ t("span", { className: "text-[10px] font-medium text-muted shrink-0 px-1.5 py-0.5 rounded bg-border/60", children: s })
              ]
            }
          ),
          /* @__PURE__ */ t("div", { className: "max-h-80 overflow-y-auto py-1", children: l.map((M) => /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              role: "menuitem",
              onClick: (z) => j(z, M),
              className: "w-full text-left px-3 py-2 hover:bg-border/70 transition-colors flex flex-col gap-0.5",
              children: [
                /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ t("span", { className: "font-medium text-xs text-text leading-tight", children: M.label }),
                  M.agent && /* @__PURE__ */ t("span", { className: "text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0", children: M.agent })
                ] }),
                /* @__PURE__ */ t("span", { className: "text-[10px] text-muted leading-snug", children: M.description })
              ]
            },
            M.id
          )) })
        ]
      }
    )
  ] });
}
function Ve({
  task: e,
  projectTitle: s,
  projectNumber: n,
  owner: l,
  className: b,
  size: i
}) {
  const { locale: x, t: v } = Pe(), d = le(
    () => ea(
      e,
      { projectTitle: s, projectNumber: n, owner: l },
      x
    ),
    [e, s, n, l, x]
  );
  return /* @__PURE__ */ t(
    gt,
    {
      headerTitle: v("agentMenu.taskHeader"),
      headerSubtitle: e.number ? `#${e.number}` : v("taskCard.draft"),
      triggerTooltip: v("agentMenu.taskTriggerTooltip"),
      actions: d,
      className: b,
      size: i
    }
  );
}
function na({
  columnName: e,
  tasks: s,
  projectTitle: n,
  projectNumber: l,
  owner: b,
  className: i,
  size: x
}) {
  const { locale: v, t: d } = Pe(), C = le(
    () => ta(
      e,
      s,
      { projectTitle: n, projectNumber: l, owner: b },
      v
    ),
    [e, s, n, l, b, v]
  );
  if (s.length === 0)
    return null;
  const N = s.length === 1 ? d("agentMenu.columnTaskCountSingular") : d("agentMenu.columnTaskCount", { count: s.length });
  return /* @__PURE__ */ t(
    gt,
    {
      headerTitle: d("agentMenu.columnHeader", { column: e }),
      headerSubtitle: N,
      triggerTooltip: d("agentMenu.columnTriggerTooltip", { column: e }),
      actions: C,
      className: i,
      size: x
    }
  );
}
function oa({ count: e = 3 }) {
  return /* @__PURE__ */ t("div", { className: "flex items-start gap-3 w-full overflow-x-hidden animate-pulse", children: Array.from({ length: e }).map((s, n) => /* @__PURE__ */ o(
    "div",
    {
      className: "flex flex-col w-[300px] shrink-0 rounded-xl bg-surface/60 border border-border/60 overflow-hidden p-3 gap-3",
      children: [
        /* @__PURE__ */ o("div", { className: "flex items-center justify-between pb-2 border-b border-border/40", children: [
          /* @__PURE__ */ t("div", { className: "h-4 w-28 bg-border/80 rounded" }),
          /* @__PURE__ */ t("div", { className: "h-4 w-6 bg-border/60 rounded-full" })
        ] }),
        /* @__PURE__ */ o("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ o("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-full bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-3/4 bg-border/40 rounded" }),
            /* @__PURE__ */ o("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] }),
          /* @__PURE__ */ o("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-5/6 bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-1/2 bg-border/40 rounded" }),
            /* @__PURE__ */ o("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] }),
          /* @__PURE__ */ o("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-4/5 bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-2/3 bg-border/40 rounded" }),
            /* @__PURE__ */ o("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] })
        ] })
      ]
    },
    n
  )) });
}
const st = "", Ze = 0, it = [
  "backlog",
  "to do",
  "todo",
  "1. execução de tasks",
  "in progress",
  "2. correção e revisão de código",
  "review",
  "3. testes, playground e documentação",
  "done",
  "completed",
  "freeze"
];
function ma() {
  const e = ut(), s = dt(), { t: n } = Pe(), [l, b] = f(() => {
    try {
      return localStorage.getItem("kiro_gh_owner") || st;
    } catch {
      return st;
    }
  }), [i, x] = f(() => {
    try {
      const r = localStorage.getItem("kiro_gh_project_num"), c = r ? parseInt(r, 10) : Ze;
      return Number.isFinite(c) && c > 0 ? c : Ze;
    } catch {
      return Ze;
    }
  }), [v, d] = f(() => {
    try {
      return localStorage.getItem("kiro_gh_subview") || "board";
    } catch {
      return "board";
    }
  }), [C, N] = f(() => {
    try {
      return localStorage.getItem("kiro_gh_col_count") || "all";
    } catch {
      return "all";
    }
  }), [S, j] = f(0), [M, z] = f([]), [L, W] = f(""), [E, k] = f([]), [P, g] = f([]), [_, J] = f("GitHub Projects"), [D, B] = f(""), [Q, X] = f(!0), [oe, Y] = f(null), [he, fe] = f(!1), [Ce, pe] = f(), [ee, se] = f(null), [xe, q] = f([]);
  me(() => {
    if (!l || i <= 0) {
      q([]);
      return;
    }
    try {
      const r = localStorage.getItem(`kiro_gh_hidden_${l}_${i}`);
      q(r ? JSON.parse(r) : []);
    } catch {
      q([]);
    }
  }, [l, i]);
  const ie = (r) => {
    if (q(r), !(!l || i <= 0))
      try {
        localStorage.setItem(`kiro_gh_hidden_${l}_${i}`, JSON.stringify(r));
      } catch {
      }
  }, we = (r) => {
    const c = xe.includes(r);
    ie(
      c ? xe.filter((u) => u !== r) : [...xe, r]
    );
  }, ve = () => {
    ie([]);
  }, Ne = le(
    () => ee ? E.find((r) => r.id === ee) ?? null : null,
    [ee, E]
  ), ke = (r) => {
    x(r);
    try {
      localStorage.setItem("kiro_gh_project_num", String(r));
    } catch {
    }
    const c = M.find((u) => u.number === r);
    c && J(c.title);
  }, ye = (r) => {
    d(r);
    try {
      localStorage.setItem("kiro_gh_subview", r);
    } catch {
    }
  }, Ee = (r) => {
    N(r);
    try {
      localStorage.setItem("kiro_gh_col_count", r);
    } catch {
    }
  }, [U, ce] = f(l);
  me(() => {
    const r = l.trim();
    if (!r) {
      ce("");
      return;
    }
    const c = setTimeout(() => {
      ce(r);
      try {
        localStorage.setItem("kiro_gh_owner", r);
      } catch {
      }
    }, 350);
    return () => clearTimeout(c);
  }, [l]);
  const Me = Re(async () => {
    try {
      const r = await e.get(`/apps/github-projects/api/projects?owner=${encodeURIComponent(U)}`);
      if (r && r.ok && Array.isArray(r.projects)) {
        if (z(r.projects), !U && (r != null && r.owner)) {
          b(r.owner), ce(r.owner);
          try {
            localStorage.setItem("kiro_gh_owner", r.owner);
          } catch {
          }
        }
        const c = r.projects.find((u) => u.number === i);
        if (c)
          J(c.title), c.url && B(c.url);
        else {
          const u = r.projects[0];
          u ? (x(u.number), J(u.title), u.url && B(u.url)) : (B(""), J(n("app.noProjectsFound")));
        }
      }
    } catch (r) {
      console.warn("Error listing available projects:", r);
    }
  }, [e, U, i, n]), V = Re(
    (r, c, u) => {
      if (!c || u <= 0) return r;
      try {
        const T = localStorage.getItem(`kiro_gh_order_${c}_${u}`);
        if (!T) return r;
        const p = JSON.parse(T);
        if (!Array.isArray(p) || p.length === 0) return r;
        const w = new Map(p.map((A, R) => [A, R]));
        return [...r].sort((A, R) => {
          const Z = w.has(A.id) ? w.get(A.id) : Number.MAX_SAFE_INTEGER, a = w.has(R.id) ? w.get(R.id) : Number.MAX_SAFE_INTEGER;
          return Z - a;
        });
      } catch {
        return r;
      }
    },
    []
  ), de = Re(
    (r) => {
      if (!(!l || i <= 0))
        try {
          localStorage.setItem(
            `kiro_gh_order_${l}_${i}`,
            JSON.stringify(r.map((c) => c.id))
          );
        } catch {
        }
    },
    [l, i]
  ), be = Re(async () => {
    var r;
    X(!0), Y(null);
    try {
      const c = await e.post("/apps/github-projects/api/tasks", {
        owner: U,
        project_number: i,
        limit: 300
      });
      if (c && c.ok && Array.isArray(c.tasks)) {
        if (!U && (c != null && c.owner)) {
          b(c.owner), ce(c.owner);
          try {
            localStorage.setItem("kiro_gh_owner", c.owner);
          } catch {
          }
        }
        const u = (c == null ? void 0 : c.owner) || U, T = i > 0 ? i : ((r = c.project) == null ? void 0 : r.number) ?? i;
        if (k(V(c.tasks, u, T)), c.project) {
          c.project.title && J(c.project.title), c.project.url && B(c.project.url), i <= 0 && c.project.number && x(c.project.number);
          const p = Array.isArray(c.project.status_fields) ? c.project.status_fields : [], w = p.find((A) => {
            var R, Z;
            return ((R = A.name) == null ? void 0 : R.toLowerCase()) === "status" && ((Z = A.options) == null ? void 0 : Z.length) > 0;
          }) || p.find((A) => {
            var R;
            return ((R = A.name) == null ? void 0 : R.toLowerCase()) === "status";
          }) || p.find((A) => {
            var R;
            return ((R = A.options) == null ? void 0 : R.length) > 0;
          });
          w && Array.isArray(w.options) && w.options.length > 0 && g(w.options);
        } else
          g([]);
      } else
        Y((c == null ? void 0 : c.error) || n("app.noTasksFound"));
    } catch (c) {
      Y((c == null ? void 0 : c.message) || n("app.backendError"));
    } finally {
      X(!1);
    }
  }, [e, U, i, n, V]);
  me(() => {
    Me();
  }, [Me]), me(() => {
    be();
  }, [be]);
  const te = le(() => {
    if (P.length > 0) return P;
    const r = /* @__PURE__ */ new Set();
    E.forEach((u) => {
      u.status && r.add(u.status);
    });
    const c = Array.from(r).map((u) => ({ id: u, name: u }));
    return c.sort((u, T) => {
      const p = u.name.toLowerCase(), w = T.name.toLowerCase(), A = it.findIndex((Z) => p.includes(Z)), R = it.findIndex((Z) => w.includes(Z));
      return A !== -1 && R !== -1 ? A - R : A !== -1 ? -1 : R !== -1 ? 1 : u.name.localeCompare(T.name);
    }), c.length > 0 ? c : [
      { id: "todo", name: "Todo" },
      { id: "in_progress", name: "In Progress" },
      { id: "done", name: "Done" }
    ];
  }, [P, E]), h = le(() => {
    if (!L.trim()) return E;
    const r = L.toLowerCase();
    return E.filter(
      (c) => c.title.toLowerCase().includes(r) || c.number && String(c.number).includes(r) || c.repository && c.repository.toLowerCase().includes(r) || c.status && c.status.toLowerCase().includes(r)
    );
  }, [E, L]), I = async (r, c) => {
    var T;
    const u = (T = E.find((p) => p.id === r)) == null ? void 0 : T.status;
    k(
      (p) => p.map((w) => w.id === r ? { ...w, status: c } : w)
    );
    try {
      await e.post("/apps/github-projects/api/task/update-status", {
        owner: l,
        project_number: i,
        item_id: r,
        status: c
      });
    } catch (p) {
      s(n("app.moveTaskError", { error: (p == null ? void 0 : p.message) || String(p) }), { type: "error" }), u !== void 0 && k(
        (w) => w.map((A) => A.id === r ? { ...A, status: u } : A)
      );
    }
  }, ae = async (r, c, u, T = "after") => {
    const p = E.find((m) => m.id === r);
    if (!p) return;
    const w = p.status, A = w !== c, R = E.filter((m) => m.id !== r), Z = A ? { ...p, status: c } : p;
    let a;
    if (u) {
      const m = R.findIndex((y) => y.id === u);
      if (m !== -1) {
        const y = T === "before" ? m : m + 1;
        a = [
          ...R.slice(0, y),
          Z,
          ...R.slice(y)
        ];
      } else
        a = [...R, Z];
    } else
      a = [...R, Z];
    if (k(a), de(a), A)
      try {
        await e.post("/apps/github-projects/api/task/update-status", {
          owner: l,
          project_number: i,
          item_id: r,
          status: c
        });
      } catch (m) {
        s(n("app.moveTaskError", { error: (m == null ? void 0 : m.message) || String(m) }), { type: "error" }), k(
          (y) => y.map((G) => G.id === r ? { ...G, status: w } : G)
        );
      }
  }, O = async (r) => {
    const c = [...E];
    k((u) => u.filter((T) => T.id !== r)), ee === r && se(null);
    try {
      await e.post("/apps/github-projects/api/task/delete", {
        owner: l,
        project_number: i,
        item_id: r
      });
    } catch (u) {
      s(n("app.deleteTaskError", { error: (u == null ? void 0 : u.message) || String(u) }), { type: "error" }), k(c);
    }
  }, Ke = (r) => {
    k((c) => c.filter((u) => u.id !== r)), ee === r && se(null);
  }, Je = async (r, c, u) => {
    await e.post("/apps/github-projects/api/task/create", {
      owner: l,
      project_number: i,
      title: r,
      body: c,
      status: u
    }), await be();
  }, Qe = async (r, c) => {
    try {
      const u = await e.post("/apps/github-projects/api/column/create", {
        owner: l,
        project_number: i,
        name: r,
        color: c
      });
      if (u && u.ok && Array.isArray(u.options))
        g(u.options);
      else
        throw new Error((u == null ? void 0 : u.error) || "Unknown error");
    } catch (u) {
      throw s(n("kanban.columnCreateError", { error: (u == null ? void 0 : u.message) || String(u) }), { type: "error" }), u;
    }
  }, Xe = async (r, c, u) => {
    const T = [...P], p = [...E];
    g(
      (w) => w.map((A) => A.id === r ? { ...A, name: u } : A)
    ), k(
      (w) => w.map((A) => A.status === c ? { ...A, status: u } : A)
    );
    try {
      const w = await e.post("/apps/github-projects/api/column/rename", {
        owner: l,
        project_number: i,
        option_id: r,
        old_name: c,
        new_name: u
      });
      if (w && w.ok && Array.isArray(w.options))
        g(w.options);
      else
        throw new Error((w == null ? void 0 : w.error) || "Unknown error");
    } catch (w) {
      throw s(n("kanban.columnRenameError", { error: (w == null ? void 0 : w.message) || String(w) }), { type: "error" }), g(T), k(p), w;
    }
  }, Ae = async (r, c, u) => {
    const T = [...P];
    g(
      (p) => p.map((w) => w.id === r ? { ...w, color: u } : w)
    );
    try {
      const p = await e.post("/apps/github-projects/api/column/color", {
        owner: l,
        project_number: i,
        option_id: r,
        old_name: c,
        color: u
      });
      if (p && p.ok && Array.isArray(p.options))
        g(p.options);
      else
        throw new Error((p == null ? void 0 : p.error) || "Unknown error");
    } catch (p) {
      s(n("kanban.columnColorError", { error: (p == null ? void 0 : p.message) || String(p) }), {
        type: "error"
      }), g(T);
    }
  }, Ie = async (r) => {
    const c = [...P], u = new Map(P.map((p) => [p.id, p])), T = r.map((p) => u.get(p)).filter((p) => !!p);
    T.length > 0 && g(T);
    try {
      const p = await e.post("/apps/github-projects/api/column/reorder", {
        owner: l,
        project_number: i,
        ordered_option_ids: r
      });
      if (p && p.ok && Array.isArray(p.options))
        g(p.options);
      else
        throw new Error((p == null ? void 0 : p.error) || "Unknown error");
    } catch (p) {
      s(n("kanban.columnReorderError", { error: (p == null ? void 0 : p.message) || String(p) }), {
        type: "error"
      }), g(c);
    }
  }, ue = async (r, c) => {
    const u = [...P];
    g((T) => T.filter((p) => p.id !== r));
    try {
      const T = await e.post("/apps/github-projects/api/column/delete", {
        owner: l,
        project_number: i,
        option_id: r,
        name: c
      });
      if (T && T.ok && Array.isArray(T.options))
        g(T.options), await be();
      else
        throw new Error((T == null ? void 0 : T.error) || "Unknown error");
    } catch (T) {
      s(n("kanban.columnDeleteError", { error: (T == null ? void 0 : T.message) || String(T) }), {
        type: "error"
      }), g(u);
    }
  };
  return /* @__PURE__ */ o("div", { className: "flex flex-col h-full w-full bg-surface text-text select-none overflow-hidden", children: [
    /* @__PURE__ */ o("header", { className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-bg/70 px-4 py-2.5 text-xs min-h-[52px]", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("div", { className: "p-1.5 rounded-lg bg-accent/10 text-accent", children: /* @__PURE__ */ t(St, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "font-bold text-sm tracking-tight text-text", children: "GitHub Projects" })
        ] }),
        /* @__PURE__ */ t("div", { className: "h-4 w-[1px] bg-border hidden sm:block" }),
        /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 bg-surface border border-border rounded-lg px-2.5 py-1 text-xs shadow-2xs", children: [
          M.length > 0 ? /* @__PURE__ */ t(
            "select",
            {
              id: "project-selector",
              value: i,
              onChange: (r) => ke(parseInt(r.target.value, 10)),
              className: "bg-transparent border-none text-text font-semibold focus:outline-none cursor-pointer pr-1",
              children: M.map((r) => /* @__PURE__ */ o("option", { value: r.number, children: [
                r.owner,
                " / ",
                r.title,
                " #",
                r.number
              ] }, r.id || r.number))
            }
          ) : /* @__PURE__ */ o(lt, { children: [
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: l,
                onChange: (r) => b(r.target.value),
                className: "bg-transparent border-none w-16 text-text font-semibold focus:outline-none",
                title: n("app.ownerTooltip")
              }
            ),
            /* @__PURE__ */ t("span", { className: "text-muted", children: "/" }),
            /* @__PURE__ */ t("span", { className: "font-semibold text-text truncate max-w-[140px]", children: _ }),
            /* @__PURE__ */ t("span", { className: "text-muted", children: "#" }),
            /* @__PURE__ */ t(
              "input",
              {
                type: "number",
                value: i,
                onChange: (r) => ke(parseInt(r.target.value, 10) || 1),
                className: "bg-transparent border-none w-8 text-muted focus:outline-none",
                title: n("app.projectNumberTooltip")
              }
            )
          ] }),
          /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded-md bg-border text-[11px] font-bold text-muted ml-1", title: n("app.totalTasksTooltip"), children: E.length }),
          (D || l && i > 0) && /* @__PURE__ */ t(
            "a",
            {
              href: D || `https://github.com/users/${l}/projects/${i}`,
              target: "_blank",
              rel: "noreferrer",
              className: "text-muted hover:text-text p-0.5 ml-0.5",
              title: n("app.openProjectOnGitHub"),
              children: /* @__PURE__ */ t(Be, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ o("div", { className: "flex items-center border border-border rounded-lg overflow-hidden bg-bg/50 shadow-2xs", children: [
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => ye("board"),
              className: `px-3 py-1 font-semibold transition-all ${v === "board" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: n("app.tabBoard")
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => ye("table"),
              className: `px-3 py-1 font-semibold transition-all ${v === "table" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: n("app.tabTable")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ o("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ t(Et, { size: 13, className: "absolute left-2.5 text-muted pointer-events-none" }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              placeholder: n("app.searchPlaceholder"),
              value: L,
              onChange: (r) => W(r.target.value),
              className: "bg-bg border border-border rounded-lg pl-7 pr-2.5 py-1 text-xs text-text placeholder:text-muted/60 focus:outline-none focus:border-accent w-36 sm:w-48 transition-all"
            }
          )
        ] }),
        v === "board" && /* @__PURE__ */ o("div", { className: "flex items-center gap-1 bg-bg border border-border rounded-lg px-2 py-0.5 shadow-2xs", children: [
          /* @__PURE__ */ t(At, { size: 12, className: "text-muted" }),
          /* @__PURE__ */ o(
            "select",
            {
              id: "column-count-selector",
              value: C,
              onChange: (r) => Ee(r.target.value),
              className: "bg-transparent text-xs text-text border-none focus:outline-none cursor-pointer pr-1",
              title: n("app.visibleColumnsTooltip"),
              children: [
                /* @__PURE__ */ t("option", { value: "1", children: n("app.columns1") }),
                /* @__PURE__ */ t("option", { value: "2", children: n("app.columns2") }),
                /* @__PURE__ */ t("option", { value: "3", children: n("app.columns3") }),
                /* @__PURE__ */ t("option", { value: "4", children: n("app.columns4") }),
                /* @__PURE__ */ t("option", { value: "all", children: n("app.columnsAll") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ o(
          "button",
          {
            onClick: () => {
              pe(void 0), fe(!0);
            },
            className: "flex items-center gap-1.5 bg-accent text-accent-text hover:opacity-90 px-3 py-1 rounded-lg text-xs font-semibold transition-all shadow-xs",
            children: [
              /* @__PURE__ */ t(Le, { size: 13 }),
              /* @__PURE__ */ t("span", { children: n("app.newTask") })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: be,
            disabled: Q,
            className: "p-1.5 rounded-lg border border-border hover:bg-surface text-muted hover:text-text transition-all",
            title: n("app.refreshTasks"),
            children: /* @__PURE__ */ t(ct, { size: 13, className: Q ? "animate-spin text-accent" : "" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o("main", { className: "flex-1 overflow-x-auto overflow-y-auto p-4 bg-bg/40 min-h-0", children: [
      oe && /* @__PURE__ */ o("div", { className: "flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs mb-4", children: [
        /* @__PURE__ */ t(It, { size: 15 }),
        /* @__PURE__ */ t("span", { children: oe })
      ] }),
      Q && E.length === 0 ? /* @__PURE__ */ t(oa, { count: C === "1" ? 1 : 4 }) : v === "table" ? /* @__PURE__ */ t(
        Wt,
        {
          tasks: h,
          statusOptions: te,
          onMoveStatus: I,
          onDelete: O,
          onSelectTask: (r) => se(r.id),
          extraRowActions: (r) => /* @__PURE__ */ t(
            Ve,
            {
              task: r,
              projectTitle: _,
              projectNumber: i,
              owner: l,
              size: 13
            }
          )
        }
      ) : /* @__PURE__ */ t(
        Ut,
        {
          tasks: h,
          statusOptions: te,
          columnCount: C,
          activeColIndex: S,
          onColIndexChange: j,
          onMoveStatus: I,
          onReorderTask: ae,
          onDelete: O,
          onOpenCreate: (r) => {
            pe(r), fe(!0);
          },
          onCreateColumn: Qe,
          onRenameColumn: Xe,
          onChangeColumnColor: Ae,
          onReorderColumns: Ie,
          onDeleteColumn: ue,
          hiddenColumns: xe,
          onToggleHideColumn: we,
          onShowAllColumns: ve,
          onSelectTask: (r) => se(r.id),
          extraCardActions: (r) => /* @__PURE__ */ t(
            Ve,
            {
              task: r,
              projectTitle: _,
              projectNumber: i,
              owner: l,
              size: 12,
              className: "opacity-0 group-hover:opacity-100"
            }
          ),
          renderColumnHeaderActions: (r, c) => /* @__PURE__ */ t(
            na,
            {
              columnName: r,
              tasks: c,
              projectTitle: _,
              projectNumber: i,
              owner: l,
              size: 13
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Kt,
      {
        isOpen: he,
        onClose: () => fe(!1),
        statusOptions: te,
        initialStatus: Ce,
        onSubmit: Je
      }
    ),
    /* @__PURE__ */ t(
      Qt,
      {
        task: Ne,
        statusOptions: te,
        onClose: () => se(null),
        onMoveStatus: I,
        onRemoveFromProject: O,
        onIssueDeleted: Ke,
        headerActions: Ne ? /* @__PURE__ */ t(
          Ve,
          {
            task: Ne,
            projectTitle: _,
            projectNumber: i,
            owner: l,
            size: 14
          }
        ) : null
      }
    )
  ] });
}
export {
  ma as default
};

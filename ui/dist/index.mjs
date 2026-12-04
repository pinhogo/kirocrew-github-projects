import { jsx as t, jsxs as o, Fragment as ut } from "react/jsx-runtime";
import { useMemo as be, useRef as Ie, useState as v, useLayoutEffect as kt, useEffect as ce, useCallback as He } from "react";
import { AlertTriangle as Le, X as qe, ExternalLink as Ue, ArrowRight as yt, CheckCircle2 as $e, Trash2 as We, EyeOff as st, Eye as Ct, ChevronLeft as wt, ChevronRight as Nt, Loader2 as Me, Check as Dt, Plus as Fe, MoreHorizontal as Mt, Pencil as Tt, Circle as Pt, CircleDot as jt, RotateCcw as St, MessageSquare as Et, RefreshCw as mt, Send as At, FolderMinus as It, Ghost as it, FolderGit2 as zt, Search as Rt, Columns as Ht, AlertCircle as $t } from "lucide-react";
import { useLanguageGeneration as Gt, activeLocale as _t, useNotify as pt, useAppApi as bt, fmtDateTime as Lt, useChatLauncher as Ft } from "@kirocrew/app-sdk";
import { createPortal as nt } from "react-dom";
import { MarkdownRenderer as lt } from "@kirocrew/app-sdk/ui";
const Ot = [
  "done",
  "completed",
  "concluído",
  "concluido",
  "closed",
  "hecho",
  "completado",
  "finalizado"
];
function Ke(e) {
  return e ? Ot.includes(e.trim().toLowerCase()) : !1;
}
function ot(e) {
  const s = e.find((n) => Ke(n.name));
  return (s == null ? void 0 : s.name) || "Done";
}
function he(e) {
  if (!e) return "";
  try {
    return e.replace(/\\u([0-9a-fA-F]{4})/g, (s, n) => String.fromCharCode(parseInt(n, 16)));
  } catch {
    return e;
  }
}
const Bt = {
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
  "app.truncatedWarning": "Showing first {shown} of {total} tasks. Some items were omitted by the fetch limit.",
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
}, qt = {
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
  "app.truncatedWarning": "Mostrando las primeras {shown} de {total} tareas. Algunos elementos se omitieron por el límite de carga.",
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
}, Ut = {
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
  "app.truncatedWarning": "Exibindo as primeiras {shown} de {total} tarefas. Alguns itens foram omitidos pelo limite de carregamento.",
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
}, tt = {
  en: Bt,
  es: qt,
  "pt-BR": Ut
};
function gt(e) {
  let s = e;
  if (s === void 0)
    try {
      s = _t();
    } catch {
      s = "en";
    }
  const n = (s || "").trim().toLowerCase();
  return n.startsWith("pt") ? "pt-BR" : n.startsWith("es") ? "es" : "en";
}
function O(e, s, n) {
  const l = n ?? gt();
  let i = (tt[l] || tt.en)[e] ?? tt.en[e] ?? e;
  if (s)
    for (const [y, C] of Object.entries(s))
      i = i.replace(new RegExp(`\\{${y}\\}`, "g"), String(C));
  return i;
}
function Ne() {
  const e = Gt(), s = be(() => gt(), [e]), n = be(() => (l, g) => O(l, g, s), [s]);
  return { locale: s, t: n };
}
const we = 8;
function Oe({
  isOpen: e,
  anchorRef: s,
  onClose: n,
  children: l,
  className: g = "",
  align: i = "right",
  preferredPlacement: y = "bottom",
  offset: C = 6,
  minWidth: c = 180,
  width: N,
  role: D
}) {
  const I = Ie(null), [E, S] = v(null);
  return kt(() => {
    if (!e) {
      S(null);
      return;
    }
    const z = () => {
      const K = s.current, P = I.current;
      if (!K) return;
      const w = K.getBoundingClientRect(), T = P == null ? void 0 : P.getBoundingClientRect(), h = N ?? Math.max((T == null ? void 0 : T.width) || 0, c), G = (T == null ? void 0 : T.height) || 0, Y = window.innerHeight - w.bottom - C - we, U = w.top - C - we;
      let J = y === "top";
      y === "bottom" && G > 0 && Y < G && U > Y ? J = !0 : y === "top" && G > 0 && U < G && Y > U && (J = !1);
      let V = J ? w.top - G - C : w.bottom + C;
      if (G > 0) {
        const R = Math.max(we, window.innerHeight - G - we);
        V = Math.min(Math.max(we, V), R);
      }
      let ee = i === "right" ? w.right - h : w.left;
      const p = Math.max(we, window.innerWidth - h - we);
      ee = Math.min(Math.max(we, ee), p), S({ top: V, left: ee });
    };
    z();
    const F = window.requestAnimationFrame(z);
    return () => window.cancelAnimationFrame(F);
  }, [e, s, i, y, C, c, N]), ce(() => {
    if (!e) return;
    const z = (w) => {
      w.key === "Escape" && (w.stopPropagation(), n());
    }, F = (w) => {
      var h, G;
      const T = w.target;
      T && ((h = I.current) != null && h.contains(T) || (G = s.current) != null && G.contains(T) || n());
    }, K = () => {
      n();
    }, P = (w) => {
      var h;
      const T = w.target;
      T && ((h = I.current) != null && h.contains(T)) || n();
    };
    return document.addEventListener("keydown", z), document.addEventListener("mousedown", F), window.addEventListener("resize", K), window.addEventListener("scroll", P, !0), () => {
      document.removeEventListener("keydown", z), document.removeEventListener("mousedown", F), window.removeEventListener("resize", K), window.removeEventListener("scroll", P, !0);
    };
  }, [e, s, n]), !e || typeof document > "u" ? null : nt(
    /* @__PURE__ */ t(
      "div",
      {
        ref: I,
        role: D,
        onClick: (z) => z.stopPropagation(),
        onMouseDown: (z) => z.stopPropagation(),
        style: {
          position: "fixed",
          top: E ? `${E.top}px` : "-9999px",
          left: E ? `${E.left}px` : "-9999px",
          zIndex: 9999,
          ...N !== void 0 ? { width: `${N}px` } : { minWidth: `${c}px` },
          backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
          borderColor: "var(--border)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
          visibility: E ? "visible" : "hidden"
        },
        className: `border border-border rounded-lg overflow-hidden text-xs ${g}`,
        children: l
      }
    ),
    document.body
  );
}
function Je({
  isOpen: e,
  title: s,
  description: n,
  confirmLabel: l = "Confirmar",
  cancelLabel: g = "Cancelar",
  destructive: i = !1,
  onConfirm: y,
  onCancel: C
}) {
  return ce(() => {
    if (!e) return;
    const c = (N) => {
      N.key === "Escape" && (N.stopPropagation(), C());
    };
    return document.addEventListener("keydown", c), () => document.removeEventListener("keydown", c);
  }, [e, C]), !e || typeof document > "u" ? null : nt(
    /* @__PURE__ */ t(
      "div",
      {
        style: { zIndex: 9995 },
        className: "fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4",
        onClick: (c) => {
          c.stopPropagation(), C();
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
            onClick: (c) => c.stopPropagation(),
            children: [
              /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
                /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
                  i && /* @__PURE__ */ t(Le, { size: 15, className: "text-red-400 shrink-0" }),
                  /* @__PURE__ */ t("h3", { id: "confirm-dialog-title", className: "text-sm font-semibold text-text", children: s })
                ] }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (c) => {
                      c.stopPropagation(), C();
                    },
                    className: "text-muted hover:text-text p-1 rounded-md hover:bg-border transition-colors",
                    "aria-label": "Fechar",
                    children: /* @__PURE__ */ t(qe, { size: 14 })
                  }
                )
              ] }),
              n && /* @__PURE__ */ t("div", { className: "px-4 py-3 text-xs text-muted leading-relaxed break-words", children: n }),
              /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-2 px-4 py-3 border-t border-border/60", children: [
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: (c) => {
                      c.stopPropagation(), C();
                    },
                    className: "px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-muted hover:text-text hover:bg-border/50 transition-colors",
                    children: g
                  }
                ),
                /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    onClick: y,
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
const Wt = 180, Kt = "application/x-kan-task";
function Jt({
  task: e,
  statusOptions: s,
  onMoveStatus: n,
  onDelete: l,
  onSelectTask: g,
  extraActions: i,
  dropPosition: y,
  onCardDragOver: C,
  onCardDrop: c
}) {
  const { t: N } = Ne(), [D, I] = v(!1), [E, S] = v(!1), [z, F] = v(!1), K = Ie(null), P = Ie([]), w = Ke(e.status), T = ot(s), h = he(e.title);
  ce(() => {
    if (!D || s.length === 0) return;
    const p = s.findIndex((ne) => ne.name === e.status), R = p >= 0 ? p : 0, Q = window.requestAnimationFrame(() => {
      var ne;
      (ne = P.current[R]) == null || ne.focus();
    });
    return () => window.cancelAnimationFrame(Q);
  }, [D, s, e.status]);
  const G = (p = !1) => {
    I(!1), p && window.requestAnimationFrame(() => {
      var R;
      (R = K.current) == null || R.focus();
    });
  }, Y = (p) => {
    p.stopPropagation(), I((R) => !R);
  }, U = (p) => {
    G(!0), p !== e.status && n(e.id, p);
  }, J = (p, R, Q) => {
    var ne, ge, de, oe;
    if (p.key === "ArrowDown") {
      p.preventDefault(), p.stopPropagation();
      const ie = (R + 1) % s.length;
      (ne = P.current[ie]) == null || ne.focus();
    } else if (p.key === "ArrowUp") {
      p.preventDefault(), p.stopPropagation();
      const ie = (R - 1 + s.length) % s.length;
      (ge = P.current[ie]) == null || ge.focus();
    } else p.key === "Home" ? (p.preventDefault(), p.stopPropagation(), (de = P.current[0]) == null || de.focus()) : p.key === "End" ? (p.preventDefault(), p.stopPropagation(), (oe = P.current[s.length - 1]) == null || oe.focus()) : p.key === "Enter" || p.key === " " ? (p.preventDefault(), p.stopPropagation(), U(Q)) : p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), G(!0));
  };
  return /* @__PURE__ */ o(
    "div",
    {
      draggable: !0,
      onDragStart: (p) => {
        F(!0), I(!1), p.dataTransfer.setData(
          Kt,
          JSON.stringify({ taskId: e.id, currentStatus: e.status })
        ), p.dataTransfer.effectAllowed = "move";
      },
      onDragEnd: () => {
        F(!1);
      },
      onDragOver: (p) => C == null ? void 0 : C(p, e),
      onDrop: (p) => c == null ? void 0 : c(p, e),
      onClick: () => g == null ? void 0 : g(e),
      style: {
        boxShadow: y === "before" ? "inset 0 2px 0 0 var(--accent)" : y === "after" ? "inset 0 -2px 0 0 var(--accent)" : void 0
      },
      className: `group relative flex flex-col gap-1.5 p-2.5 rounded-lg bg-bg border border-border hover:border-border-strong hover:shadow-md transition-all overflow-hidden ${g ? "cursor-pointer" : ""} ${z ? "opacity-50" : ""}`,
      children: [
        /* @__PURE__ */ o("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
          /* @__PURE__ */ t("span", { className: "text-xs font-semibold leading-snug line-clamp-2 text-text min-w-0 flex-1 break-words", children: he(e.title) }),
          (i || e.url) && /* @__PURE__ */ o(
            "div",
            {
              className: "flex items-center gap-0.5 shrink-0",
              onClick: (p) => p.stopPropagation(),
              children: [
                i,
                e.url && /* @__PURE__ */ t(
                  "a",
                  {
                    href: e.url,
                    target: "_blank",
                    rel: "noreferrer",
                    draggable: !1,
                    onClick: (p) => p.stopPropagation(),
                    className: "text-muted hover:text-text opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 transition-opacity p-0.5 shrink-0",
                    title: N("taskCard.openOnGitHub"),
                    "aria-label": N("taskCard.openOnGitHub"),
                    children: /* @__PURE__ */ t(Ue, { size: 12 })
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
            ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] bg-border px-1.5 py-0.2 rounded font-mono font-medium shrink-0", children: N("taskCard.draft") }),
            e.repository && /* @__PURE__ */ t("span", { className: "text-muted/60 text-[10px] truncate min-w-0", children: e.repository })
          ] }),
          /* @__PURE__ */ o("div", { className: "flex items-center gap-0.5 shrink-0", onClick: (p) => p.stopPropagation(), children: [
            /* @__PURE__ */ o("div", { className: "relative", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  ref: K,
                  type: "button",
                  onClick: Y,
                  className: `p-1 rounded hover:bg-border text-muted hover:text-text transition-all ${D ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100"}`,
                  title: N("taskCard.moveToAnotherStatus"),
                  "aria-label": N("taskCard.moveToAnotherStatus"),
                  "aria-haspopup": "menu",
                  "aria-expanded": D,
                  children: /* @__PURE__ */ t(yt, { size: 13 })
                }
              ),
              /* @__PURE__ */ o(
                Oe,
                {
                  isOpen: D,
                  anchorRef: K,
                  onClose: () => G(!1),
                  align: "right",
                  preferredPlacement: "top",
                  offset: 4,
                  minWidth: Wt,
                  role: "menu",
                  className: "py-1",
                  children: [
                    /* @__PURE__ */ t(
                      "div",
                      {
                        style: { backgroundColor: "var(--bg, #16161c)" },
                        className: "px-2.5 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/60",
                        children: N("taskCard.moveTaskTo")
                      }
                    ),
                    /* @__PURE__ */ t("div", { className: "max-h-48 overflow-y-auto py-0.5", children: s.map((p, R) => /* @__PURE__ */ t(
                      "button",
                      {
                        ref: (Q) => {
                          P.current[R] = Q;
                        },
                        type: "button",
                        role: "menuitemradio",
                        "aria-checked": p.name === e.status,
                        onClick: (Q) => {
                          Q.stopPropagation(), U(p.name);
                        },
                        onKeyDown: (Q) => J(Q, R, p.name),
                        className: `w-full text-left px-2.5 py-1.5 hover:bg-border focus:bg-border focus:outline-none transition-colors truncate ${p.name === e.status ? "text-accent font-semibold" : "text-text"}`,
                        children: p.name
                      },
                      p.id
                    )) })
                  ]
                }
              )
            ] }),
            !w && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (p) => {
                  p.stopPropagation(), n(e.id, T);
                },
                title: N("taskCard.completeTask"),
                "aria-label": N("taskCard.completeTask"),
                className: "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 hover:text-emerald-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t($e, { size: 13 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (p) => {
                  p.stopPropagation(), S(!0);
                },
                title: N("taskCard.removeFromProject"),
                "aria-label": N("taskCard.removeFromProject"),
                className: "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus:opacity-100 focus-visible:opacity-100 hover:text-red-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t(We, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ t(
          Je,
          {
            isOpen: E,
            title: N("taskCard.removeFromProject"),
            description: N("taskCard.deleteConfirm", { title: h }),
            destructive: !0,
            onCancel: () => S(!1),
            onConfirm: () => {
              S(!1), l(e.id);
            }
          }
        )
      ]
    }
  );
}
const _e = [
  { id: "GRAY", hex: "#71717a", border: "rgba(113,113,122,0.32)", bg: "rgba(113,113,122,0.10)" },
  { id: "BLUE", hex: "#3b82f6", border: "rgba(59,130,246,0.32)", bg: "rgba(59,130,246,0.10)" },
  { id: "GREEN", hex: "#10b981", border: "rgba(16,185,129,0.32)", bg: "rgba(16,185,129,0.10)" },
  { id: "YELLOW", hex: "#eab308", border: "rgba(234,179,8,0.32)", bg: "rgba(234,179,8,0.10)" },
  { id: "ORANGE", hex: "#f97316", border: "rgba(249,115,22,0.32)", bg: "rgba(249,115,22,0.10)" },
  { id: "RED", hex: "#ef4444", border: "rgba(239,68,68,0.32)", bg: "rgba(239,68,68,0.10)" },
  { id: "PINK", hex: "#ec4899", border: "rgba(236,72,153,0.32)", bg: "rgba(236,72,153,0.10)" },
  { id: "PURPLE", hex: "#a855f7", border: "rgba(168,85,247,0.32)", bg: "rgba(168,85,247,0.10)" }
], Qt = {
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
function Xt({
  tasks: e,
  statusOptions: s,
  columnCount: n,
  activeColIndex: l,
  onColIndexChange: g,
  onMoveStatus: i,
  onReorderTask: y,
  onDelete: C,
  onOpenCreate: c,
  onCreateColumn: N,
  onRenameColumn: D,
  onChangeColumnColor: I,
  onReorderColumns: E,
  onDeleteColumn: S,
  hiddenColumns: z = [],
  onToggleHideColumn: F,
  onShowAllColumns: K,
  onSelectTask: P,
  extraCardActions: w,
  renderColumnHeaderActions: T
}) {
  const { t: h } = Ne(), G = pt(), [Y, U] = v(null), [J, V] = v(null), [ee, p] = v(null), [R, Q] = v(null), [ne, ge] = v(!1), [de, oe] = v(""), [ie, Te] = v("BLUE"), [Z, te] = v(!1), [ue, me] = v(null), [xe, ve] = v(""), [Ce, Pe] = v(!1), [re, ke] = v(null), De = Ie(null), [le, ae] = v(null), ye = Ie(null), [pe, k] = v(null), A = "application/x-kan-task", B = "application/x-kan-column", _ = (a, m, x) => {
    p(m), ke(null), ae(null), a.dataTransfer.setData(
      B,
      JSON.stringify({ optionId: m, colName: x })
    ), a.dataTransfer.effectAllowed = "move";
  }, Ge = () => {
    p(null), Q(null);
  }, ze = (a, m, x) => {
    const j = a.dataTransfer.types.includes(A), L = a.dataTransfer.types.includes(B);
    if (!(!j && !L)) {
      if (a.preventDefault(), a.dataTransfer.dropEffect = "move", L && ee && x && ee !== x) {
        const q = a.currentTarget.getBoundingClientRect(), W = a.clientX < q.left + q.width / 2 ? "left" : "right";
        Q(
          (X) => (X == null ? void 0 : X.optionId) === x && X.side === W ? X : { optionId: x, side: W }
        );
        return;
      }
      j && !ee && Y !== m && U(m);
    }
  }, Qe = (a, m) => {
    a.currentTarget.contains(a.relatedTarget) || (U((x) => x === m ? null : x), V(null), Q(null));
  }, Re = (a, m, x) => {
    if (ee || !a.dataTransfer.types.includes(A)) return;
    a.preventDefault(), a.stopPropagation(), a.dataTransfer.dropEffect = "move", Y !== x && U(x);
    const j = a.currentTarget.getBoundingClientRect(), L = a.clientY < j.top + j.height / 2 ? "before" : "after";
    V(
      (q) => (q == null ? void 0 : q.taskId) === m.id && q.position === L ? q : { taskId: m.id, position: L }
    );
  }, Xe = (a, m, x) => {
    if (ee || !a.dataTransfer.types.includes(A)) return;
    a.preventDefault(), a.stopPropagation();
    const j = a.currentTarget.getBoundingClientRect(), L = a.clientY < j.top + j.height / 2 ? "before" : "after";
    U(null), V(null);
    const q = a.dataTransfer.getData(A);
    if (q)
      try {
        const W = JSON.parse(q);
        if (!W.taskId || W.taskId === m.id) return;
        y ? y(W.taskId, x, m.id, L) : W.currentStatus !== x && i(W.taskId, x);
      } catch {
      }
  }, Ye = (a, m, x) => {
    const j = a.dataTransfer.types.includes(A), L = a.dataTransfer.types.includes(B);
    if (!j && !L) return;
    a.preventDefault();
    const q = (R == null ? void 0 : R.side) ?? "right";
    if (U(null), V(null), Q(null), p(null), L) {
      const W = a.dataTransfer.getData(B);
      if (!W) return;
      try {
        const X = JSON.parse(W);
        if (!X.optionId || !x || X.optionId === x || !E) return;
        const $ = s.map((et) => et.id).filter(Boolean).filter((et) => et !== X.optionId), se = $.indexOf(x);
        if (se === -1) return;
        const Ae = q === "left" ? se : se + 1, vt = [
          ...$.slice(0, Ae),
          X.optionId,
          ...$.slice(Ae)
        ];
        E(vt);
      } catch {
      }
      return;
    }
    if (j) {
      const W = a.dataTransfer.getData(A);
      if (!W) return;
      try {
        const X = JSON.parse(W);
        if (!X.taskId) return;
        y ? y(X.taskId, m) : X.currentStatus !== m && i(X.taskId, m);
      } catch {
      }
    }
  }, je = be(() => {
    const a = /* @__PURE__ */ new Map();
    return s.forEach(
      (m) => a.set(m.name, { optionId: m.id, color: m.color, items: [] })
    ), e.forEach((m) => {
      const x = m.status || h("kanban.noStatus");
      a.has(x) || a.set(x, { items: [] }), a.get(x).items.push(m);
    }), Array.from(a.entries()).map(([m, x]) => ({
      name: m,
      optionId: x.optionId,
      color: x.color,
      items: x.items,
      count: x.items.length
    }));
  }, [e, s, h]), Se = be(() => new Set(z), [z]), fe = be(
    () => je.filter((a) => !Se.has(a.name)),
    [je, Se]
  ), Ee = be(
    () => je.filter((a) => Se.has(a.name)),
    [je, Se]
  ), Ve = be(() => {
    if (fe.length === 0) return [];
    if (n === "all") return fe;
    const a = Math.max(1, parseInt(n, 10) || 1), m = Math.min(l, Math.max(0, fe.length - a));
    return fe.slice(m, m + a);
  }, [fe, n, l]), r = l > 0, b = n !== "all" && l + (parseInt(n, 10) || 1) < fe.length, u = (a, m) => {
    if (m) {
      const j = _e.find((L) => L.id === m.toUpperCase());
      if (j) return { hex: j.hex, border: j.border };
    }
    const x = a.toLowerCase();
    for (const [j, L] of Object.entries(Qt))
      if (x.includes(j)) return { hex: L, border: "var(--border)" };
    return { hex: "#71717a", border: "var(--border)" };
  }, d = async (a) => {
    a.preventDefault();
    const m = de.trim();
    if (!(!m || !N)) {
      if (s.some((x) => x.name.trim().toLowerCase() === m.toLowerCase())) {
        G(h("kanban.duplicateColumn"), { type: "error" });
        return;
      }
      te(!0);
      try {
        await N(m, ie), oe(""), ge(!1);
      } finally {
        te(!1);
      }
    }
  }, f = (a, m) => {
    me(a), ve(m);
  }, M = () => {
    me(null), ve("");
  }, H = async (a, m) => {
    const x = xe.trim();
    if (!x || x === m || !D) {
      M();
      return;
    }
    if (s.some(
      (j) => j.id !== a && j.name.trim().toLowerCase() === x.toLowerCase()
    )) {
      G(h("kanban.duplicateColumn"), { type: "error" });
      return;
    }
    Pe(!0);
    try {
      await D(a, m, x), M();
    } finally {
      Pe(!1);
    }
  };
  return /* @__PURE__ */ o("div", { className: "flex flex-col gap-3 h-full", children: [
    Ee.length > 0 && F && /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 flex-wrap px-1 text-[11px] text-muted select-none", children: [
      /* @__PURE__ */ t(st, { size: 12, className: "shrink-0" }),
      /* @__PURE__ */ t("span", { className: "font-medium", children: h("kanban.hiddenColumns", { count: Ee.length }) }),
      Ee.map((a) => /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => F(a.name),
          className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border bg-bg hover:border-accent text-text transition-colors",
          children: [
            /* @__PURE__ */ t(Ct, { size: 10 }),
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
      K && Ee.length > 1 && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: K,
          className: "text-accent hover:underline font-medium ml-1",
          children: h("kanban.showAllColumns")
        }
      )
    ] }),
    n !== "all" && fe.length > 1 && /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-1 select-none", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !r,
            onClick: () => g(Math.max(0, l - 1)),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: h("kanban.prevColumn"),
            children: /* @__PURE__ */ t(wt, { size: 14 })
          }
        ),
        /* @__PURE__ */ t("span", { className: "text-xs text-muted font-medium", children: h("kanban.columnOf", { current: l + 1, total: fe.length }) }),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !b,
            onClick: () => g(l + 1),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: h("kanban.nextColumn"),
            children: /* @__PURE__ */ t(Nt, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "hidden sm:flex items-center gap-1 overflow-x-auto max-w-[60%] py-0.5", children: fe.map((a, m) => /* @__PURE__ */ o(
        "button",
        {
          onClick: () => g(m),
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
      Ve.map((a) => {
        const m = u(a.name, a.color), x = n === "1", j = Y === a.name, L = !!(a.optionId && ue === a.optionId), q = !!(a.optionId && D), W = !!(a.optionId && I), X = !!(a.optionId && E && !L), Ze = a.optionId && (R == null ? void 0 : R.optionId) === a.optionId ? R.side : null;
        return /* @__PURE__ */ o(
          "div",
          {
            onDragOver: ($) => ze($, a.name, a.optionId),
            onDragLeave: ($) => Qe($, a.name),
            onDrop: ($) => Ye($, a.name, a.optionId),
            style: {
              borderColor: j ? "var(--accent)" : m.border,
              boxShadow: Ze === "left" ? "-3px 0 0 0 var(--accent)" : Ze === "right" ? "3px 0 0 0 var(--accent)" : void 0,
              opacity: a.optionId && ee === a.optionId ? 0.5 : 1
            },
            className: `flex flex-col rounded-xl border overflow-hidden shadow-xs flex-shrink-0 transition-all ${j ? "bg-accent/10 ring-1 ring-accent/40" : "bg-surface/90"} ${x ? "w-full min-w-0" : "w-[250px] sm:w-[272px]"}`,
            children: [
              /* @__PURE__ */ o(
                "div",
                {
                  draggable: X,
                  onDragStart: ($) => X && a.optionId && _($, a.optionId, a.name),
                  onDragEnd: Ge,
                  className: `group/col flex items-center justify-between gap-1.5 px-3 py-2 border-b border-border bg-bg/50 select-none ${X ? "cursor-grab active:cursor-grabbing" : ""}`,
                  children: [
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          disabled: !W,
                          onClick: ($) => {
                            $.stopPropagation(), !(!W || !a.optionId) && (De.current = $.currentTarget, ke(
                              (se) => (se == null ? void 0 : se.optionId) === a.optionId ? null : { optionId: a.optionId, name: a.name }
                            ));
                          },
                          title: W ? h("kanban.changeColor") : void 0,
                          style: {
                            width: "10px",
                            height: "10px",
                            borderRadius: "9999px",
                            backgroundColor: m.hex,
                            flexShrink: 0,
                            cursor: W ? "pointer" : "default"
                          },
                          className: W ? "hover:scale-125 transition-transform" : ""
                        }
                      ),
                      L && a.optionId ? /* @__PURE__ */ o("div", { className: "flex items-center gap-1 min-w-0 flex-1", children: [
                        /* @__PURE__ */ t(
                          "input",
                          {
                            type: "text",
                            autoFocus: !0,
                            value: xe,
                            disabled: Ce,
                            onChange: ($) => ve($.target.value),
                            onKeyDown: ($) => {
                              $.key === "Enter" ? ($.preventDefault(), H(a.optionId, a.name)) : $.key === "Escape" && M();
                            },
                            className: "w-full min-w-0 bg-bg border border-accent rounded px-1.5 py-0.5 text-xs font-semibold text-text focus:outline-none"
                          }
                        ),
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            disabled: Ce,
                            onClick: () => H(a.optionId, a.name),
                            className: "p-0.5 rounded text-emerald-400 hover:bg-border shrink-0",
                            title: h("kanban.saveColumn"),
                            children: Ce ? /* @__PURE__ */ t(Me, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ t(Dt, { size: 12 })
                          }
                        ),
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            disabled: Ce,
                            onClick: M,
                            className: "p-0.5 rounded text-muted hover:text-text hover:bg-border shrink-0",
                            title: h("createModal.cancel"),
                            children: /* @__PURE__ */ t(qe, { size: 12 })
                          }
                        )
                      ] }) : /* @__PURE__ */ t(
                        "span",
                        {
                          onDoubleClick: () => q && a.optionId && f(a.optionId, a.name),
                          title: q ? `${a.name} (${h("kanban.renameColumn")})` : a.name,
                          className: "font-semibold text-xs tracking-tight uppercase truncate",
                          children: a.name
                        }
                      )
                    ] }),
                    !L && /* @__PURE__ */ o("div", { className: "flex items-center gap-0.5 shrink-0", children: [
                      /* @__PURE__ */ t("span", { className: "px-1.5 py-0.5 rounded-full bg-border/80 text-[11px] font-bold text-muted", children: a.count }),
                      T == null ? void 0 : T(a.name, a.items),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: () => c(a.name),
                          className: "p-1 rounded text-muted hover:text-text hover:bg-border transition-colors",
                          title: h("kanban.addTaskInColumn", { column: a.name }),
                          children: /* @__PURE__ */ t(Fe, { size: 13 })
                        }
                      ),
                      (q || F || a.optionId && S) && /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: ($) => {
                            $.stopPropagation(), ye.current = $.currentTarget, ae(
                              (se) => (se == null ? void 0 : se.name) === a.name ? null : { optionId: a.optionId, name: a.name, color: a.color }
                            );
                          },
                          className: "p-1 rounded text-muted hover:text-text hover:bg-border transition-colors",
                          title: h("kanban.columnOptions"),
                          children: /* @__PURE__ */ t(Mt, { size: 13 })
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "flex flex-col gap-1.5 p-2 max-h-[calc(100vh-240px)] min-h-[120px] overflow-y-auto", children: a.items.length === 0 ? /* @__PURE__ */ o("div", { className: "flex flex-col items-center justify-center p-6 text-muted text-xs border border-dashed border-border/80 rounded-lg text-center", children: [
                /* @__PURE__ */ t("span", { children: h("kanban.emptyColumn") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => c(a.name),
                    className: "mt-2 text-accent hover:underline text-[11px] font-medium",
                    children: h("kanban.createTaskHere")
                  }
                )
              ] }) : a.items.map(($) => /* @__PURE__ */ t(
                Jt,
                {
                  task: $,
                  statusOptions: s,
                  onMoveStatus: i,
                  onDelete: C,
                  onSelectTask: P,
                  extraActions: w == null ? void 0 : w($),
                  dropPosition: (J == null ? void 0 : J.taskId) === $.id ? J.position : null,
                  onCardDragOver: (se, Ae) => Re(se, Ae, a.name),
                  onCardDrop: (se, Ae) => Xe(se, Ae, a.name)
                },
                $.id
              )) })
            ]
          },
          a.optionId || a.name
        );
      }),
      N && /* @__PURE__ */ t("div", { className: "flex-shrink-0 w-[230px]", children: ne ? /* @__PURE__ */ o(
        "form",
        {
          onSubmit: d,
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
                disabled: Z,
                placeholder: h("kanban.newColumnPlaceholder"),
                value: de,
                onChange: (a) => oe(a.target.value),
                onKeyDown: (a) => {
                  a.key === "Escape" && (ge(!1), oe(""));
                },
                className: "bg-bg border border-border rounded-lg px-2.5 py-1.5 text-xs text-text focus:outline-none focus:border-accent"
              }
            ),
            /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ o("span", { className: "text-[11px] text-muted", children: [
                h("kanban.columnColor"),
                ":"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: _e.map((a) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => Te(a.id),
                  title: a.id,
                  style: {
                    width: "16px",
                    height: "16px",
                    borderRadius: "9999px",
                    backgroundColor: a.hex,
                    outline: ie === a.id ? "2px solid var(--accent)" : "none",
                    outlineOffset: "2px",
                    opacity: ie === a.id ? 1 : 0.72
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
                  disabled: Z,
                  onClick: () => {
                    ge(!1), oe("");
                  },
                  className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text transition-colors",
                  children: h("createModal.cancel")
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "submit",
                  disabled: Z || !de.trim(),
                  className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-text hover:opacity-90 font-medium disabled:opacity-50",
                  children: [
                    Z && /* @__PURE__ */ t(Me, { size: 12, className: "animate-spin" }),
                    /* @__PURE__ */ t("span", { children: h("kanban.saveColumn") })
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
          onClick: () => ge(!0),
          className: "w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-dashed border-border hover:border-accent text-muted hover:text-text bg-bg/30 hover:bg-bg/60 text-xs font-medium transition-all",
          children: [
            /* @__PURE__ */ t(Fe, { size: 14 }),
            /* @__PURE__ */ t("span", { children: h("kanban.addColumn") })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ t(
      Oe,
      {
        isOpen: !!re,
        anchorRef: De,
        onClose: () => ke(null),
        align: "left",
        preferredPlacement: "bottom",
        minWidth: 172,
        className: "rounded-xl p-2.5 text-xs",
        children: re && /* @__PURE__ */ o("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ t("span", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted", children: h("kanban.changeColor") }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: _e.map((a) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              title: a.id,
              onClick: () => {
                const m = re;
                ke(null), I == null || I(m.optionId, m.name, a.id);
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
      Oe,
      {
        isOpen: !!le,
        anchorRef: ye,
        onClose: () => ae(null),
        align: "right",
        preferredPlacement: "bottom",
        minWidth: 196,
        className: "rounded-xl py-1 text-xs",
        children: le && /* @__PURE__ */ o("div", { className: "flex flex-col", children: [
          le.optionId && D && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = le;
                ae(null), f(a.optionId, a.name);
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors",
              children: [
                /* @__PURE__ */ t(Tt, { size: 12, className: "text-muted" }),
                /* @__PURE__ */ t("span", { children: h("kanban.renameColumn") })
              ]
            }
          ),
          le.optionId && I && /* @__PURE__ */ o("div", { className: "px-3 py-1.5 border-y border-border/50 my-0.5 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ t("span", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted", children: h("kanban.changeColor") }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: _e.map((a) => {
              var m;
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  title: a.id,
                  onClick: () => {
                    const x = le;
                    ae(null), I(x.optionId, x.name, a.id);
                  },
                  style: {
                    width: "15px",
                    height: "15px",
                    borderRadius: "9999px",
                    backgroundColor: a.hex,
                    outline: ((m = le.color) == null ? void 0 : m.toUpperCase()) === a.id ? "2px solid var(--accent)" : "none",
                    outlineOffset: "1px"
                  },
                  className: "hover:scale-115 transition-transform"
                },
                a.id
              );
            }) })
          ] }),
          F && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = le.name;
                ae(null), F(a);
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-text hover:bg-border transition-colors",
              children: [
                /* @__PURE__ */ t(st, { size: 12, className: "text-muted" }),
                /* @__PURE__ */ t("span", { children: h("kanban.hideColumn") })
              ]
            }
          ),
          le.optionId && S && s.length > 1 && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => {
                const a = le;
                ae(null), k({ optionId: a.optionId, name: a.name });
              },
              className: "flex items-center gap-2 px-3 py-1.5 text-left text-red-400 hover:bg-red-500/10 transition-colors",
              children: [
                /* @__PURE__ */ t(We, { size: 12 }),
                /* @__PURE__ */ t("span", { children: h("kanban.deleteColumn") })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ t(
      Je,
      {
        isOpen: !!pe,
        title: h("kanban.deleteColumn"),
        description: pe ? h("kanban.deleteColumnConfirm", { column: pe.name }) : "",
        confirmLabel: h("kanban.deleteColumn"),
        cancelLabel: h("createModal.cancel"),
        destructive: !0,
        onCancel: () => k(null),
        onConfirm: () => {
          pe && (S == null || S(pe.optionId, pe.name)), k(null);
        }
      }
    )
  ] });
}
function Yt({
  tasks: e,
  statusOptions: s,
  onMoveStatus: n,
  onDelete: l,
  onSelectTask: g,
  extraRowActions: i
}) {
  const { t: y } = Ne(), [C, c] = v(null);
  if (e.length === 0)
    return /* @__PURE__ */ t("div", { className: "flex flex-col items-center justify-center p-12 text-muted text-xs border border-dashed border-border rounded-xl", children: y("table.emptyFilter") });
  const N = ot(s);
  return /* @__PURE__ */ o("div", { className: "w-full bg-surface border border-border rounded-xl overflow-hidden shadow-xs text-xs flex flex-col max-h-[calc(100vh-170px)]", children: [
    /* @__PURE__ */ t("div", { className: "overflow-x-auto overflow-y-auto flex-1", children: /* @__PURE__ */ o("table", { className: "w-full text-left border-collapse", children: [
      /* @__PURE__ */ t("thead", { className: "sticky top-0 bg-surface border-b border-border z-10", children: /* @__PURE__ */ o("tr", { className: "text-muted font-semibold select-none bg-bg/80", children: [
        /* @__PURE__ */ t("th", { className: "p-3 w-1/2", children: y("table.headerTitle") }),
        /* @__PURE__ */ t("th", { className: "p-3 w-48", children: y("table.headerStatus") }),
        /* @__PURE__ */ t("th", { className: "p-3 w-40", children: y("table.headerRepository") }),
        /* @__PURE__ */ t("th", { className: "p-3 text-right w-32", children: y("table.headerActions") })
      ] }) }),
      /* @__PURE__ */ t("tbody", { className: "divide-y divide-border/60", children: e.map((D) => {
        const I = Ke(D.status);
        return /* @__PURE__ */ o("tr", { className: "hover:bg-bg/40 transition-colors group", children: [
          /* @__PURE__ */ t("td", { className: "p-3 font-medium text-text", children: /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
            I ? /* @__PURE__ */ t($e, { size: 15, className: "text-emerald-500 shrink-0" }) : /* @__PURE__ */ t(Pt, { size: 15, className: "text-muted shrink-0" }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => g == null ? void 0 : g(D),
                className: `font-semibold text-xs leading-relaxed text-left ${g ? "hover:text-accent cursor-pointer transition-colors" : ""}`,
                children: he(D.title)
              }
            ),
            D.number && /* @__PURE__ */ o("span", { className: "font-mono text-[10px] text-muted shrink-0", children: [
              "#",
              D.number
            ] }),
            D.url && /* @__PURE__ */ t(
              "a",
              {
                href: D.url,
                target: "_blank",
                rel: "noreferrer",
                onClick: (E) => E.stopPropagation(),
                className: "text-muted hover:text-text p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0",
                title: y("table.openOnGitHub"),
                children: /* @__PURE__ */ t(Ue, { size: 12 })
              }
            )
          ] }) }),
          /* @__PURE__ */ t("td", { className: "p-3", children: /* @__PURE__ */ t(
            "select",
            {
              value: D.status,
              onChange: (E) => n(D.id, E.target.value),
              className: "bg-bg border border-border rounded-lg px-2 py-1 text-[11px] text-text font-medium focus:outline-none focus:border-accent cursor-pointer max-w-[180px] truncate",
              children: s.map((E) => /* @__PURE__ */ t("option", { value: E.name, children: E.name }, E.id))
            }
          ) }),
          /* @__PURE__ */ t("td", { className: "p-3 text-muted", children: D.repository ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] truncate block max-w-[160px]", children: D.repository }) : /* @__PURE__ */ t("span", { className: "text-muted/50", children: "-" }) }),
          /* @__PURE__ */ t("td", { className: "p-3 text-right", children: /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-1.5", children: [
            i == null ? void 0 : i(D),
            !I && /* @__PURE__ */ t(
              "button",
              {
                onClick: () => n(D.id, N),
                className: "px-2.5 py-1 bg-surface border border-border hover:bg-border text-text rounded-md text-[11px] font-medium transition-all",
                children: y("table.complete")
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                onClick: () => c(D),
                className: "p-1 rounded text-muted hover:text-red-400 hover:bg-border transition-all",
                title: y("table.deleteTask"),
                children: /* @__PURE__ */ t(We, { size: 13 })
              }
            )
          ] }) })
        ] }, D.id);
      }) })
    ] }) }),
    /* @__PURE__ */ t(
      Je,
      {
        isOpen: C !== null,
        title: y("table.deleteTask"),
        description: C ? y("table.deleteConfirm", { title: he(C.title) }) : void 0,
        destructive: !0,
        onCancel: () => c(null),
        onConfirm: () => {
          if (C) {
            const D = C.id;
            c(null), l(D);
          }
        }
      }
    )
  ] });
}
function Vt({
  isOpen: e,
  onClose: s,
  statusOptions: n,
  initialStatus: l,
  onSubmit: g
}) {
  var P;
  const { t: i } = Ne(), [y, C] = v(""), [c, N] = v(""), [D, I] = v(l || (((P = n[0]) == null ? void 0 : P.name) ?? "Todo")), [E, S] = v(!1), [z, F] = v(null);
  if (ce(() => {
    if (l)
      I(l);
    else if (n.length > 0) {
      const w = n.find((T) => T.name.toLowerCase().includes("to do") || T.name.toLowerCase().includes("todo")) || n[0];
      I(w.name);
    }
  }, [l, n]), ce(() => {
    const w = (T) => {
      T.key === "Escape" && e && s();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [e, s]), !e) return null;
  const K = async (w) => {
    if (w.preventDefault(), !!y.trim()) {
      S(!0), F(null);
      try {
        await g(y.trim(), c.trim(), D), C(""), N(""), s();
      } catch (T) {
        F((T == null ? void 0 : T.message) || i("createModal.errorFallback"));
      } finally {
        S(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4", children: /* @__PURE__ */ o("div", { className: "w-full max-w-md bg-surface border border-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150", children: [
    /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border bg-bg/80", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(Fe, { size: 16, className: "text-accent" }),
        /* @__PURE__ */ t("span", { className: "font-semibold text-sm text-text", children: i("createModal.title") })
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          onClick: s,
          className: "text-muted hover:text-text p-1 rounded-md transition-colors",
          children: /* @__PURE__ */ t(qe, { size: 15 })
        }
      )
    ] }),
    /* @__PURE__ */ o("form", { onSubmit: K, className: "flex flex-col gap-3.5 p-4 text-xs", children: [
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
            value: y,
            onChange: (w) => C(w.target.value),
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
            value: c,
            onChange: (w) => N(w.target.value),
            className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-none transition-colors"
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: i("createModal.statusLabel") }),
        /* @__PURE__ */ t(
          "select",
          {
            value: D,
            onChange: (w) => I(w.target.value),
            className: "bg-bg border border-border rounded-lg px-2.5 py-2 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
            children: n.map((w) => /* @__PURE__ */ t("option", { value: w.name, children: w.name }, w.id))
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { className: "flex items-center justify-end gap-2 pt-2 border-t border-border mt-2", children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: s,
            disabled: E,
            className: "px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-all",
            children: i("createModal.cancel")
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "submit",
            disabled: E || !y.trim(),
            className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
            children: [
              E && /* @__PURE__ */ t(Me, { size: 13, className: "animate-spin" }),
              /* @__PURE__ */ t("span", { children: i(E ? "createModal.creating" : "createModal.create") })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function Zt(e) {
  if (!e) return "";
  try {
    return Lt(e) || e;
  } catch {
    return e;
  }
}
function ea({
  task: e,
  statusOptions: s,
  onClose: n,
  onMoveStatus: l,
  onRemoveFromProject: g,
  onIssueDeleted: i,
  headerActions: y
}) {
  const C = bt(), { t: c } = Ne(), [N, D] = v(!1), [I, E] = v(null), [S, z] = v(null), [F, K] = v(null), [P, w] = v([]), [T, h] = v([]), [G, Y] = v([]), [U, J] = v(""), [V, ee] = v(!1), [p, R] = v(!1), [Q, ne] = v(!1), [ge, de] = v(!1), [oe, ie] = v(!1), [Te, Z] = v(null), te = !!(e != null && e.repository && (e != null && e.number));
  ce(() => {
    if (!e) return;
    const k = (A) => {
      A.key === "Escape" && n();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [e, n]), ce(() => {
    z(null), K(null), w([]), h([]), Y([]), E(null), Z(null), J(""), ne(!1);
  }, [e == null ? void 0 : e.id]);
  const ue = He(
    async (k, A, B) => {
      D(!0), E(null);
      try {
        const _ = await C.post(
          "/apps/github-projects/api/issue/details",
          { repository: k, number: A }
        );
        if (B != null && B()) return;
        _ && _.ok ? (z((_.state || "OPEN").toUpperCase()), typeof _.body == "string" && K(_.body), w(Array.isArray(_.comments) ? _.comments : []), h(Array.isArray(_.labels) ? _.labels : []), Y(Array.isArray(_.assignees) ? _.assignees : [])) : E((_ == null ? void 0 : _.error) || "Failed to load issue details.");
      } catch (_) {
        if (B != null && B()) return;
        E((_ == null ? void 0 : _.message) || "Failed to load issue details.");
      } finally {
        B != null && B() || D(!1);
      }
    },
    [C]
  );
  if (ce(() => {
    if (!e || !e.repository || !e.number) return;
    let k = !1;
    return ue(e.repository, e.number, () => k), () => {
      k = !0;
    };
  }, [e == null ? void 0 : e.id, e == null ? void 0 : e.repository, e == null ? void 0 : e.number, ue]), !e) return null;
  const me = he(e.title), xe = F !== null ? F : e.body || "", ve = he(xe).trim(), Ce = Ke(e.status), Pe = ot(s), re = S === "CLOSED", ke = s.some((k) => k.name === e.status) ? s : e.status ? [{ id: e.status, name: e.status }, ...s] : s, De = async (k) => {
    if (k.preventDefault(), !(!e.repository || !e.number || !U.trim())) {
      ee(!0), Z(null);
      try {
        const A = await C.post(
          "/apps/github-projects/api/issue/comment",
          {
            repository: e.repository,
            number: e.number,
            body: U.trim()
          }
        );
        A && A.ok ? (J(""), await ue(e.repository, e.number)) : Z((A == null ? void 0 : A.error) || c("taskDetail.commentError"));
      } catch (A) {
        Z((A == null ? void 0 : A.message) || c("taskDetail.commentError"));
      } finally {
        ee(!1);
      }
    }
  }, le = async () => {
    if (!e.repository || !e.number) return;
    const k = re ? "reopen" : "close";
    R(!0), Z(null);
    try {
      const A = await C.post(
        "/apps/github-projects/api/issue/state",
        {
          repository: e.repository,
          number: e.number,
          action: k
        }
      );
      A && A.ok ? z((A.state || (k === "close" ? "CLOSED" : "OPEN")).toUpperCase()) : Z((A == null ? void 0 : A.error) || c("taskDetail.stateError"));
    } catch (A) {
      Z((A == null ? void 0 : A.message) || c("taskDetail.stateError"));
    } finally {
      R(!1);
    }
  }, ae = () => {
    de(!0);
  }, ye = async () => {
    if (!(!e.repository || !e.number)) {
      ie(!0), Z(null);
      try {
        const k = await C.post(
          "/apps/github-projects/api/issue/delete",
          {
            repository: e.repository,
            number: e.number
          }
        );
        k && k.ok ? (i == null || i(e.id), n()) : Z((k == null ? void 0 : k.error) || c("taskDetail.deleteError"));
      } catch (k) {
        Z((k == null ? void 0 : k.message) || c("taskDetail.deleteError"));
      } finally {
        ie(!1);
      }
    }
  }, pe = /* @__PURE__ */ o(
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
      onClick: (k) => {
        k.target === k.currentTarget && n();
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-label": me,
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
                        ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-semibold text-muted bg-border px-1.5 py-0.5 rounded uppercase", children: c("taskDetail.badgeDraft") }),
                        e.repository && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono text-muted truncate max-w-[260px]", children: e.repository }),
                        te && S && /* @__PURE__ */ o(
                          "span",
                          {
                            className: `inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${re ? "bg-purple-500/10 text-purple-400 border-purple-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"}`,
                            children: [
                              re ? /* @__PURE__ */ t($e, { size: 11 }) : /* @__PURE__ */ t(jt, { size: 11 }),
                              c(S === "MERGED" ? "taskDetail.badgeMerged" : re ? "taskDetail.badgeClosed" : "taskDetail.badgeOpen")
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t(
                        "h2",
                        {
                          style: { fontSize: "14px", lineHeight: 1.35 },
                          className: "font-semibold text-text break-words",
                          children: me
                        }
                      )
                    ] }),
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      y,
                      e.url && /* @__PURE__ */ t(
                        "a",
                        {
                          href: e.url,
                          target: "_blank",
                          rel: "noreferrer",
                          title: c("taskDetail.openOnGitHub"),
                          className: "p-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-bg transition-colors",
                          children: /* @__PURE__ */ t(Ue, { size: 14 })
                        }
                      ),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: n,
                          title: c("taskDetail.close"),
                          className: "p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg transition-colors",
                          children: /* @__PURE__ */ t(qe, { size: 16 })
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
                      /* @__PURE__ */ t("label", { htmlFor: "task-detail-status", className: "text-muted font-medium", children: c("taskDetail.status") }),
                      /* @__PURE__ */ t(
                        "select",
                        {
                          id: "task-detail-status",
                          value: e.status,
                          onChange: (k) => l(e.id, k.target.value),
                          className: "bg-bg border border-border rounded-lg px-2.5 py-1 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
                          children: ke.map((k) => /* @__PURE__ */ t("option", { value: k.name, children: k.name }, k.id))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      !Ce && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          onClick: () => l(e.id, Pe),
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-medium transition-colors",
                          children: [
                            /* @__PURE__ */ t($e, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: c("table.complete") })
                          ]
                        }
                      ),
                      te && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          onClick: le,
                          disabled: p || N,
                          className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors disabled:opacity-50 ${re ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20" : "border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20"}`,
                          children: [
                            p ? /* @__PURE__ */ t(Me, { size: 13, className: "animate-spin" }) : re ? /* @__PURE__ */ t(St, { size: 13 }) : /* @__PURE__ */ t($e, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: c(p ? re ? "taskDetail.reopeningIssue" : "taskDetail.closingIssue" : re ? "taskDetail.reopenIssue" : "taskDetail.closeIssue") })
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
                    Te && /* @__PURE__ */ o("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2", children: [
                      /* @__PURE__ */ t(Le, { size: 14, className: "shrink-0" }),
                      /* @__PURE__ */ t("span", { children: Te })
                    ] }),
                    te && (T.length > 0 || G.length > 0) && /* @__PURE__ */ o("div", { className: "flex items-center gap-3 flex-wrap text-[11px]", children: [
                      T.length > 0 && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: T.map((k) => /* @__PURE__ */ t(
                        "span",
                        {
                          className: "px-2 py-0.5 rounded-full border border-border bg-bg text-text font-medium",
                          style: k.color ? {
                            borderColor: `#${k.color}55`,
                            backgroundColor: `#${k.color}18`
                          } : void 0,
                          children: k.name
                        },
                        k.name
                      )) }),
                      G.length > 0 && /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 text-muted", children: [
                        /* @__PURE__ */ o("span", { className: "font-medium", children: [
                          c("taskDetail.assignees"),
                          ":"
                        ] }),
                        /* @__PURE__ */ t("span", { className: "text-text font-mono", children: G.map((k) => `@${k}`).join(", ") })
                      ] })
                    ] }),
                    /* @__PURE__ */ o("section", { className: "flex flex-col gap-1.5", children: [
                      /* @__PURE__ */ t("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted", children: c("taskDetail.description") }),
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
                          children: ve ? /* @__PURE__ */ t(lt, { content: ve }) : /* @__PURE__ */ t("p", { className: "text-muted italic", children: c("taskDetail.noDescription") })
                        }
                      )
                    ] }),
                    te && /* @__PURE__ */ o("section", { className: "flex flex-col gap-3", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ o("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5", children: [
                          /* @__PURE__ */ t(Et, { size: 13 }),
                          /* @__PURE__ */ o("span", { children: [
                            c("taskDetail.comments"),
                            " (",
                            P.length,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: () => e.repository && e.number && ue(e.repository, e.number),
                            disabled: N,
                            className: "inline-flex items-center gap-1 text-[11px] text-muted hover:text-text transition-colors disabled:opacity-50",
                            children: [
                              /* @__PURE__ */ t(mt, { size: 11, className: N ? "animate-spin" : "" }),
                              /* @__PURE__ */ t("span", { children: c("app.refreshTasks") })
                            ]
                          }
                        )
                      ] }),
                      I && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400", children: I }),
                      N && P.length === 0 ? /* @__PURE__ */ o("div", { className: "flex items-center gap-2 text-muted py-3", children: [
                        /* @__PURE__ */ t(Me, { size: 14, className: "animate-spin" }),
                        /* @__PURE__ */ t("span", { children: c("taskDetail.loading") })
                      ] }) : P.length === 0 ? /* @__PURE__ */ t("p", { className: "text-muted italic py-1", children: c("taskDetail.noComments") }) : /* @__PURE__ */ t("div", { className: "flex flex-col gap-2.5", children: P.map((k, A) => /* @__PURE__ */ o(
                        "div",
                        {
                          className: "rounded-lg border border-border bg-bg overflow-hidden",
                          children: [
                            /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-surface/60 border-b border-border/60 text-[11px]", children: [
                              /* @__PURE__ */ o("span", { className: "font-semibold text-text", children: [
                                "@",
                                k.author
                              ] }),
                              k.createdAt && /* @__PURE__ */ t("span", { className: "text-muted", children: Zt(k.createdAt) })
                            ] }),
                            /* @__PURE__ */ t("div", { className: "p-3 text-text leading-relaxed", children: /* @__PURE__ */ t(lt, { content: he(k.body) }) })
                          ]
                        },
                        k.id || `${k.author}-${k.createdAt}-${A}`
                      )) }),
                      /* @__PURE__ */ o("form", { onSubmit: De, className: "flex flex-col gap-2 pt-1", children: [
                        /* @__PURE__ */ t(
                          "textarea",
                          {
                            rows: 3,
                            placeholder: c("taskDetail.addCommentPlaceholder"),
                            value: U,
                            onChange: (k) => J(k.target.value),
                            disabled: V,
                            className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-y transition-colors disabled:opacity-60"
                          }
                        ),
                        /* @__PURE__ */ t("div", { className: "flex justify-end", children: /* @__PURE__ */ o(
                          "button",
                          {
                            type: "submit",
                            disabled: V || !U.trim(),
                            className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
                            children: [
                              V ? /* @__PURE__ */ t(Me, { size: 13, className: "animate-spin" }) : /* @__PURE__ */ t(At, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: c(V ? "taskDetail.posting" : "taskDetail.comment") })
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
                    te && Q && /* @__PURE__ */ o("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-between gap-3 flex-wrap", children: [
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 text-red-400", children: [
                        /* @__PURE__ */ t(Le, { size: 14, className: "shrink-0" }),
                        /* @__PURE__ */ t("span", { children: c("taskDetail.deleteIssueConfirm", {
                          number: e.number ?? "",
                          title: me
                        }) })
                      ] }),
                      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 shrink-0", children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            onClick: () => ne(!1),
                            disabled: oe,
                            className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text bg-surface transition-colors",
                            children: c("createModal.cancel")
                          }
                        ),
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: ye,
                            disabled: oe,
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 text-white hover:bg-red-500 font-medium transition-colors disabled:opacity-50",
                            children: [
                              oe && /* @__PURE__ */ t(Me, { size: 12, className: "animate-spin" }),
                              /* @__PURE__ */ t("span", { children: c("taskDetail.deleteIssueOnGitHub") })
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
                            onClick: ae,
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors",
                            children: [
                              /* @__PURE__ */ t(It, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: c("taskDetail.removeFromProject") })
                            ]
                          }
                        ),
                        te && !Q && /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: () => ne(!0),
                            className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-medium transition-colors",
                            children: [
                              /* @__PURE__ */ t(We, { size: 13 }),
                              /* @__PURE__ */ t("span", { children: c("taskDetail.deleteIssueOnGitHub") })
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
                          children: c("taskDetail.close")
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
          Je,
          {
            isOpen: ge,
            title: c("taskDetail.removeFromProject"),
            description: c("taskCard.deleteConfirm", { title: me }),
            destructive: !0,
            onCancel: () => de(!1),
            onConfirm: () => {
              de(!1), g(e.id), n();
            }
          }
        )
      ]
    }
  );
  return typeof document < "u" ? nt(pe, document.body) : pe;
}
const ta = 3e3, aa = 240;
function ft(e) {
  if (!e) return null;
  const { owner: s, projectTitle: n, projectNumber: l } = e, g = [];
  s && g.push(s), n && g.push(n);
  let i = g.join(" / ");
  return l && l > 0 && (i = i ? `${i} (#${l})` : `#${l}`), i || null;
}
function ht(e, s) {
  const n = he(e).trim();
  return n ? n.length <= s ? n : `${n.slice(0, s).trimEnd()}

[... truncated after ${s} characters]` : null;
}
function ra(e, s) {
  const n = he(e.title).trim() || "(Untitled)", l = e.number ? `#${e.number}` : "DRAFT", g = [`Task: ${n} (${l})`], i = ft(s);
  i && g.push(`Project: ${i}`), e.repository && g.push(`Repository: ${e.repository}`), e.status && g.push(`Status: ${e.status}`), e.type && g.push(`Type: ${e.type}`), e.url && g.push(`URL: ${e.url}`);
  const y = ht(e.body, ta);
  return y && g.push("", "Description:", y), g.join(`
`);
}
function na(e, s, n) {
  const l = [`Column: ${e} (${s.length} tasks)`], g = ft(n);
  return g && l.push(`Project: ${g}`), l.push("", "Tasks:"), s.forEach((i, y) => {
    const C = he(i.title).trim() || "(Untitled)", N = [i.number ? `#${i.number}` : "DRAFT"];
    i.repository && N.push(i.repository), i.type && N.push(i.type);
    let D = `${y + 1}. ${C} [${N.join(" · ")}]`;
    i.url && (D += `
   URL: ${i.url}`);
    const I = ht(i.body, aa);
    if (I) {
      const E = I.replace(/\s+/g, " ");
      D += `
   Summary: ${E}`;
    }
    l.push(D);
  }), l.join(`
`);
}
const Be = {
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
function oa(e, s, n = "en") {
  const l = ra(e, s), g = Be[n] || Be.en, i = e.type === "PULL_REQUEST";
  return [
    {
      id: "ask-agent",
      label: O("agentMenu.askAgent", void 0, n),
      description: O("agentMenu.askAgentDesc", void 0, n),
      autoSend: !1,
      message: g.askTask(l)
    },
    {
      id: "create-plan",
      label: O("agentMenu.createPlan", void 0, n),
      description: O("agentMenu.createPlanDesc", void 0, n),
      autoSend: !0,
      message: g.createPlan(l)
    },
    {
      id: "work-new-branch",
      label: O("agentMenu.workNewBranch", void 0, n),
      description: O("agentMenu.workNewBranchDesc", void 0, n),
      autoSend: !0,
      message: g.workNewBranch(l)
    },
    {
      id: "assign-project-manager",
      label: O("agentMenu.assignProjectManager", void 0, n),
      description: O("agentMenu.assignProjectManagerDesc", void 0, n),
      agent: "project-manager",
      autoSend: !0,
      message: g.assignProjectManager(l)
    },
    {
      id: "break-subtasks",
      label: O("agentMenu.breakSubtasks", void 0, n),
      description: O("agentMenu.breakSubtasksDesc", void 0, n),
      autoSend: !0,
      message: g.breakSubtasks(l)
    },
    i ? {
      id: "review-pr",
      label: O("agentMenu.reviewPr", void 0, n),
      description: O("agentMenu.reviewPrDesc", void 0, n),
      autoSend: !0,
      message: g.reviewPr(l)
    } : {
      id: "investigate-code",
      label: O("agentMenu.investigateCode", void 0, n),
      description: O("agentMenu.investigateCodeDesc", void 0, n),
      autoSend: !0,
      message: g.investigateCode(l)
    }
  ];
}
function sa(e, s, n, l = "en") {
  const g = na(e, s, n), i = Be[l] || Be.en;
  return [
    {
      id: "run-parallel-subagents",
      label: O("agentMenu.runParallelSubagents", void 0, l),
      description: O("agentMenu.runParallelSubagentsDesc", void 0, l),
      autoSend: !0,
      message: i.runParallelSubagents(e, s.length, g)
    },
    {
      id: "plan-prioritize-column",
      label: O("agentMenu.planPrioritizeColumn", void 0, l),
      description: O("agentMenu.planPrioritizeColumnDesc", void 0, l),
      agent: "project-manager",
      autoSend: !0,
      message: i.planPrioritizeColumn(e, g)
    },
    {
      id: "summarize-column",
      label: O("agentMenu.summarizeColumn", void 0, l),
      description: O("agentMenu.summarizeColumnDesc", void 0, l),
      autoSend: !0,
      message: i.summarizeColumn(e, g)
    },
    {
      id: "ask-column",
      label: O("agentMenu.askColumn", void 0, l),
      description: O("agentMenu.askColumnDesc", void 0, l),
      autoSend: !1,
      message: i.askColumn(e, g)
    }
  ];
}
const ia = 272, la = 6;
function xt({
  headerTitle: e,
  headerSubtitle: s,
  triggerTooltip: n,
  actions: l,
  className: g,
  size: i,
  disabled: y = !1
}) {
  const { openChat: C } = Ft(), [c, N] = v(!1), D = Ie(null), I = (S) => {
    S.stopPropagation(), S.preventDefault(), !y && N((z) => !z);
  }, E = (S, z) => {
    S.stopPropagation(), S.preventDefault(), N(!1), C({
      agent: z.agent,
      message: z.message,
      autoSend: z.autoSend
    });
  };
  return /* @__PURE__ */ o(ut, { children: [
    /* @__PURE__ */ t(
      "button",
      {
        ref: D,
        type: "button",
        disabled: y,
        onClick: I,
        onMouseDown: (S) => S.stopPropagation(),
        title: n,
        "aria-label": n,
        "aria-expanded": c,
        "aria-haspopup": "menu",
        className: g || "p-1 rounded hover:bg-border text-muted hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed",
        children: /* @__PURE__ */ t(it, { size: i ?? 12 })
      }
    ),
    /* @__PURE__ */ o(
      Oe,
      {
        isOpen: c,
        anchorRef: D,
        onClose: () => N(!1),
        align: "right",
        preferredPlacement: "bottom",
        offset: la,
        width: ia,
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
                  /* @__PURE__ */ t(it, { size: 13, className: "text-accent shrink-0" }),
                  /* @__PURE__ */ t("span", { className: "font-semibold text-[11px] text-text truncate", children: e })
                ] }),
                s && /* @__PURE__ */ t("span", { className: "text-[10px] font-medium text-muted shrink-0 px-1.5 py-0.5 rounded bg-border/60", children: s })
              ]
            }
          ),
          /* @__PURE__ */ t("div", { className: "max-h-80 overflow-y-auto py-1", children: l.map((S) => /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              role: "menuitem",
              onClick: (z) => E(z, S),
              className: "w-full text-left px-3 py-2 hover:bg-border/70 transition-colors flex flex-col gap-0.5",
              children: [
                /* @__PURE__ */ o("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ t("span", { className: "font-medium text-xs text-text leading-tight", children: S.label }),
                  S.agent && /* @__PURE__ */ t("span", { className: "text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0", children: S.agent })
                ] }),
                /* @__PURE__ */ t("span", { className: "text-[10px] text-muted leading-snug", children: S.description })
              ]
            },
            S.id
          )) })
        ]
      }
    )
  ] });
}
function at({
  task: e,
  projectTitle: s,
  projectNumber: n,
  owner: l,
  className: g,
  size: i
}) {
  const { locale: y, t: C } = Ne(), c = be(
    () => oa(
      e,
      { projectTitle: s, projectNumber: n, owner: l },
      y
    ),
    [e, s, n, l, y]
  );
  return /* @__PURE__ */ t(
    xt,
    {
      headerTitle: C("agentMenu.taskHeader"),
      headerSubtitle: e.number ? `#${e.number}` : C("taskCard.draft"),
      triggerTooltip: C("agentMenu.taskTriggerTooltip"),
      actions: c,
      className: g,
      size: i
    }
  );
}
function ca({
  columnName: e,
  tasks: s,
  projectTitle: n,
  projectNumber: l,
  owner: g,
  className: i,
  size: y
}) {
  const { locale: C, t: c } = Ne(), N = be(
    () => sa(
      e,
      s,
      { projectTitle: n, projectNumber: l, owner: g },
      C
    ),
    [e, s, n, l, g, C]
  );
  if (s.length === 0)
    return null;
  const D = s.length === 1 ? c("agentMenu.columnTaskCountSingular") : c("agentMenu.columnTaskCount", { count: s.length });
  return /* @__PURE__ */ t(
    xt,
    {
      headerTitle: c("agentMenu.columnHeader", { column: e }),
      headerSubtitle: D,
      triggerTooltip: c("agentMenu.columnTriggerTooltip", { column: e }),
      actions: N,
      className: i,
      size: y
    }
  );
}
function da({ count: e = 3 }) {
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
const ct = "", rt = 0, dt = [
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
function ha() {
  const e = bt(), s = pt(), { t: n } = Ne(), [l, g] = v(() => {
    try {
      return localStorage.getItem("kiro_gh_owner") || ct;
    } catch {
      return ct;
    }
  }), [i, y] = v(() => {
    try {
      const r = localStorage.getItem("kiro_gh_project_num"), b = r ? parseInt(r, 10) : rt;
      return Number.isFinite(b) && b > 0 ? b : rt;
    } catch {
      return rt;
    }
  }), [C, c] = v(() => {
    try {
      return localStorage.getItem("kiro_gh_subview") || "board";
    } catch {
      return "board";
    }
  }), [N, D] = v(() => {
    try {
      return localStorage.getItem("kiro_gh_col_count") || "all";
    } catch {
      return "all";
    }
  }), [I, E] = v(0), [S, z] = v([]), [F, K] = v(""), [P, w] = v([]), [T, h] = v([]), [G, Y] = v("GitHub Projects"), [U, J] = v(""), [V, ee] = v(!0), [p, R] = v(null), [Q, ne] = v(!1), [ge, de] = v(0), [oe, ie] = v(!1), [Te, Z] = v(), [te, ue] = v(null), [me, xe] = v([]);
  ce(() => {
    if (!l || i <= 0) {
      xe([]);
      return;
    }
    try {
      const r = localStorage.getItem(`kiro_gh_hidden_${l}_${i}`);
      xe(r ? JSON.parse(r) : []);
    } catch {
      xe([]);
    }
  }, [l, i]);
  const ve = (r) => {
    if (xe(r), !(!l || i <= 0))
      try {
        localStorage.setItem(`kiro_gh_hidden_${l}_${i}`, JSON.stringify(r));
      } catch {
      }
  }, Ce = (r) => {
    const b = me.includes(r);
    ve(
      b ? me.filter((u) => u !== r) : [...me, r]
    );
  }, Pe = () => {
    ve([]);
  }, re = be(
    () => te ? P.find((r) => r.id === te) ?? null : null,
    [te, P]
  ), ke = (r) => {
    y(r);
    try {
      localStorage.setItem("kiro_gh_project_num", String(r));
    } catch {
    }
    const b = S.find((u) => u.number === r);
    b && Y(b.title);
  }, De = (r) => {
    c(r);
    try {
      localStorage.setItem("kiro_gh_subview", r);
    } catch {
    }
  }, le = (r) => {
    D(r);
    try {
      localStorage.setItem("kiro_gh_col_count", r);
    } catch {
    }
  }, [ae, ye] = v(l);
  ce(() => {
    const r = l.trim();
    if (!r) {
      ye("");
      return;
    }
    const b = setTimeout(() => {
      ye(r);
      try {
        localStorage.setItem("kiro_gh_owner", r);
      } catch {
      }
    }, 350);
    return () => clearTimeout(b);
  }, [l]);
  const pe = He(async () => {
    try {
      const r = await e.get(`/apps/github-projects/api/projects?owner=${encodeURIComponent(ae)}`);
      if (r && r.ok && Array.isArray(r.projects)) {
        if (z(r.projects), !ae && (r != null && r.owner)) {
          g(r.owner), ye(r.owner);
          try {
            localStorage.setItem("kiro_gh_owner", r.owner);
          } catch {
          }
        }
        const b = r.projects.find((u) => u.number === i);
        if (b)
          Y(b.title), b.url && J(b.url);
        else {
          const u = r.projects[0];
          u ? (y(u.number), Y(u.title), u.url && J(u.url)) : (J(""), Y(n("app.noProjectsFound")));
        }
      }
    } catch (r) {
      console.warn("Error listing available projects:", r);
    }
  }, [e, ae, i, n]), k = He(
    (r, b, u) => {
      if (!b || u <= 0) return r;
      try {
        const d = localStorage.getItem(`kiro_gh_order_${b}_${u}`);
        if (!d) return r;
        const f = JSON.parse(d);
        if (!Array.isArray(f) || f.length === 0) return r;
        const M = new Map(f.map((H, a) => [H, a]));
        return [...r].sort((H, a) => {
          const m = M.has(H.id) ? M.get(H.id) : Number.MAX_SAFE_INTEGER, x = M.has(a.id) ? M.get(a.id) : Number.MAX_SAFE_INTEGER;
          return m - x;
        });
      } catch {
        return r;
      }
    },
    []
  ), A = He(
    (r) => {
      if (!(!l || i <= 0))
        try {
          localStorage.setItem(
            `kiro_gh_order_${l}_${i}`,
            JSON.stringify(r.map((b) => b.id))
          );
        } catch {
        }
    },
    [l, i]
  ), B = He(async (r) => {
    var u;
    const b = !!(r != null && r.silent);
    b || (ee(!0), R(null));
    try {
      const d = await e.post("/apps/github-projects/api/tasks", {
        owner: ae,
        project_number: i,
        limit: 300
      });
      if (d && d.ok && Array.isArray(d.tasks)) {
        if (!ae && (d != null && d.owner)) {
          g(d.owner), ye(d.owner);
          try {
            localStorage.setItem("kiro_gh_owner", d.owner);
          } catch {
          }
        }
        const f = (d == null ? void 0 : d.owner) || ae, M = i > 0 ? i : ((u = d.project) == null ? void 0 : u.number) ?? i;
        if (w(k(d.tasks, f, M)), ne(!!d.truncated), de(typeof d.total_count == "number" ? d.total_count : d.tasks.length), b && R(null), d.project) {
          d.project.title && Y(d.project.title), d.project.url && J(d.project.url), i <= 0 && d.project.number && y(d.project.number);
          const H = Array.isArray(d.project.status_fields) ? d.project.status_fields : [], a = H.find((m) => {
            var x, j;
            return ((x = m.name) == null ? void 0 : x.toLowerCase()) === "status" && ((j = m.options) == null ? void 0 : j.length) > 0;
          }) || H.find((m) => {
            var x;
            return ((x = m.name) == null ? void 0 : x.toLowerCase()) === "status";
          }) || H.find((m) => {
            var x;
            return ((x = m.options) == null ? void 0 : x.length) > 0;
          });
          a && Array.isArray(a.options) && a.options.length > 0 && h(a.options);
        } else
          h([]);
      } else b || R((d == null ? void 0 : d.error) || n("app.noTasksFound"));
    } catch (d) {
      b || R((d == null ? void 0 : d.message) || n("app.backendError"));
    } finally {
      b || ee(!1);
    }
  }, [e, ae, i, n, k]);
  ce(() => {
    pe();
  }, [pe]), ce(() => {
    B();
  }, [B]), ce(() => {
    const r = setInterval(() => {
      typeof document < "u" && document.visibilityState === "visible" && !oe && !te && B({ silent: !0 });
    }, 6e4);
    return () => clearInterval(r);
  }, [B, oe, te]);
  const _ = be(() => {
    if (T.length > 0) return T;
    const r = /* @__PURE__ */ new Set();
    P.forEach((u) => {
      u.status && r.add(u.status);
    });
    const b = Array.from(r).map((u) => ({ id: u, name: u }));
    return b.sort((u, d) => {
      const f = u.name.toLowerCase(), M = d.name.toLowerCase(), H = dt.findIndex((m) => f.includes(m)), a = dt.findIndex((m) => M.includes(m));
      return H !== -1 && a !== -1 ? H - a : H !== -1 ? -1 : a !== -1 ? 1 : u.name.localeCompare(d.name);
    }), b.length > 0 ? b : [
      { id: "todo", name: "Todo" },
      { id: "in_progress", name: "In Progress" },
      { id: "done", name: "Done" }
    ];
  }, [T, P]), Ge = be(() => {
    if (!F.trim()) return P;
    const r = F.toLowerCase();
    return P.filter(
      (b) => b.title.toLowerCase().includes(r) || b.number && String(b.number).includes(r) || b.repository && b.repository.toLowerCase().includes(r) || b.status && b.status.toLowerCase().includes(r)
    );
  }, [P, F]), ze = async (r, b) => {
    var d;
    const u = (d = P.find((f) => f.id === r)) == null ? void 0 : d.status;
    w(
      (f) => f.map((M) => M.id === r ? { ...M, status: b } : M)
    );
    try {
      await e.post("/apps/github-projects/api/task/update-status", {
        owner: l,
        project_number: i,
        item_id: r,
        status: b
      });
    } catch (f) {
      s(n("app.moveTaskError", { error: (f == null ? void 0 : f.message) || String(f) }), { type: "error" }), u !== void 0 && w(
        (M) => M.map((H) => H.id === r ? { ...H, status: u } : H)
      );
    }
  }, Qe = async (r, b, u, d = "after") => {
    const f = P.find((j) => j.id === r);
    if (!f) return;
    const M = f.status, H = M !== b, a = P.filter((j) => j.id !== r), m = H ? { ...f, status: b } : f;
    let x;
    if (u) {
      const j = a.findIndex((L) => L.id === u);
      if (j !== -1) {
        const L = d === "before" ? j : j + 1;
        x = [
          ...a.slice(0, L),
          m,
          ...a.slice(L)
        ];
      } else
        x = [...a, m];
    } else
      x = [...a, m];
    if (w(x), A(x), H)
      try {
        await e.post("/apps/github-projects/api/task/update-status", {
          owner: l,
          project_number: i,
          item_id: r,
          status: b
        });
      } catch (j) {
        s(n("app.moveTaskError", { error: (j == null ? void 0 : j.message) || String(j) }), { type: "error" }), w(
          (L) => L.map((q) => q.id === r ? { ...q, status: M } : q)
        );
      }
  }, Re = async (r) => {
    const b = [...P];
    w((u) => u.filter((d) => d.id !== r)), te === r && ue(null);
    try {
      await e.post("/apps/github-projects/api/task/delete", {
        owner: l,
        project_number: i,
        item_id: r
      });
    } catch (u) {
      s(n("app.deleteTaskError", { error: (u == null ? void 0 : u.message) || String(u) }), { type: "error" }), w(b);
    }
  }, Xe = (r) => {
    w((b) => b.filter((u) => u.id !== r)), te === r && ue(null);
  }, Ye = async (r, b, u) => {
    await e.post("/apps/github-projects/api/task/create", {
      owner: l,
      project_number: i,
      title: r,
      body: b,
      status: u
    }), await B({ silent: !0 });
  }, je = async (r, b) => {
    try {
      const u = await e.post("/apps/github-projects/api/column/create", {
        owner: l,
        project_number: i,
        name: r,
        color: b
      });
      if (u && u.ok && Array.isArray(u.options))
        h(u.options);
      else
        throw new Error((u == null ? void 0 : u.error) || "Unknown error");
    } catch (u) {
      throw s(n("kanban.columnCreateError", { error: (u == null ? void 0 : u.message) || String(u) }), { type: "error" }), u;
    }
  }, Se = async (r, b, u) => {
    const d = [...T], f = [...P];
    h(
      (M) => M.map((H) => H.id === r ? { ...H, name: u } : H)
    ), w(
      (M) => M.map((H) => H.status === b ? { ...H, status: u } : H)
    );
    try {
      const M = await e.post("/apps/github-projects/api/column/rename", {
        owner: l,
        project_number: i,
        option_id: r,
        old_name: b,
        new_name: u
      });
      if (M && M.ok && Array.isArray(M.options))
        h(M.options);
      else
        throw new Error((M == null ? void 0 : M.error) || "Unknown error");
    } catch (M) {
      throw s(n("kanban.columnRenameError", { error: (M == null ? void 0 : M.message) || String(M) }), { type: "error" }), h(d), w(f), M;
    }
  }, fe = async (r, b, u) => {
    const d = [...T];
    h(
      (f) => f.map((M) => M.id === r ? { ...M, color: u } : M)
    );
    try {
      const f = await e.post("/apps/github-projects/api/column/color", {
        owner: l,
        project_number: i,
        option_id: r,
        old_name: b,
        color: u
      });
      if (f && f.ok && Array.isArray(f.options))
        h(f.options);
      else
        throw new Error((f == null ? void 0 : f.error) || "Unknown error");
    } catch (f) {
      s(n("kanban.columnColorError", { error: (f == null ? void 0 : f.message) || String(f) }), {
        type: "error"
      }), h(d);
    }
  }, Ee = async (r) => {
    const b = [...T], u = new Map(T.map((f) => [f.id, f])), d = r.map((f) => u.get(f)).filter((f) => !!f);
    d.length > 0 && h(d);
    try {
      const f = await e.post("/apps/github-projects/api/column/reorder", {
        owner: l,
        project_number: i,
        ordered_option_ids: r
      });
      if (f && f.ok && Array.isArray(f.options))
        h(f.options);
      else
        throw new Error((f == null ? void 0 : f.error) || "Unknown error");
    } catch (f) {
      s(n("kanban.columnReorderError", { error: (f == null ? void 0 : f.message) || String(f) }), {
        type: "error"
      }), h(b);
    }
  }, Ve = async (r, b) => {
    const u = [...T];
    h((d) => d.filter((f) => f.id !== r));
    try {
      const d = await e.post("/apps/github-projects/api/column/delete", {
        owner: l,
        project_number: i,
        option_id: r,
        name: b
      });
      if (d && d.ok && Array.isArray(d.options))
        h(d.options), await B({ silent: !0 });
      else
        throw new Error((d == null ? void 0 : d.error) || "Unknown error");
    } catch (d) {
      s(n("kanban.columnDeleteError", { error: (d == null ? void 0 : d.message) || String(d) }), {
        type: "error"
      }), h(u);
    }
  };
  return /* @__PURE__ */ o("div", { className: "flex flex-col h-full w-full bg-surface text-text select-none overflow-hidden", children: [
    /* @__PURE__ */ o("header", { className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-bg/70 px-4 py-2.5 text-xs min-h-[52px]", children: [
      /* @__PURE__ */ o("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("div", { className: "p-1.5 rounded-lg bg-accent/10 text-accent", children: /* @__PURE__ */ t(zt, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "font-bold text-sm tracking-tight text-text", children: "GitHub Projects" })
        ] }),
        /* @__PURE__ */ t("div", { className: "h-4 w-[1px] bg-border hidden sm:block" }),
        /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 bg-surface border border-border rounded-lg px-2.5 py-1 text-xs shadow-2xs", children: [
          S.length > 0 ? /* @__PURE__ */ t(
            "select",
            {
              id: "project-selector",
              value: i,
              onChange: (r) => ke(parseInt(r.target.value, 10)),
              className: "bg-transparent border-none text-text font-semibold focus:outline-none cursor-pointer pr-1",
              children: S.map((r) => /* @__PURE__ */ o("option", { value: r.number, children: [
                r.owner,
                " / ",
                r.title,
                " #",
                r.number
              ] }, r.id || r.number))
            }
          ) : /* @__PURE__ */ o(ut, { children: [
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: l,
                onChange: (r) => g(r.target.value),
                className: "bg-transparent border-none w-16 text-text font-semibold focus:outline-none",
                title: n("app.ownerTooltip")
              }
            ),
            /* @__PURE__ */ t("span", { className: "text-muted", children: "/" }),
            /* @__PURE__ */ t("span", { className: "font-semibold text-text truncate max-w-[140px]", children: G }),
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
          /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded-md bg-border text-[11px] font-bold text-muted ml-1", title: n("app.totalTasksTooltip"), children: P.length }),
          (U || l && i > 0) && /* @__PURE__ */ t(
            "a",
            {
              href: U || `https://github.com/users/${l}/projects/${i}`,
              target: "_blank",
              rel: "noreferrer",
              className: "text-muted hover:text-text p-0.5 ml-0.5",
              title: n("app.openProjectOnGitHub"),
              children: /* @__PURE__ */ t(Ue, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ o("div", { className: "flex items-center border border-border rounded-lg overflow-hidden bg-bg/50 shadow-2xs", children: [
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => De("board"),
              className: `px-3 py-1 font-semibold transition-all ${C === "board" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: n("app.tabBoard")
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => De("table"),
              className: `px-3 py-1 font-semibold transition-all ${C === "table" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: n("app.tabTable")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ o("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ t(Rt, { size: 13, className: "absolute left-2.5 text-muted pointer-events-none" }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              placeholder: n("app.searchPlaceholder"),
              value: F,
              onChange: (r) => K(r.target.value),
              className: "bg-bg border border-border rounded-lg pl-7 pr-2.5 py-1 text-xs text-text placeholder:text-muted/60 focus:outline-none focus:border-accent w-36 sm:w-48 transition-all"
            }
          )
        ] }),
        C === "board" && /* @__PURE__ */ o("div", { className: "flex items-center gap-1 bg-bg border border-border rounded-lg px-2 py-0.5 shadow-2xs", children: [
          /* @__PURE__ */ t(Ht, { size: 12, className: "text-muted" }),
          /* @__PURE__ */ o(
            "select",
            {
              id: "column-count-selector",
              value: N,
              onChange: (r) => le(r.target.value),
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
              Z(void 0), ie(!0);
            },
            className: "flex items-center gap-1.5 bg-accent text-accent-text hover:opacity-90 px-3 py-1 rounded-lg text-xs font-semibold transition-all shadow-xs",
            children: [
              /* @__PURE__ */ t(Fe, { size: 13 }),
              /* @__PURE__ */ t("span", { children: n("app.newTask") })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: () => B(),
            disabled: V,
            className: "p-1.5 rounded-lg border border-border hover:bg-surface text-muted hover:text-text transition-all",
            title: n("app.refreshTasks"),
            children: /* @__PURE__ */ t(mt, { size: 13, className: V ? "animate-spin text-accent" : "" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o("main", { className: "flex-1 overflow-x-auto overflow-y-auto p-4 bg-bg/40 min-h-0", children: [
      p && /* @__PURE__ */ o("div", { className: "flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs mb-4", children: [
        /* @__PURE__ */ t($t, { size: 15 }),
        /* @__PURE__ */ t("span", { children: p })
      ] }),
      Q && /* @__PURE__ */ o("div", { className: "flex items-center gap-2 px-3 py-2 bg-amber-500/10 border border-amber-500/25 text-amber-400 rounded-xl text-xs mb-3", children: [
        /* @__PURE__ */ t(Le, { size: 14, className: "shrink-0" }),
        /* @__PURE__ */ t("span", { children: n("app.truncatedWarning", {
          shown: P.length,
          total: ge || P.length
        }) })
      ] }),
      V && P.length === 0 ? /* @__PURE__ */ t(da, { count: N === "1" ? 1 : 4 }) : C === "table" ? /* @__PURE__ */ t(
        Yt,
        {
          tasks: Ge,
          statusOptions: _,
          onMoveStatus: ze,
          onDelete: Re,
          onSelectTask: (r) => ue(r.id),
          extraRowActions: (r) => /* @__PURE__ */ t(
            at,
            {
              task: r,
              projectTitle: G,
              projectNumber: i,
              owner: l,
              size: 13
            }
          )
        }
      ) : /* @__PURE__ */ t(
        Xt,
        {
          tasks: Ge,
          statusOptions: _,
          columnCount: N,
          activeColIndex: I,
          onColIndexChange: E,
          onMoveStatus: ze,
          onReorderTask: Qe,
          onDelete: Re,
          onOpenCreate: (r) => {
            Z(r), ie(!0);
          },
          onCreateColumn: je,
          onRenameColumn: Se,
          onChangeColumnColor: fe,
          onReorderColumns: Ee,
          onDeleteColumn: Ve,
          hiddenColumns: me,
          onToggleHideColumn: Ce,
          onShowAllColumns: Pe,
          onSelectTask: (r) => ue(r.id),
          extraCardActions: (r) => /* @__PURE__ */ t(
            at,
            {
              task: r,
              projectTitle: G,
              projectNumber: i,
              owner: l,
              size: 12,
              className: "opacity-0 group-hover:opacity-100"
            }
          ),
          renderColumnHeaderActions: (r, b) => /* @__PURE__ */ t(
            ca,
            {
              columnName: r,
              tasks: b,
              projectTitle: G,
              projectNumber: i,
              owner: l,
              size: 13
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Vt,
      {
        isOpen: oe,
        onClose: () => ie(!1),
        statusOptions: _,
        initialStatus: Te,
        onSubmit: Ye
      }
    ),
    /* @__PURE__ */ t(
      ea,
      {
        task: re,
        statusOptions: _,
        onClose: () => ue(null),
        onMoveStatus: ze,
        onRemoveFromProject: Re,
        onIssueDeleted: Xe,
        headerActions: re ? /* @__PURE__ */ t(
          at,
          {
            task: re,
            projectTitle: G,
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
  ha as default
};

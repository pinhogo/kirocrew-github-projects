import { jsxs as n, jsx as t, Fragment as Pe } from "react/jsx-runtime";
import { useMemo as ce, useState as h, useRef as Ne, useEffect as te, useCallback as ke, useLayoutEffect as Ze } from "react";
import { ExternalLink as Te, ArrowRight as et, CheckCircle2 as ye, Trash2 as $e, ChevronLeft as tt, ChevronRight as at, Loader2 as he, Check as rt, X as He, Pencil as nt, Plus as De, Circle as ot, CircleDot as st, RotateCcw as it, AlertTriangle as Oe, MessageSquare as lt, RefreshCw as Ke, Send as dt, FolderMinus as ct, Ghost as _e, FolderGit2 as ut, Search as mt, Columns as pt, AlertCircle as bt } from "lucide-react";
import { useLanguageGeneration as gt, activeLocale as ft, useAppApi as Qe, fmtDateTime as ht, useChatLauncher as xt } from "@kirocrew/app-sdk";
import { createPortal as Ge } from "react-dom";
import { MarkdownRenderer as Fe } from "@kirocrew/app-sdk/ui";
const vt = [
  "done",
  "completed",
  "concluído",
  "concluido",
  "closed",
  "hecho",
  "completado",
  "finalizado"
];
function je(e) {
  return e ? vt.includes(e.trim().toLowerCase()) : !1;
}
function Le(e) {
  const a = e.find((o) => je(o.name));
  return (a == null ? void 0 : a.name) || "Done";
}
function ae(e) {
  if (!e) return "";
  try {
    return e.replace(/\\u([0-9a-fA-F]{4})/g, (a, o) => String.fromCharCode(parseInt(o, 16)));
  } catch {
    return e;
  }
}
const kt = {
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
}, yt = {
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
}, wt = {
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
}, Se = {
  en: kt,
  es: yt,
  "pt-BR": wt
};
function Ve(e) {
  let a = e;
  if (a === void 0)
    try {
      a = ft();
    } catch {
      a = "en";
    }
  const o = (a || "").trim().toLowerCase();
  return o.startsWith("pt") ? "pt-BR" : o.startsWith("es") ? "es" : "en";
}
function I(e, a, o) {
  const m = o ?? Ve();
  let u = (Se[m] || Se.en)[e] ?? Se.en[e] ?? e;
  if (a)
    for (const [x, N] of Object.entries(a))
      u = u.replace(new RegExp(`\\{${x}\\}`, "g"), String(N));
  return u;
}
function ge() {
  const e = gt(), a = ce(() => Ve(), [e]), o = ce(() => (m, c) => I(m, c, a), [a]);
  return { locale: a, t: o };
}
const Ee = 180, Ce = 8;
function Ct({
  task: e,
  statusOptions: a,
  onMoveStatus: o,
  onDelete: m,
  onSelectTask: c,
  extraActions: u,
  dropPosition: x,
  onCardDragOver: N,
  onCardDrop: l
}) {
  const { t: y } = ge(), [D, E] = h(!1), [P, G] = h(null), [w, U] = h(!1), j = Ne(null), b = Ne(null), k = je(e.status), M = Le(a), $ = () => {
    const v = j.current;
    if (!v) return null;
    const S = v.getBoundingClientRect(), K = Math.min(a.length * 30 + 36, 240), B = S.top - Ce, re = window.innerHeight - S.bottom - Ce, V = Math.max(
      Ce,
      Math.min(S.right - Ee, window.innerWidth - Ee - Ce)
    );
    return B >= K || B >= re ? { left: V, bottom: window.innerHeight - S.top + 4 } : { left: V, top: S.bottom + 4 };
  }, A = (v) => {
    if (v.stopPropagation(), D) {
      E(!1);
      return;
    }
    const S = $();
    S && (G(S), E(!0));
  };
  return te(() => {
    if (!D) return;
    const v = (B) => {
      B.key === "Escape" && E(!1);
    }, S = () => E(!1), K = (B) => {
      b.current && B.target instanceof Node && b.current.contains(B.target) || E(!1);
    };
    return window.addEventListener("keydown", v), window.addEventListener("resize", S), window.addEventListener("scroll", K, !0), () => {
      window.removeEventListener("keydown", v), window.removeEventListener("resize", S), window.removeEventListener("scroll", K, !0);
    };
  }, [D]), /* @__PURE__ */ n(
    "div",
    {
      draggable: !0,
      onDragStart: (v) => {
        U(!0), E(!1), v.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ taskId: e.id, currentStatus: e.status })
        ), v.dataTransfer.effectAllowed = "move";
      },
      onDragEnd: () => {
        U(!1);
      },
      onDragOver: (v) => N == null ? void 0 : N(v, e),
      onDrop: (v) => l == null ? void 0 : l(v, e),
      onClick: () => c == null ? void 0 : c(e),
      style: {
        boxShadow: x === "before" ? "inset 0 2px 0 0 var(--accent)" : x === "after" ? "inset 0 -2px 0 0 var(--accent)" : void 0
      },
      className: `group relative flex flex-col gap-1.5 p-2.5 rounded-lg bg-bg border border-border hover:border-border-strong hover:shadow-md transition-all overflow-hidden ${c ? "cursor-pointer" : ""} ${w ? "opacity-50" : ""}`,
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
          /* @__PURE__ */ t("span", { className: "text-xs font-semibold leading-snug line-clamp-2 text-text min-w-0 flex-1 break-words", children: ae(e.title) }),
          (u || e.url) && /* @__PURE__ */ n(
            "div",
            {
              className: "flex items-center gap-0.5 shrink-0",
              onClick: (v) => v.stopPropagation(),
              children: [
                u,
                e.url && /* @__PURE__ */ t(
                  "a",
                  {
                    href: e.url,
                    target: "_blank",
                    rel: "noreferrer",
                    draggable: !1,
                    onClick: (v) => v.stopPropagation(),
                    className: "text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-opacity p-0.5 shrink-0",
                    title: y("taskCard.openOnGitHub"),
                    children: /* @__PURE__ */ t(Te, { size: 12 })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 text-[11px] text-muted pt-0.5 min-w-0", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden", children: [
            e.number ? /* @__PURE__ */ n("span", { className: "font-mono text-muted/80 shrink-0", children: [
              "#",
              e.number
            ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] bg-border px-1.5 py-0.2 rounded font-mono font-medium shrink-0", children: y("taskCard.draft") }),
            e.repository && /* @__PURE__ */ t("span", { className: "text-muted/60 text-[10px] truncate min-w-0", children: e.repository })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-0.5 shrink-0", onClick: (v) => v.stopPropagation(), children: [
            /* @__PURE__ */ n("div", { className: "relative", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  ref: j,
                  type: "button",
                  onClick: A,
                  className: "p-1 rounded hover:bg-border text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-all",
                  title: y("taskCard.moveToAnotherStatus"),
                  children: /* @__PURE__ */ t(et, { size: 13 })
                }
              ),
              D && P && Ge(
                /* @__PURE__ */ n(Pe, { children: [
                  /* @__PURE__ */ t(
                    "div",
                    {
                      style: { position: "fixed", inset: 0, zIndex: 9998 },
                      onClick: (v) => {
                        v.stopPropagation(), E(!1);
                      }
                    }
                  ),
                  /* @__PURE__ */ n(
                    "div",
                    {
                      ref: b,
                      style: {
                        position: "fixed",
                        zIndex: 9999,
                        left: `${P.left}px`,
                        minWidth: `${Ee}px`,
                        backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
                        borderColor: "var(--border)",
                        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
                        ...P.top !== void 0 ? { top: `${P.top}px` } : {},
                        ...P.bottom !== void 0 ? { bottom: `${P.bottom}px` } : {}
                      },
                      onClick: (v) => v.stopPropagation(),
                      className: "border border-border rounded-lg py-1 text-xs overflow-hidden",
                      children: [
                        /* @__PURE__ */ t(
                          "div",
                          {
                            style: { backgroundColor: "var(--bg, #16161c)" },
                            className: "px-2.5 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider border-b border-border/60",
                            children: y("taskCard.moveTaskTo")
                          }
                        ),
                        /* @__PURE__ */ t("div", { className: "max-h-48 overflow-y-auto py-0.5", children: a.map((v) => /* @__PURE__ */ t(
                          "button",
                          {
                            type: "button",
                            onClick: (S) => {
                              S.stopPropagation(), E(!1), v.name !== e.status && o(e.id, v.name);
                            },
                            className: `w-full text-left px-2.5 py-1.5 hover:bg-border transition-colors truncate ${v.name === e.status ? "text-accent font-semibold" : "text-text"}`,
                            children: v.name
                          },
                          v.id
                        )) })
                      ]
                    }
                  )
                ] }),
                document.body
              )
            ] }),
            !k && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (v) => {
                  v.stopPropagation(), o(e.id, M);
                },
                title: y("taskCard.completeTask"),
                className: "opacity-0 group-hover:opacity-100 hover:text-emerald-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t(ye, { size: 13 })
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: (v) => {
                  v.stopPropagation(), window.confirm(
                    y("taskCard.deleteConfirm", { title: ae(e.title) })
                  ) && m(e.id);
                },
                title: y("taskCard.removeFromProject"),
                className: "opacity-0 group-hover:opacity-100 hover:text-red-400 text-muted transition-all p-1",
                children: /* @__PURE__ */ t($e, { size: 13 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const Be = [
  { id: "GRAY", dot: "bg-zinc-400", border: "border-zinc-500/20", bg: "bg-zinc-500/10" },
  { id: "BLUE", dot: "bg-blue-500", border: "border-blue-500/20", bg: "bg-blue-500/10" },
  { id: "GREEN", dot: "bg-emerald-500", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
  { id: "YELLOW", dot: "bg-amber-500", border: "border-amber-500/20", bg: "bg-amber-500/10" },
  { id: "ORANGE", dot: "bg-orange-500", border: "border-orange-500/20", bg: "bg-orange-500/10" },
  { id: "RED", dot: "bg-red-500", border: "border-red-500/20", bg: "bg-red-500/10" },
  { id: "PINK", dot: "bg-pink-500", border: "border-pink-500/20", bg: "bg-pink-500/10" },
  { id: "PURPLE", dot: "bg-purple-500", border: "border-purple-500/20", bg: "bg-purple-500/10" }
], Nt = {
  backlog: { bg: "bg-zinc-500/10", dot: "bg-zinc-400", border: "border-zinc-500/20" },
  "to do": { bg: "bg-amber-500/10", dot: "bg-amber-500", border: "border-amber-500/20" },
  todo: { bg: "bg-amber-500/10", dot: "bg-amber-500", border: "border-amber-500/20" },
  "in progress": { bg: "bg-blue-500/10", dot: "bg-blue-500", border: "border-blue-500/20" },
  execucao: { bg: "bg-blue-500/10", dot: "bg-blue-500", border: "border-blue-500/20" },
  ejecucion: { bg: "bg-blue-500/10", dot: "bg-blue-500", border: "border-blue-500/20" },
  revisao: { bg: "bg-purple-500/10", dot: "bg-purple-500", border: "border-purple-500/20" },
  revision: { bg: "bg-purple-500/10", dot: "bg-purple-500", border: "border-purple-500/20" },
  review: { bg: "bg-purple-500/10", dot: "bg-purple-500", border: "border-purple-500/20" },
  testes: { bg: "bg-cyan-500/10", dot: "bg-cyan-500", border: "border-cyan-500/20" },
  pruebas: { bg: "bg-cyan-500/10", dot: "bg-cyan-500", border: "border-cyan-500/20" },
  testing: { bg: "bg-cyan-500/10", dot: "bg-cyan-500", border: "border-cyan-500/20" },
  done: { bg: "bg-emerald-500/10", dot: "bg-emerald-500", border: "border-emerald-500/20" },
  completed: { bg: "bg-emerald-500/10", dot: "bg-emerald-500", border: "border-emerald-500/20" },
  hecho: { bg: "bg-emerald-500/10", dot: "bg-emerald-500", border: "border-emerald-500/20" },
  completado: { bg: "bg-emerald-500/10", dot: "bg-emerald-500", border: "border-emerald-500/20" },
  freeze: { bg: "bg-slate-500/10", dot: "bg-slate-400", border: "border-slate-500/20" }
};
function Dt({
  tasks: e,
  statusOptions: a,
  columnCount: o,
  activeColIndex: m,
  onColIndexChange: c,
  onMoveStatus: u,
  onReorderTask: x,
  onDelete: N,
  onOpenCreate: l,
  onCreateColumn: y,
  onRenameColumn: D,
  onSelectTask: E,
  extraCardActions: P,
  renderColumnHeaderActions: G
}) {
  const { t: w } = ge(), [U, j] = h(null), [b, k] = h(null), [M, $] = h(!1), [A, _] = h(""), [L, v] = h("BLUE"), [S, K] = h(!1), [B, re] = h(null), [V, ne] = h(""), [J, X] = h(!1), ee = (s, g) => {
    s.preventDefault(), s.dataTransfer.dropEffect = "move", U !== g && j(g);
  }, W = (s, g) => {
    s.currentTarget.contains(s.relatedTarget) || (j((d) => d === g ? null : d), k(null));
  }, Z = (s, g, d) => {
    s.preventDefault(), s.stopPropagation(), s.dataTransfer.dropEffect = "move", U !== d && j(d);
    const f = s.currentTarget.getBoundingClientRect(), z = s.clientY < f.top + f.height / 2 ? "before" : "after";
    k(
      (C) => (C == null ? void 0 : C.taskId) === g.id && C.position === z ? C : { taskId: g.id, position: z }
    );
  }, oe = (s, g, d) => {
    s.preventDefault(), s.stopPropagation();
    const f = s.currentTarget.getBoundingClientRect(), z = s.clientY < f.top + f.height / 2 ? "before" : "after";
    j(null), k(null);
    const C = s.dataTransfer.getData("text/plain");
    if (C)
      try {
        const r = JSON.parse(C);
        if (!r.taskId || r.taskId === g.id) return;
        x ? x(r.taskId, d, g.id, z) : r.currentStatus !== d && u(r.taskId, d);
      } catch {
      }
  }, ue = (s, g) => {
    s.preventDefault(), j(null), k(null);
    const d = s.dataTransfer.getData("text/plain");
    if (d)
      try {
        const f = JSON.parse(d);
        if (!f.taskId) return;
        x ? x(f.taskId, g) : f.currentStatus !== g && u(f.taskId, g);
      } catch {
      }
  }, O = ce(() => {
    const s = /* @__PURE__ */ new Map();
    return a.forEach(
      (g) => s.set(g.name, { optionId: g.id, color: g.color, items: [] })
    ), e.forEach((g) => {
      const d = g.status || w("kanban.noStatus");
      s.has(d) || s.set(d, { items: [] }), s.get(d).items.push(g);
    }), Array.from(s.entries()).map(([g, d]) => ({
      name: g,
      optionId: d.optionId,
      color: d.color,
      items: d.items,
      count: d.items.length
    }));
  }, [e, a, w]), se = ce(() => {
    if (O.length === 0) return [];
    if (o === "all") return O;
    const s = Math.max(1, parseInt(o, 10) || 1), g = Math.min(m, Math.max(0, O.length - s));
    return O.slice(g, g + s);
  }, [O, o, m]), xe = m > 0, ve = o !== "all" && m + (parseInt(o, 10) || 1) < O.length, Q = (s, g) => {
    if (g) {
      const f = Be.find((z) => z.id === g.toUpperCase());
      if (f) return { bg: f.bg, dot: f.dot, border: f.border };
    }
    const d = s.toLowerCase();
    for (const [f, z] of Object.entries(Nt))
      if (d.includes(f)) return z;
    return { bg: "bg-muted/10", dot: "bg-muted", border: "border-border" };
  }, me = async (s) => {
    s.preventDefault();
    const g = A.trim();
    if (!(!g || !y)) {
      if (a.some((d) => d.name.trim().toLowerCase() === g.toLowerCase())) {
        alert(w("kanban.duplicateColumn"));
        return;
      }
      K(!0);
      try {
        await y(g, L), _(""), $(!1);
      } finally {
        K(!1);
      }
    }
  }, ie = (s, g) => {
    re(s), ne(g);
  }, le = () => {
    re(null), ne("");
  }, pe = async (s, g) => {
    const d = V.trim();
    if (!d || d === g || !D) {
      le();
      return;
    }
    if (a.some(
      (f) => f.id !== s && f.name.trim().toLowerCase() === d.toLowerCase()
    )) {
      alert(w("kanban.duplicateColumn"));
      return;
    }
    X(!0);
    try {
      await D(s, g, d), le();
    } finally {
      X(!1);
    }
  };
  return /* @__PURE__ */ n("div", { className: "flex flex-col gap-3 h-full", children: [
    o !== "all" && O.length > 1 && /* @__PURE__ */ n("div", { className: "flex items-center justify-between px-1 select-none", children: [
      /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !xe,
            onClick: () => c(Math.max(0, m - 1)),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: w("kanban.prevColumn"),
            children: /* @__PURE__ */ t(tt, { size: 14 })
          }
        ),
        /* @__PURE__ */ t("span", { className: "text-xs text-muted font-medium", children: w("kanban.columnOf", { current: m + 1, total: O.length }) }),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: !ve,
            onClick: () => c(m + 1),
            className: "p-1 rounded-md border border-border hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed text-muted hover:text-text transition-all",
            title: w("kanban.nextColumn"),
            children: /* @__PURE__ */ t(at, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "hidden sm:flex items-center gap-1 overflow-x-auto max-w-[60%] py-0.5", children: O.map((s, g) => /* @__PURE__ */ n(
        "button",
        {
          onClick: () => c(g),
          className: `px-2 py-0.5 rounded text-[10px] font-semibold transition-all whitespace-nowrap ${g === m ? "bg-accent text-accent-text" : "bg-surface border border-border text-muted hover:text-text"}`,
          children: [
            s.name,
            " (",
            s.count,
            ")"
          ]
        },
        s.name
      )) })
    ] }),
    /* @__PURE__ */ n("div", { className: "flex items-start gap-3 flex-1 overflow-x-auto pb-4", children: [
      se.map((s) => {
        const g = Q(s.name, s.color), d = o === "1", f = U === s.name, z = !!(s.optionId && B === s.optionId), C = !!(s.optionId && D);
        return /* @__PURE__ */ n(
          "div",
          {
            onDragOver: (r) => ee(r, s.name),
            onDragLeave: (r) => W(r, s.name),
            onDrop: (r) => ue(r, s.name),
            className: `flex flex-col rounded-xl border overflow-hidden shadow-xs flex-shrink-0 transition-all ${f ? "border-accent bg-accent/10 ring-1 ring-accent/40" : `bg-surface/90 ${g.border}`} ${d ? "w-full min-w-0" : "w-[250px] sm:w-[272px]"}`,
            children: [
              /* @__PURE__ */ n("div", { className: "group/col flex items-center justify-between gap-1.5 px-3 py-2 border-b border-border bg-bg/50 select-none", children: [
                /* @__PURE__ */ n("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
                  /* @__PURE__ */ t("span", { className: `w-2.5 h-2.5 rounded-full shrink-0 ${g.dot}` }),
                  z && s.optionId ? /* @__PURE__ */ n("div", { className: "flex items-center gap-1 min-w-0 flex-1", children: [
                    /* @__PURE__ */ t(
                      "input",
                      {
                        type: "text",
                        autoFocus: !0,
                        value: V,
                        disabled: J,
                        onChange: (r) => ne(r.target.value),
                        onKeyDown: (r) => {
                          r.key === "Enter" ? (r.preventDefault(), pe(s.optionId, s.name)) : r.key === "Escape" && le();
                        },
                        className: "w-full min-w-0 bg-bg border border-accent rounded px-1.5 py-0.5 text-xs font-semibold text-text focus:outline-none"
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        disabled: J,
                        onClick: () => pe(s.optionId, s.name),
                        className: "p-0.5 rounded text-emerald-400 hover:bg-border shrink-0",
                        title: w("kanban.saveColumn"),
                        children: J ? /* @__PURE__ */ t(he, { size: 12, className: "animate-spin" }) : /* @__PURE__ */ t(rt, { size: 12 })
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        disabled: J,
                        onClick: le,
                        className: "p-0.5 rounded text-muted hover:text-text hover:bg-border shrink-0",
                        title: w("createModal.cancel"),
                        children: /* @__PURE__ */ t(He, { size: 12 })
                      }
                    )
                  ] }) : /* @__PURE__ */ n(Pe, { children: [
                    /* @__PURE__ */ t(
                      "span",
                      {
                        onDoubleClick: () => C && s.optionId && ie(s.optionId, s.name),
                        title: C ? `${s.name} (${w("kanban.renameColumn")})` : s.name,
                        className: `font-semibold text-xs tracking-tight uppercase truncate ${C ? "cursor-text" : ""}`,
                        children: s.name
                      }
                    ),
                    C && s.optionId && /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: () => ie(s.optionId, s.name),
                        title: w("kanban.renameColumn"),
                        className: "p-0.5 rounded text-muted hover:text-text hover:bg-border opacity-0 group-hover/col:opacity-100 transition-opacity shrink-0",
                        children: /* @__PURE__ */ t(nt, { size: 11 })
                      }
                    )
                  ] })
                ] }),
                !z && /* @__PURE__ */ n("div", { className: "flex items-center gap-1 shrink-0", children: [
                  /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded-full bg-border/80 text-[11px] font-bold text-muted", children: s.count }),
                  G == null ? void 0 : G(s.name, s.items),
                  /* @__PURE__ */ t(
                    "button",
                    {
                      onClick: () => l(s.name),
                      className: "p-1 rounded text-muted hover:text-text hover:bg-border transition-colors",
                      title: w("kanban.addTaskInColumn", { column: s.name }),
                      children: /* @__PURE__ */ t(De, { size: 13 })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex flex-col gap-1.5 p-2 max-h-[calc(100vh-240px)] min-h-[120px] overflow-y-auto", children: s.items.length === 0 ? /* @__PURE__ */ n("div", { className: "flex flex-col items-center justify-center p-6 text-muted text-xs border border-dashed border-border/80 rounded-lg text-center", children: [
                /* @__PURE__ */ t("span", { children: w("kanban.emptyColumn") }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    onClick: () => l(s.name),
                    className: "mt-2 text-accent hover:underline text-[11px] font-medium",
                    children: w("kanban.createTaskHere")
                  }
                )
              ] }) : s.items.map((r) => /* @__PURE__ */ t(
                Ct,
                {
                  task: r,
                  statusOptions: a,
                  onMoveStatus: u,
                  onDelete: N,
                  onSelectTask: E,
                  extraActions: P == null ? void 0 : P(r),
                  dropPosition: (b == null ? void 0 : b.taskId) === r.id ? b.position : null,
                  onCardDragOver: (p, i) => Z(p, i, s.name),
                  onCardDrop: (p, i) => oe(p, i, s.name)
                },
                r.id
              )) })
            ]
          },
          s.optionId || s.name
        );
      }),
      y && /* @__PURE__ */ t("div", { className: "flex-shrink-0 w-[230px]", children: M ? /* @__PURE__ */ n(
        "form",
        {
          onSubmit: me,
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
                disabled: S,
                placeholder: w("kanban.newColumnPlaceholder"),
                value: A,
                onChange: (s) => _(s.target.value),
                onKeyDown: (s) => {
                  s.key === "Escape" && ($(!1), _(""));
                },
                className: "bg-bg border border-border rounded-lg px-2.5 py-1.5 text-xs text-text focus:outline-none focus:border-accent"
              }
            ),
            /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ n("span", { className: "text-[11px] text-muted", children: [
                w("kanban.columnColor"),
                ":"
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: Be.map((s) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => v(s.id),
                  title: s.id,
                  className: `w-3.5 h-3.5 rounded-full ${s.dot} transition-transform ${L === s.id ? "ring-2 ring-accent scale-110" : "opacity-65 hover:opacity-100"}`
                },
                s.id
              )) })
            ] }),
            /* @__PURE__ */ n("div", { className: "flex items-center justify-end gap-1.5 pt-1", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  disabled: S,
                  onClick: () => {
                    $(!1), _("");
                  },
                  className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text transition-colors",
                  children: w("createModal.cancel")
                }
              ),
              /* @__PURE__ */ n(
                "button",
                {
                  type: "submit",
                  disabled: S || !A.trim(),
                  className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-text hover:opacity-90 font-medium disabled:opacity-50",
                  children: [
                    S && /* @__PURE__ */ t(he, { size: 12, className: "animate-spin" }),
                    /* @__PURE__ */ t("span", { children: w("kanban.saveColumn") })
                  ]
                }
              )
            ] })
          ]
        }
      ) : /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          onClick: () => $(!0),
          className: "w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-dashed border-border hover:border-accent text-muted hover:text-text bg-bg/30 hover:bg-bg/60 text-xs font-medium transition-all",
          children: [
            /* @__PURE__ */ t(De, { size: 14 }),
            /* @__PURE__ */ t("span", { children: w("kanban.addColumn") })
          ]
        }
      ) })
    ] })
  ] });
}
function Mt({
  tasks: e,
  statusOptions: a,
  onMoveStatus: o,
  onDelete: m,
  onSelectTask: c,
  extraRowActions: u
}) {
  const { t: x } = ge();
  if (e.length === 0)
    return /* @__PURE__ */ t("div", { className: "flex flex-col items-center justify-center p-12 text-muted text-xs border border-dashed border-border rounded-xl", children: x("table.emptyFilter") });
  const N = Le(a);
  return /* @__PURE__ */ t("div", { className: "w-full bg-surface border border-border rounded-xl overflow-hidden shadow-xs text-xs flex flex-col max-h-[calc(100vh-170px)]", children: /* @__PURE__ */ t("div", { className: "overflow-x-auto overflow-y-auto flex-1", children: /* @__PURE__ */ n("table", { className: "w-full text-left border-collapse", children: [
    /* @__PURE__ */ t("thead", { className: "sticky top-0 bg-surface border-b border-border z-10", children: /* @__PURE__ */ n("tr", { className: "text-muted font-semibold select-none bg-bg/80", children: [
      /* @__PURE__ */ t("th", { className: "p-3 w-1/2", children: x("table.headerTitle") }),
      /* @__PURE__ */ t("th", { className: "p-3 w-48", children: x("table.headerStatus") }),
      /* @__PURE__ */ t("th", { className: "p-3 w-40", children: x("table.headerRepository") }),
      /* @__PURE__ */ t("th", { className: "p-3 text-right w-32", children: x("table.headerActions") })
    ] }) }),
    /* @__PURE__ */ t("tbody", { className: "divide-y divide-border/60", children: e.map((l) => {
      const y = je(l.status);
      return /* @__PURE__ */ n("tr", { className: "hover:bg-bg/40 transition-colors group", children: [
        /* @__PURE__ */ t("td", { className: "p-3 font-medium text-text", children: /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
          y ? /* @__PURE__ */ t(ye, { size: 15, className: "text-emerald-500 shrink-0" }) : /* @__PURE__ */ t(ot, { size: 15, className: "text-muted shrink-0" }),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => c == null ? void 0 : c(l),
              className: `font-semibold text-xs leading-relaxed text-left ${c ? "hover:text-accent cursor-pointer transition-colors" : ""}`,
              children: ae(l.title)
            }
          ),
          l.number && /* @__PURE__ */ n("span", { className: "font-mono text-[10px] text-muted shrink-0", children: [
            "#",
            l.number
          ] }),
          l.url && /* @__PURE__ */ t(
            "a",
            {
              href: l.url,
              target: "_blank",
              rel: "noreferrer",
              onClick: (D) => D.stopPropagation(),
              className: "text-muted hover:text-text p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0",
              title: x("table.openOnGitHub"),
              children: /* @__PURE__ */ t(Te, { size: 12 })
            }
          )
        ] }) }),
        /* @__PURE__ */ t("td", { className: "p-3", children: /* @__PURE__ */ t(
          "select",
          {
            value: l.status,
            onChange: (D) => o(l.id, D.target.value),
            className: "bg-bg border border-border rounded-lg px-2 py-1 text-[11px] text-text font-medium focus:outline-none focus:border-accent cursor-pointer max-w-[180px] truncate",
            children: a.map((D) => /* @__PURE__ */ t("option", { value: D.name, children: D.name }, D.id))
          }
        ) }),
        /* @__PURE__ */ t("td", { className: "p-3 text-muted", children: l.repository ? /* @__PURE__ */ t("span", { className: "font-mono text-[11px] truncate block max-w-[160px]", children: l.repository }) : /* @__PURE__ */ t("span", { className: "text-muted/50", children: "-" }) }),
        /* @__PURE__ */ t("td", { className: "p-3 text-right", children: /* @__PURE__ */ n("div", { className: "flex items-center justify-end gap-1.5", children: [
          u == null ? void 0 : u(l),
          !y && /* @__PURE__ */ t(
            "button",
            {
              onClick: () => o(l.id, N),
              className: "px-2.5 py-1 bg-surface border border-border hover:bg-border text-text rounded-md text-[11px] font-medium transition-all",
              children: x("table.complete")
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => {
                window.confirm(
                  x("table.deleteConfirm", { title: ae(l.title) })
                ) && m(l.id);
              },
              className: "p-1 rounded text-muted hover:text-red-400 hover:bg-border transition-all",
              title: x("table.deleteTask"),
              children: /* @__PURE__ */ t($e, { size: 13 })
            }
          )
        ] }) })
      ] }, l.id);
    }) })
  ] }) }) });
}
function Pt({
  isOpen: e,
  onClose: a,
  statusOptions: o,
  initialStatus: m,
  onSubmit: c
}) {
  var b;
  const { t: u } = ge(), [x, N] = h(""), [l, y] = h(""), [D, E] = h(m || (((b = o[0]) == null ? void 0 : b.name) ?? "Todo")), [P, G] = h(!1), [w, U] = h(null);
  if (te(() => {
    if (m)
      E(m);
    else if (o.length > 0) {
      const k = o.find((M) => M.name.toLowerCase().includes("to do") || M.name.toLowerCase().includes("todo")) || o[0];
      E(k.name);
    }
  }, [m, o]), te(() => {
    const k = (M) => {
      M.key === "Escape" && e && a();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [e, a]), !e) return null;
  const j = async (k) => {
    if (k.preventDefault(), !!x.trim()) {
      G(!0), U(null);
      try {
        await c(x.trim(), l.trim(), D), N(""), y(""), a();
      } catch (M) {
        U((M == null ? void 0 : M.message) || u("createModal.errorFallback"));
      } finally {
        G(!1);
      }
    }
  };
  return /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4", children: /* @__PURE__ */ n("div", { className: "w-full max-w-md bg-surface border border-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150", children: [
    /* @__PURE__ */ n("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border bg-bg/80", children: [
      /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t(De, { size: 16, className: "text-accent" }),
        /* @__PURE__ */ t("span", { className: "font-semibold text-sm text-text", children: u("createModal.title") })
      ] }),
      /* @__PURE__ */ t(
        "button",
        {
          onClick: a,
          className: "text-muted hover:text-text p-1 rounded-md transition-colors",
          children: /* @__PURE__ */ t(He, { size: 15 })
        }
      )
    ] }),
    /* @__PURE__ */ n("form", { onSubmit: j, className: "flex flex-col gap-3.5 p-4 text-xs", children: [
      w && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs", children: w }),
      /* @__PURE__ */ n("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: u("createModal.titleLabel") }),
        /* @__PURE__ */ t(
          "input",
          {
            type: "text",
            required: !0,
            autoFocus: !0,
            placeholder: u("createModal.titlePlaceholder"),
            value: x,
            onChange: (k) => N(k.target.value),
            className: "bg-bg border border-border rounded-lg px-3 py-2 text-xs text-text focus:outline-none focus:border-accent transition-colors"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: u("createModal.bodyLabel") }),
        /* @__PURE__ */ t(
          "textarea",
          {
            rows: 3,
            placeholder: u("createModal.bodyPlaceholder"),
            value: l,
            onChange: (k) => y(k.target.value),
            className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-none transition-colors"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ t("label", { className: "font-medium text-muted", children: u("createModal.statusLabel") }),
        /* @__PURE__ */ t(
          "select",
          {
            value: D,
            onChange: (k) => E(k.target.value),
            className: "bg-bg border border-border rounded-lg px-2.5 py-2 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
            children: o.map((k) => /* @__PURE__ */ t("option", { value: k.name, children: k.name }, k.id))
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "flex items-center justify-end gap-2 pt-2 border-t border-border mt-2", children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: a,
            disabled: P,
            className: "px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-all",
            children: u("createModal.cancel")
          }
        ),
        /* @__PURE__ */ n(
          "button",
          {
            type: "submit",
            disabled: P || !x.trim(),
            className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
            children: [
              P && /* @__PURE__ */ t(he, { size: 13, className: "animate-spin" }),
              /* @__PURE__ */ t("span", { children: u(P ? "createModal.creating" : "createModal.create") })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function Tt(e) {
  if (!e) return "";
  try {
    return ht(e) || e;
  } catch {
    return e;
  }
}
function jt({
  task: e,
  statusOptions: a,
  onClose: o,
  onMoveStatus: m,
  onRemoveFromProject: c,
  onIssueDeleted: u,
  headerActions: x
}) {
  const N = Qe(), { t: l } = ge(), [y, D] = h(!1), [E, P] = h(null), [G, w] = h(null), [U, j] = h(null), [b, k] = h([]), [M, $] = h([]), [A, _] = h([]), [L, v] = h(""), [S, K] = h(!1), [B, re] = h(!1), [V, ne] = h(!1), [J, X] = h(!1), [ee, W] = h(null), Z = !!(e != null && e.repository && (e != null && e.number));
  te(() => {
    if (!e) return;
    const d = (f) => {
      f.key === "Escape" && o();
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [e, o]), te(() => {
    w(null), j(null), k([]), $([]), _([]), P(null), W(null), v(""), ne(!1);
  }, [e == null ? void 0 : e.id]);
  const oe = ke(
    async (d, f, z) => {
      D(!0), P(null);
      try {
        const C = await N.post(
          "/apps/github-projects/api/issue/details",
          { repository: d, number: f }
        );
        if (z != null && z()) return;
        C && C.ok ? (w((C.state || "OPEN").toUpperCase()), typeof C.body == "string" && j(C.body), k(Array.isArray(C.comments) ? C.comments : []), $(Array.isArray(C.labels) ? C.labels : []), _(Array.isArray(C.assignees) ? C.assignees : [])) : P((C == null ? void 0 : C.error) || "Failed to load issue details.");
      } catch (C) {
        if (z != null && z()) return;
        P((C == null ? void 0 : C.message) || "Failed to load issue details.");
      } finally {
        z != null && z() || D(!1);
      }
    },
    [N]
  );
  if (te(() => {
    if (!e || !e.repository || !e.number) return;
    let d = !1;
    return oe(e.repository, e.number, () => d), () => {
      d = !0;
    };
  }, [e == null ? void 0 : e.id, e == null ? void 0 : e.repository, e == null ? void 0 : e.number, oe]), !e) return null;
  const ue = ae(e.title), O = U !== null ? U : e.body || "", se = ae(O).trim(), xe = je(e.status), ve = Le(a), Q = G === "CLOSED", me = a.some((d) => d.name === e.status) ? a : e.status ? [{ id: e.status, name: e.status }, ...a] : a, ie = async (d) => {
    if (d.preventDefault(), !(!e.repository || !e.number || !L.trim())) {
      K(!0), W(null);
      try {
        const f = await N.post(
          "/apps/github-projects/api/issue/comment",
          {
            repository: e.repository,
            number: e.number,
            body: L.trim()
          }
        );
        f && f.ok ? (v(""), await oe(e.repository, e.number)) : W((f == null ? void 0 : f.error) || l("taskDetail.commentError"));
      } catch (f) {
        W((f == null ? void 0 : f.message) || l("taskDetail.commentError"));
      } finally {
        K(!1);
      }
    }
  }, le = async () => {
    if (!e.repository || !e.number) return;
    const d = Q ? "reopen" : "close";
    re(!0), W(null);
    try {
      const f = await N.post(
        "/apps/github-projects/api/issue/state",
        {
          repository: e.repository,
          number: e.number,
          action: d
        }
      );
      f && f.ok ? w((f.state || (d === "close" ? "CLOSED" : "OPEN")).toUpperCase()) : W((f == null ? void 0 : f.error) || l("taskDetail.stateError"));
    } catch (f) {
      W((f == null ? void 0 : f.message) || l("taskDetail.stateError"));
    } finally {
      re(!1);
    }
  }, pe = () => {
    window.confirm(l("taskCard.deleteConfirm", { title: ue })) && (c(e.id), o());
  }, s = async () => {
    if (!(!e.repository || !e.number)) {
      X(!0), W(null);
      try {
        const d = await N.post(
          "/apps/github-projects/api/issue/delete",
          {
            repository: e.repository,
            number: e.number
          }
        );
        d && d.ok ? (u == null || u(e.id), o()) : W((d == null ? void 0 : d.error) || l("taskDetail.deleteError"));
      } catch (d) {
        W((d == null ? void 0 : d.message) || l("taskDetail.deleteError"));
      } finally {
        X(!1);
      }
    }
  }, g = /* @__PURE__ */ t(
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
      onClick: (d) => {
        d.target === d.currentTarget && o();
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-label": ue,
      children: /* @__PURE__ */ n(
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
            /* @__PURE__ */ n(
              "div",
              {
                style: { flexShrink: 0, backgroundColor: "var(--bg, #16161c)" },
                className: "flex items-start justify-between gap-3 px-4 py-3 border-b border-border",
                children: [
                  /* @__PURE__ */ n("div", { className: "min-w-0 flex-1 flex flex-col gap-1", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      e.number ? /* @__PURE__ */ n("span", { className: "text-[11px] font-mono font-semibold text-muted bg-border/60 px-1.5 py-0.5 rounded", children: [
                        "#",
                        e.number
                      ] }) : /* @__PURE__ */ t("span", { className: "text-[10px] font-mono font-semibold text-muted bg-border px-1.5 py-0.5 rounded uppercase", children: l("taskDetail.badgeDraft") }),
                      e.repository && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono text-muted truncate max-w-[260px]", children: e.repository }),
                      Z && G && /* @__PURE__ */ n(
                        "span",
                        {
                          className: `inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${Q ? "bg-purple-500/10 text-purple-400 border-purple-500/30" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"}`,
                          children: [
                            Q ? /* @__PURE__ */ t(ye, { size: 11 }) : /* @__PURE__ */ t(st, { size: 11 }),
                            l(G === "MERGED" ? "taskDetail.badgeMerged" : Q ? "taskDetail.badgeClosed" : "taskDetail.badgeOpen")
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ t(
                      "h2",
                      {
                        style: { fontSize: "14px", lineHeight: 1.35 },
                        className: "font-semibold text-text break-words",
                        children: ue
                      }
                    )
                  ] }),
                  /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                    x,
                    e.url && /* @__PURE__ */ t(
                      "a",
                      {
                        href: e.url,
                        target: "_blank",
                        rel: "noreferrer",
                        title: l("taskDetail.openOnGitHub"),
                        className: "p-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-bg transition-colors",
                        children: /* @__PURE__ */ t(Te, { size: 14 })
                      }
                    ),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: o,
                        title: l("taskDetail.close"),
                        className: "p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg transition-colors",
                        children: /* @__PURE__ */ t(He, { size: 16 })
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ n(
              "div",
              {
                style: { flexShrink: 0 },
                className: "flex items-center justify-between gap-3 flex-wrap px-4 py-2 border-b border-border/70 text-xs",
                children: [
                  /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ t("label", { htmlFor: "task-detail-status", className: "text-muted font-medium", children: l("taskDetail.status") }),
                    /* @__PURE__ */ t(
                      "select",
                      {
                        id: "task-detail-status",
                        value: e.status,
                        onChange: (d) => m(e.id, d.target.value),
                        className: "bg-bg border border-border rounded-lg px-2.5 py-1 text-xs text-text focus:outline-none focus:border-accent cursor-pointer",
                        children: me.map((d) => /* @__PURE__ */ t("option", { value: d.name, children: d.name }, d.id))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ n("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    !xe && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        onClick: () => m(e.id, ve),
                        className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-medium transition-colors",
                        children: [
                          /* @__PURE__ */ t(ye, { size: 13 }),
                          /* @__PURE__ */ t("span", { children: l("table.complete") })
                        ]
                      }
                    ),
                    Z && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        onClick: le,
                        disabled: B || y,
                        className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-colors disabled:opacity-50 ${Q ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20" : "border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20"}`,
                        children: [
                          B ? /* @__PURE__ */ t(he, { size: 13, className: "animate-spin" }) : Q ? /* @__PURE__ */ t(it, { size: 13 }) : /* @__PURE__ */ t(ye, { size: 13 }),
                          /* @__PURE__ */ t("span", { children: l(B ? Q ? "taskDetail.reopeningIssue" : "taskDetail.closingIssue" : Q ? "taskDetail.reopenIssue" : "taskDetail.closeIssue") })
                        ]
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ n(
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
                  ee && /* @__PURE__ */ n("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2", children: [
                    /* @__PURE__ */ t(Oe, { size: 14, className: "shrink-0" }),
                    /* @__PURE__ */ t("span", { children: ee })
                  ] }),
                  Z && (M.length > 0 || A.length > 0) && /* @__PURE__ */ n("div", { className: "flex items-center gap-3 flex-wrap text-[11px]", children: [
                    M.length > 0 && /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 flex-wrap", children: M.map((d) => /* @__PURE__ */ t(
                      "span",
                      {
                        className: "px-2 py-0.5 rounded-full border border-border bg-bg text-text font-medium",
                        style: d.color ? {
                          borderColor: `#${d.color}55`,
                          backgroundColor: `#${d.color}18`
                        } : void 0,
                        children: d.name
                      },
                      d.name
                    )) }),
                    A.length > 0 && /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 text-muted", children: [
                      /* @__PURE__ */ n("span", { className: "font-medium", children: [
                        l("taskDetail.assignees"),
                        ":"
                      ] }),
                      /* @__PURE__ */ t("span", { className: "text-text font-mono", children: A.map((d) => `@${d}`).join(", ") })
                    ] })
                  ] }),
                  /* @__PURE__ */ n("section", { className: "flex flex-col gap-1.5", children: [
                    /* @__PURE__ */ t("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted", children: l("taskDetail.description") }),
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
                        children: se ? /* @__PURE__ */ t(Fe, { content: se }) : /* @__PURE__ */ t("p", { className: "text-muted italic", children: l("taskDetail.noDescription") })
                      }
                    )
                  ] }),
                  Z && /* @__PURE__ */ n("section", { className: "flex flex-col gap-3", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ n("h3", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5", children: [
                        /* @__PURE__ */ t(lt, { size: 13 }),
                        /* @__PURE__ */ n("span", { children: [
                          l("taskDetail.comments"),
                          " (",
                          b.length,
                          ")"
                        ] })
                      ] }),
                      /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          onClick: () => e.repository && e.number && oe(e.repository, e.number),
                          disabled: y,
                          className: "inline-flex items-center gap-1 text-[11px] text-muted hover:text-text transition-colors disabled:opacity-50",
                          children: [
                            /* @__PURE__ */ t(Ke, { size: 11, className: y ? "animate-spin" : "" }),
                            /* @__PURE__ */ t("span", { children: l("app.refreshTasks") })
                          ]
                        }
                      )
                    ] }),
                    E && /* @__PURE__ */ t("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400", children: E }),
                    y && b.length === 0 ? /* @__PURE__ */ n("div", { className: "flex items-center gap-2 text-muted py-3", children: [
                      /* @__PURE__ */ t(he, { size: 14, className: "animate-spin" }),
                      /* @__PURE__ */ t("span", { children: l("taskDetail.loading") })
                    ] }) : b.length === 0 ? /* @__PURE__ */ t("p", { className: "text-muted italic py-1", children: l("taskDetail.noComments") }) : /* @__PURE__ */ t("div", { className: "flex flex-col gap-2.5", children: b.map((d, f) => /* @__PURE__ */ n(
                      "div",
                      {
                        className: "rounded-lg border border-border bg-bg overflow-hidden",
                        children: [
                          /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-surface/60 border-b border-border/60 text-[11px]", children: [
                            /* @__PURE__ */ n("span", { className: "font-semibold text-text", children: [
                              "@",
                              d.author
                            ] }),
                            d.createdAt && /* @__PURE__ */ t("span", { className: "text-muted", children: Tt(d.createdAt) })
                          ] }),
                          /* @__PURE__ */ t("div", { className: "p-3 text-text leading-relaxed", children: /* @__PURE__ */ t(Fe, { content: ae(d.body) }) })
                        ]
                      },
                      d.id || `${d.author}-${d.createdAt}-${f}`
                    )) }),
                    /* @__PURE__ */ n("form", { onSubmit: ie, className: "flex flex-col gap-2 pt-1", children: [
                      /* @__PURE__ */ t(
                        "textarea",
                        {
                          rows: 3,
                          placeholder: l("taskDetail.addCommentPlaceholder"),
                          value: L,
                          onChange: (d) => v(d.target.value),
                          disabled: S,
                          className: "bg-bg border border-border rounded-lg p-2.5 text-xs text-text focus:outline-none focus:border-accent resize-y transition-colors disabled:opacity-60"
                        }
                      ),
                      /* @__PURE__ */ t("div", { className: "flex justify-end", children: /* @__PURE__ */ n(
                        "button",
                        {
                          type: "submit",
                          disabled: S || !L.trim(),
                          className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-text hover:opacity-90 font-medium transition-all disabled:opacity-50",
                          children: [
                            S ? /* @__PURE__ */ t(he, { size: 13, className: "animate-spin" }) : /* @__PURE__ */ t(dt, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: l(S ? "taskDetail.posting" : "taskDetail.comment") })
                          ]
                        }
                      ) })
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ n(
              "div",
              {
                style: { flexShrink: 0, backgroundColor: "var(--bg, #16161c)" },
                className: "px-4 py-2.5 border-t border-border flex flex-col gap-2 text-xs",
                children: [
                  Z && V && /* @__PURE__ */ n("div", { className: "p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-between gap-3 flex-wrap", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-2 text-red-400", children: [
                      /* @__PURE__ */ t(Oe, { size: 14, className: "shrink-0" }),
                      /* @__PURE__ */ t("span", { children: l("taskDetail.deleteIssueConfirm", {
                        number: e.number ?? "",
                        title: ue
                      }) })
                    ] }),
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-2 shrink-0", children: [
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          onClick: () => ne(!1),
                          disabled: J,
                          className: "px-2.5 py-1 rounded-md border border-border text-muted hover:text-text bg-surface transition-colors",
                          children: l("createModal.cancel")
                        }
                      ),
                      /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          onClick: s,
                          disabled: J,
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 text-white hover:bg-red-500 font-medium transition-colors disabled:opacity-50",
                          children: [
                            J && /* @__PURE__ */ t(he, { size: 12, className: "animate-spin" }),
                            /* @__PURE__ */ t("span", { children: l("taskDetail.deleteIssueOnGitHub") })
                          ]
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          onClick: pe,
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors",
                          children: [
                            /* @__PURE__ */ t(ct, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: l("taskDetail.removeFromProject") })
                          ]
                        }
                      ),
                      Z && !V && /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          onClick: () => ne(!0),
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-medium transition-colors",
                          children: [
                            /* @__PURE__ */ t($e, { size: 13 }),
                            /* @__PURE__ */ t("span", { children: l("taskDetail.deleteIssueOnGitHub") })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ t(
                      "button",
                      {
                        type: "button",
                        onClick: o,
                        className: "px-3 py-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-surface font-medium transition-colors",
                        children: l("taskDetail.close")
                      }
                    )
                  ] })
                ]
              }
            )
          ]
        }
      )
    }
  );
  return typeof document < "u" ? Ge(g, document.body) : g;
}
const St = 3e3, Et = 240;
function Ye(e) {
  if (!e) return null;
  const { owner: a, projectTitle: o, projectNumber: m } = e, c = [];
  a && c.push(a), o && c.push(o);
  let u = c.join(" / ");
  return m && m > 0 && (u = u ? `${u} (#${m})` : `#${m}`), u || null;
}
function Je(e, a) {
  const o = ae(e).trim();
  return o ? o.length <= a ? o : `${o.slice(0, a).trimEnd()}

[... truncated after ${a} characters]` : null;
}
function At(e, a) {
  const o = ae(e.title).trim() || "(Untitled)", m = e.number ? `#${e.number}` : "DRAFT", c = [`Task: ${o} (${m})`], u = Ye(a);
  u && c.push(`Project: ${u}`), e.repository && c.push(`Repository: ${e.repository}`), e.status && c.push(`Status: ${e.status}`), e.type && c.push(`Type: ${e.type}`), e.url && c.push(`URL: ${e.url}`);
  const x = Je(e.body, St);
  return x && c.push("", "Description:", x), c.join(`
`);
}
function zt(e, a, o) {
  const m = [`Column: ${e} (${a.length} tasks)`], c = Ye(o);
  return c && m.push(`Project: ${c}`), m.push("", "Tasks:"), a.forEach((u, x) => {
    const N = ae(u.title).trim() || "(Untitled)", y = [u.number ? `#${u.number}` : "DRAFT"];
    u.repository && y.push(u.repository), u.type && y.push(u.type);
    let D = `${x + 1}. ${N} [${y.join(" · ")}]`;
    u.url && (D += `
   URL: ${u.url}`);
    const E = Je(u.body, Et);
    if (E) {
      const P = E.replace(/\s+/g, " ");
      D += `
   Summary: ${P}`;
    }
    m.push(D);
  }), m.join(`
`);
}
const Me = {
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
    runParallelSubagents: (e, a, o) => `Coordinate parallel execution of the ${a} task(s) in the "${e}" column using isolated subagents and separate git branches/worktrees. First identify any shared-file conflicts or dependencies, then spawn independent subagents to implement and verify each task, and report consolidated status and branch/commit results.

${o}`,
    planPrioritizeColumn: (e, a) => `Analyze and prioritize all tasks in the "${e}" column. Recommend execution order based on impact, dependencies, and risk, flag any ambiguous items needing refinement, and suggest which tasks can be parallelized.

${a}`,
    summarizeColumn: (e, a) => `Summarize the current status, themes, potential blockers, and recommended next actions for the "${e}" column.

${a}`,
    askColumn: (e, a) => `Regarding the "${e}" column in GitHub Projects:

${a}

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
    runParallelSubagents: (e, a, o) => `Coordina la ejecución en paralelo de las ${a} tarea(s) de la columna "${e}" usando subagentes aislados y ramas/worktrees independientes. Primero identifica conflictos de archivos compartidos o dependencias, luego lanza subagentes independientes para implementar y verificar cada tarea, y entrega un reporte consolidado con ramas y commits.

${o}`,
    planPrioritizeColumn: (e, a) => `Analiza y prioriza todas las tareas de la columna "${e}". Recomienda un orden de ejecución según impacto, dependencias y riesgo, señala elementos ambiguos que requieran refinamiento e indica cuáles pueden ejecutarse en paralelo.

${a}`,
    summarizeColumn: (e, a) => `Resume el estado actual, temas principales, posibles bloqueos y próximos pasos recomendados para la columna "${e}".

${a}`,
    askColumn: (e, a) => `Respecto a la columna "${e}" en GitHub Projects:

${a}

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
    runParallelSubagents: (e, a, o) => `Coordene a execução em paralelo das ${a} tarefa(s) da coluna "${e}" usando subagentes isolados e branches/worktrees separados. Primeiro identifique conflitos de arquivos compartilhados ou dependências, depois acione subagentes independentes para implementar e verificar cada tarefa, e apresente um resumo consolidado com branches e commits.

${o}`,
    planPrioritizeColumn: (e, a) => `Analise e priorize todas as tarefas da coluna "${e}". Recomende a ordem de execução com base em impacto, dependências e risco, sinalize itens ambíguos que precisam de refinamento e indique quais podem rodar em paralelo.

${a}`,
    summarizeColumn: (e, a) => `Resuma o status atual, temas principais, possíveis bloqueios e próximas ações recomendadas para a coluna "${e}".

${a}`,
    askColumn: (e, a) => `Sobre a coluna "${e}" no GitHub Projects:

${a}

`
  }
};
function It(e, a, o = "en") {
  const m = At(e, a), c = Me[o] || Me.en, u = e.type === "PULL_REQUEST";
  return [
    {
      id: "ask-agent",
      label: I("agentMenu.askAgent", void 0, o),
      description: I("agentMenu.askAgentDesc", void 0, o),
      autoSend: !1,
      message: c.askTask(m)
    },
    {
      id: "create-plan",
      label: I("agentMenu.createPlan", void 0, o),
      description: I("agentMenu.createPlanDesc", void 0, o),
      autoSend: !0,
      message: c.createPlan(m)
    },
    {
      id: "work-new-branch",
      label: I("agentMenu.workNewBranch", void 0, o),
      description: I("agentMenu.workNewBranchDesc", void 0, o),
      autoSend: !0,
      message: c.workNewBranch(m)
    },
    {
      id: "assign-project-manager",
      label: I("agentMenu.assignProjectManager", void 0, o),
      description: I("agentMenu.assignProjectManagerDesc", void 0, o),
      agent: "project-manager",
      autoSend: !0,
      message: c.assignProjectManager(m)
    },
    {
      id: "break-subtasks",
      label: I("agentMenu.breakSubtasks", void 0, o),
      description: I("agentMenu.breakSubtasksDesc", void 0, o),
      autoSend: !0,
      message: c.breakSubtasks(m)
    },
    u ? {
      id: "review-pr",
      label: I("agentMenu.reviewPr", void 0, o),
      description: I("agentMenu.reviewPrDesc", void 0, o),
      autoSend: !0,
      message: c.reviewPr(m)
    } : {
      id: "investigate-code",
      label: I("agentMenu.investigateCode", void 0, o),
      description: I("agentMenu.investigateCodeDesc", void 0, o),
      autoSend: !0,
      message: c.investigateCode(m)
    }
  ];
}
function Rt(e, a, o, m = "en") {
  const c = zt(e, a, o), u = Me[m] || Me.en;
  return [
    {
      id: "run-parallel-subagents",
      label: I("agentMenu.runParallelSubagents", void 0, m),
      description: I("agentMenu.runParallelSubagentsDesc", void 0, m),
      autoSend: !0,
      message: u.runParallelSubagents(e, a.length, c)
    },
    {
      id: "plan-prioritize-column",
      label: I("agentMenu.planPrioritizeColumn", void 0, m),
      description: I("agentMenu.planPrioritizeColumnDesc", void 0, m),
      agent: "project-manager",
      autoSend: !0,
      message: u.planPrioritizeColumn(e, c)
    },
    {
      id: "summarize-column",
      label: I("agentMenu.summarizeColumn", void 0, m),
      description: I("agentMenu.summarizeColumnDesc", void 0, m),
      autoSend: !0,
      message: u.summarizeColumn(e, c)
    },
    {
      id: "ask-column",
      label: I("agentMenu.askColumn", void 0, m),
      description: I("agentMenu.askColumnDesc", void 0, m),
      autoSend: !1,
      message: u.askColumn(e, c)
    }
  ];
}
const Ae = 272, be = 8, ze = 6;
function qe(e, a, o) {
  const m = window.innerWidth, c = window.innerHeight;
  let u = e.right - a;
  u < be && (u = Math.min(e.left, m - a - be)), u = Math.max(be, Math.min(u, m - a - be));
  const x = c - e.bottom - be, N = e.top - be;
  let l;
  return x >= o + ze || x >= N ? l = e.bottom + ze : l = e.top - o - ze, l = Math.max(be, Math.min(l, c - o - be)), { top: l, left: u };
}
function Xe({
  headerTitle: e,
  headerSubtitle: a,
  triggerTooltip: o,
  actions: m,
  className: c,
  size: u,
  disabled: x = !1
}) {
  const { openChat: N } = xt(), [l, y] = h(!1), [D, E] = h({ top: 0, left: 0 }), P = Ne(null), G = Ne(null), w = ke(() => {
    const b = P.current;
    if (!b) return;
    const k = b.getBoundingClientRect(), M = G.current, $ = (M == null ? void 0 : M.offsetWidth) || Ae, A = (M == null ? void 0 : M.offsetHeight) || 260;
    E(qe(k, $, A));
  }, []);
  Ze(() => {
    l && w();
  }, [l, w, m.length]), te(() => {
    if (!l) return;
    const b = (A) => {
      A.key === "Escape" && (A.stopPropagation(), y(!1));
    }, k = (A) => {
      var L, v;
      const _ = A.target;
      _ && ((L = P.current) != null && L.contains(_) || (v = G.current) != null && v.contains(_) || y(!1));
    }, M = (A) => {
      var L;
      const _ = A.target;
      _ && ((L = G.current) != null && L.contains(_)) || y(!1);
    }, $ = () => {
      y(!1);
    };
    return window.addEventListener("keydown", b), document.addEventListener("mousedown", k), window.addEventListener("scroll", M, !0), window.addEventListener("resize", $), () => {
      window.removeEventListener("keydown", b), document.removeEventListener("mousedown", k), window.removeEventListener("scroll", M, !0), window.removeEventListener("resize", $);
    };
  }, [l]);
  const U = (b) => {
    if (b.stopPropagation(), b.preventDefault(), !x) {
      if (!l && P.current) {
        const k = P.current.getBoundingClientRect();
        E(qe(k, Ae, 260));
      }
      y((k) => !k);
    }
  }, j = (b, k) => {
    b.stopPropagation(), b.preventDefault(), y(!1), N({
      agent: k.agent,
      message: k.message,
      autoSend: k.autoSend
    });
  };
  return /* @__PURE__ */ n(Pe, { children: [
    /* @__PURE__ */ t(
      "button",
      {
        ref: P,
        type: "button",
        disabled: x,
        onClick: U,
        onMouseDown: (b) => b.stopPropagation(),
        title: o,
        "aria-label": o,
        "aria-expanded": l,
        "aria-haspopup": "menu",
        className: c || "p-1 rounded hover:bg-border text-muted hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed",
        children: /* @__PURE__ */ t(_e, { size: u ?? 12 })
      }
    ),
    l && typeof document < "u" && Ge(
      /* @__PURE__ */ n(
        "div",
        {
          ref: G,
          role: "menu",
          onClick: (b) => b.stopPropagation(),
          onMouseDown: (b) => b.stopPropagation(),
          style: {
            position: "fixed",
            top: `${D.top}px`,
            left: `${D.left}px`,
            width: `${Ae}px`,
            zIndex: 9999,
            backgroundColor: "var(--bg-elevated, var(--card, var(--bg, #1e1e2e)))",
            borderColor: "var(--border)",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)"
          },
          className: "border border-border rounded-xl overflow-hidden text-xs select-none",
          children: [
            /* @__PURE__ */ n(
              "div",
              {
                style: { backgroundColor: "var(--bg, #16161c)" },
                className: "flex items-center justify-between gap-2 px-3 py-2 border-b border-border/60",
                children: [
                  /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                    /* @__PURE__ */ t(_e, { size: 13, className: "text-accent shrink-0" }),
                    /* @__PURE__ */ t("span", { className: "font-semibold text-[11px] text-text truncate", children: e })
                  ] }),
                  a && /* @__PURE__ */ t("span", { className: "text-[10px] font-medium text-muted shrink-0 px-1.5 py-0.5 rounded bg-border/60", children: a })
                ]
              }
            ),
            /* @__PURE__ */ t("div", { className: "max-h-80 overflow-y-auto py-1", children: m.map((b) => /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: (k) => j(k, b),
                className: "w-full text-left px-3 py-2 hover:bg-border/70 transition-colors flex flex-col gap-0.5",
                children: [
                  /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ t("span", { className: "font-medium text-xs text-text leading-tight", children: b.label }),
                    b.agent && /* @__PURE__ */ t("span", { className: "text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0", children: b.agent })
                  ] }),
                  /* @__PURE__ */ t("span", { className: "text-[10px] text-muted leading-snug", children: b.description })
                ]
              },
              b.id
            )) })
          ]
        }
      ),
      document.body
    )
  ] });
}
function Ie({
  task: e,
  projectTitle: a,
  projectNumber: o,
  owner: m,
  className: c,
  size: u
}) {
  const { locale: x, t: N } = ge(), l = ce(
    () => It(
      e,
      { projectTitle: a, projectNumber: o, owner: m },
      x
    ),
    [e, a, o, m, x]
  );
  return /* @__PURE__ */ t(
    Xe,
    {
      headerTitle: N("agentMenu.taskHeader"),
      headerSubtitle: e.number ? `#${e.number}` : N("taskCard.draft"),
      triggerTooltip: N("agentMenu.taskTriggerTooltip"),
      actions: l,
      className: c,
      size: u
    }
  );
}
function $t({
  columnName: e,
  tasks: a,
  projectTitle: o,
  projectNumber: m,
  owner: c,
  className: u,
  size: x
}) {
  const { locale: N, t: l } = ge(), y = ce(
    () => Rt(
      e,
      a,
      { projectTitle: o, projectNumber: m, owner: c },
      N
    ),
    [e, a, o, m, c, N]
  );
  if (a.length === 0)
    return null;
  const D = a.length === 1 ? l("agentMenu.columnTaskCountSingular") : l("agentMenu.columnTaskCount", { count: a.length });
  return /* @__PURE__ */ t(
    Xe,
    {
      headerTitle: l("agentMenu.columnHeader", { column: e }),
      headerSubtitle: D,
      triggerTooltip: l("agentMenu.columnTriggerTooltip", { column: e }),
      actions: y,
      className: u,
      size: x
    }
  );
}
function Ht({ count: e = 3 }) {
  return /* @__PURE__ */ t("div", { className: "flex items-start gap-3 w-full overflow-x-hidden animate-pulse", children: Array.from({ length: e }).map((a, o) => /* @__PURE__ */ n(
    "div",
    {
      className: "flex flex-col w-[300px] shrink-0 rounded-xl bg-surface/60 border border-border/60 overflow-hidden p-3 gap-3",
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between pb-2 border-b border-border/40", children: [
          /* @__PURE__ */ t("div", { className: "h-4 w-28 bg-border/80 rounded" }),
          /* @__PURE__ */ t("div", { className: "h-4 w-6 bg-border/60 rounded-full" })
        ] }),
        /* @__PURE__ */ n("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ n("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-full bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-3/4 bg-border/40 rounded" }),
            /* @__PURE__ */ n("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-5/6 bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-1/2 bg-border/40 rounded" }),
            /* @__PURE__ */ n("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "h-20 bg-bg/80 border border-border/40 rounded-lg p-3 flex flex-col justify-between", children: [
            /* @__PURE__ */ t("div", { className: "h-3 w-4/5 bg-border/60 rounded" }),
            /* @__PURE__ */ t("div", { className: "h-3 w-2/3 bg-border/40 rounded" }),
            /* @__PURE__ */ n("div", { className: "flex justify-between items-center pt-2", children: [
              /* @__PURE__ */ t("div", { className: "h-2.5 w-12 bg-border/60 rounded" }),
              /* @__PURE__ */ t("div", { className: "h-2.5 w-16 bg-border/40 rounded" })
            ] })
          ] })
        ] })
      ]
    },
    o
  )) });
}
const Ue = "", Re = 0, We = [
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
function qt() {
  const e = Qe(), { t: a } = ge(), [o, m] = h(() => {
    try {
      return localStorage.getItem("kiro_gh_owner") || Ue;
    } catch {
      return Ue;
    }
  }), [c, u] = h(() => {
    try {
      const r = localStorage.getItem("kiro_gh_project_num"), p = r ? parseInt(r, 10) : Re;
      return Number.isFinite(p) && p > 0 ? p : Re;
    } catch {
      return Re;
    }
  }), [x, N] = h(() => {
    try {
      return localStorage.getItem("kiro_gh_subview") || "board";
    } catch {
      return "board";
    }
  }), [l, y] = h(() => {
    try {
      return localStorage.getItem("kiro_gh_col_count") || "all";
    } catch {
      return "all";
    }
  }), [D, E] = h(0), [P, G] = h([]), [w, U] = h(""), [j, b] = h([]), [k, M] = h([]), [$, A] = h("GitHub Projects"), [_, L] = h(""), [v, S] = h(!0), [K, B] = h(null), [re, V] = h(!1), [ne, J] = h(), [X, ee] = h(null), W = ce(
    () => X ? j.find((r) => r.id === X) ?? null : null,
    [X, j]
  ), Z = (r) => {
    u(r);
    try {
      localStorage.setItem("kiro_gh_project_num", String(r));
    } catch {
    }
    const p = P.find((i) => i.number === r);
    p && A(p.title);
  }, oe = (r) => {
    N(r);
    try {
      localStorage.setItem("kiro_gh_subview", r);
    } catch {
    }
  }, ue = (r) => {
    y(r);
    try {
      localStorage.setItem("kiro_gh_col_count", r);
    } catch {
    }
  }, [O, se] = h(o);
  te(() => {
    const r = o.trim();
    if (!r) {
      se("");
      return;
    }
    const p = setTimeout(() => {
      se(r);
      try {
        localStorage.setItem("kiro_gh_owner", r);
      } catch {
      }
    }, 350);
    return () => clearTimeout(p);
  }, [o]);
  const xe = ke(async () => {
    try {
      const r = await e.get(`/apps/github-projects/api/projects?owner=${encodeURIComponent(O)}`);
      if (r && r.ok && Array.isArray(r.projects)) {
        if (G(r.projects), !O && (r != null && r.owner)) {
          m(r.owner), se(r.owner);
          try {
            localStorage.setItem("kiro_gh_owner", r.owner);
          } catch {
          }
        }
        const p = r.projects.find((i) => i.number === c);
        if (p)
          A(p.title), p.url && L(p.url);
        else {
          const i = r.projects[0];
          i ? (u(i.number), A(i.title), i.url && L(i.url)) : (L(""), A(a("app.noProjectsFound")));
        }
      }
    } catch (r) {
      console.warn("Error listing available projects:", r);
    }
  }, [e, O, c, a]), ve = ke(
    (r, p, i) => {
      if (!p || i <= 0) return r;
      try {
        const H = localStorage.getItem(`kiro_gh_order_${p}_${i}`);
        if (!H) return r;
        const F = JSON.parse(H);
        if (!Array.isArray(F) || F.length === 0) return r;
        const T = new Map(F.map((R, q) => [R, q]));
        return [...r].sort((R, q) => {
          const de = T.has(R.id) ? T.get(R.id) : Number.MAX_SAFE_INTEGER, fe = T.has(q.id) ? T.get(q.id) : Number.MAX_SAFE_INTEGER;
          return de - fe;
        });
      } catch {
        return r;
      }
    },
    []
  ), Q = ke(
    (r) => {
      if (!(!o || c <= 0))
        try {
          localStorage.setItem(
            `kiro_gh_order_${o}_${c}`,
            JSON.stringify(r.map((p) => p.id))
          );
        } catch {
        }
    },
    [o, c]
  ), me = ke(async () => {
    var r, p;
    S(!0), B(null);
    try {
      const i = await e.post("/apps/github-projects/api/tasks", {
        owner: O,
        project_number: c,
        limit: 300
      });
      if (i && i.ok && Array.isArray(i.tasks)) {
        if (!O && (i != null && i.owner)) {
          m(i.owner), se(i.owner);
          try {
            localStorage.setItem("kiro_gh_owner", i.owner);
          } catch {
          }
        }
        const H = (i == null ? void 0 : i.owner) || O, F = c > 0 ? c : ((r = i.project) == null ? void 0 : r.number) ?? c;
        if (b(ve(i.tasks, H, F)), i.project) {
          i.project.title && A(i.project.title), i.project.url && L(i.project.url), c <= 0 && i.project.number && u(i.project.number);
          const T = (p = i.project.status_fields) == null ? void 0 : p.find(
            (R) => {
              var q;
              return R.name.toLowerCase() === "status" || ((q = R.options) == null ? void 0 : q.length) > 0;
            }
          );
          T && Array.isArray(T.options) && T.options.length > 0 && M(T.options);
        } else
          M([]);
      } else
        B((i == null ? void 0 : i.error) || a("app.noTasksFound"));
    } catch (i) {
      B((i == null ? void 0 : i.message) || a("app.backendError"));
    } finally {
      S(!1);
    }
  }, [e, O, c, a, ve]);
  te(() => {
    xe();
  }, [xe]), te(() => {
    me();
  }, [me]);
  const ie = ce(() => {
    if (k.length > 0) return k;
    const r = /* @__PURE__ */ new Set();
    j.forEach((i) => {
      i.status && r.add(i.status);
    });
    const p = Array.from(r).map((i) => ({ id: i, name: i }));
    return p.sort((i, H) => {
      const F = i.name.toLowerCase(), T = H.name.toLowerCase(), R = We.findIndex((de) => F.includes(de)), q = We.findIndex((de) => T.includes(de));
      return R !== -1 && q !== -1 ? R - q : R !== -1 ? -1 : q !== -1 ? 1 : i.name.localeCompare(H.name);
    }), p.length > 0 ? p : [
      { id: "todo", name: "Todo" },
      { id: "in_progress", name: "In Progress" },
      { id: "done", name: "Done" }
    ];
  }, [k, j]), le = ce(() => {
    if (!w.trim()) return j;
    const r = w.toLowerCase();
    return j.filter(
      (p) => p.title.toLowerCase().includes(r) || p.number && String(p.number).includes(r) || p.repository && p.repository.toLowerCase().includes(r) || p.status && p.status.toLowerCase().includes(r)
    );
  }, [j, w]), pe = async (r, p) => {
    const i = [...j];
    b(
      (H) => H.map((F) => F.id === r ? { ...F, status: p } : F)
    );
    try {
      await e.post("/apps/github-projects/api/task/update-status", {
        owner: o,
        project_number: c,
        item_id: r,
        status: p
      });
    } catch (H) {
      alert(a("app.moveTaskError", { error: (H == null ? void 0 : H.message) || String(H) })), b(i);
    }
  }, s = async (r, p, i, H = "after") => {
    const F = j.find((Y) => Y.id === r);
    if (!F) return;
    const T = F.status !== p, R = [...j], q = j.filter((Y) => Y.id !== r), de = T ? { ...F, status: p } : F;
    let fe;
    if (i) {
      const Y = q.findIndex((we) => we.id === i);
      if (Y !== -1) {
        const we = H === "before" ? Y : Y + 1;
        fe = [
          ...q.slice(0, we),
          de,
          ...q.slice(we)
        ];
      } else
        fe = [...q, de];
    } else
      fe = [...q, de];
    if (b(fe), Q(fe), T)
      try {
        await e.post("/apps/github-projects/api/task/update-status", {
          owner: o,
          project_number: c,
          item_id: r,
          status: p
        });
      } catch (Y) {
        alert(a("app.moveTaskError", { error: (Y == null ? void 0 : Y.message) || String(Y) })), b(R), Q(R);
      }
  }, g = async (r) => {
    const p = [...j];
    b((i) => i.filter((H) => H.id !== r)), X === r && ee(null);
    try {
      await e.post("/apps/github-projects/api/task/delete", {
        owner: o,
        project_number: c,
        item_id: r
      });
    } catch (i) {
      alert(a("app.deleteTaskError", { error: (i == null ? void 0 : i.message) || String(i) })), b(p);
    }
  }, d = (r) => {
    b((p) => p.filter((i) => i.id !== r)), X === r && ee(null);
  }, f = async (r, p, i) => {
    await e.post("/apps/github-projects/api/task/create", {
      owner: o,
      project_number: c,
      title: r,
      body: p,
      status: i
    }), await me();
  }, z = async (r, p) => {
    try {
      const i = await e.post("/apps/github-projects/api/column/create", {
        owner: o,
        project_number: c,
        name: r,
        color: p
      });
      if (i && i.ok && Array.isArray(i.options))
        M(i.options);
      else
        throw new Error((i == null ? void 0 : i.error) || "Unknown error");
    } catch (i) {
      throw alert(a("kanban.columnCreateError", { error: (i == null ? void 0 : i.message) || String(i) })), i;
    }
  }, C = async (r, p, i) => {
    const H = [...k], F = [...j];
    M(
      (T) => T.map((R) => R.id === r ? { ...R, name: i } : R)
    ), b(
      (T) => T.map((R) => R.status === p ? { ...R, status: i } : R)
    );
    try {
      const T = await e.post("/apps/github-projects/api/column/rename", {
        owner: o,
        project_number: c,
        option_id: r,
        old_name: p,
        new_name: i
      });
      if (T && T.ok && Array.isArray(T.options))
        M(T.options);
      else
        throw new Error((T == null ? void 0 : T.error) || "Unknown error");
    } catch (T) {
      throw alert(a("kanban.columnRenameError", { error: (T == null ? void 0 : T.message) || String(T) })), M(H), b(F), T;
    }
  };
  return /* @__PURE__ */ n("div", { className: "flex flex-col h-full w-full bg-surface text-text select-none overflow-hidden", children: [
    /* @__PURE__ */ n("header", { className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-bg/70 px-4 py-2.5 text-xs min-h-[52px]", children: [
      /* @__PURE__ */ n("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t("div", { className: "p-1.5 rounded-lg bg-accent/10 text-accent", children: /* @__PURE__ */ t(ut, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "font-bold text-sm tracking-tight text-text", children: "GitHub Projects" })
        ] }),
        /* @__PURE__ */ t("div", { className: "h-4 w-[1px] bg-border hidden sm:block" }),
        /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 bg-surface border border-border rounded-lg px-2.5 py-1 text-xs shadow-2xs", children: [
          P.length > 0 ? /* @__PURE__ */ t(
            "select",
            {
              id: "project-selector",
              value: c,
              onChange: (r) => Z(parseInt(r.target.value, 10)),
              className: "bg-transparent border-none text-text font-semibold focus:outline-none cursor-pointer pr-1",
              children: P.map((r) => /* @__PURE__ */ n("option", { value: r.number, children: [
                r.owner,
                " / ",
                r.title,
                " #",
                r.number
              ] }, r.id || r.number))
            }
          ) : /* @__PURE__ */ n(Pe, { children: [
            /* @__PURE__ */ t(
              "input",
              {
                type: "text",
                value: o,
                onChange: (r) => m(r.target.value),
                className: "bg-transparent border-none w-16 text-text font-semibold focus:outline-none",
                title: a("app.ownerTooltip")
              }
            ),
            /* @__PURE__ */ t("span", { className: "text-muted", children: "/" }),
            /* @__PURE__ */ t("span", { className: "font-semibold text-text truncate max-w-[140px]", children: $ }),
            /* @__PURE__ */ t("span", { className: "text-muted", children: "#" }),
            /* @__PURE__ */ t(
              "input",
              {
                type: "number",
                value: c,
                onChange: (r) => Z(parseInt(r.target.value, 10) || 1),
                className: "bg-transparent border-none w-8 text-muted focus:outline-none",
                title: a("app.projectNumberTooltip")
              }
            )
          ] }),
          /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded-md bg-border text-[11px] font-bold text-muted ml-1", title: a("app.totalTasksTooltip"), children: j.length }),
          (_ || o && c > 0) && /* @__PURE__ */ t(
            "a",
            {
              href: _ || `https://github.com/users/${o}/projects/${c}`,
              target: "_blank",
              rel: "noreferrer",
              className: "text-muted hover:text-text p-0.5 ml-0.5",
              title: a("app.openProjectOnGitHub"),
              children: /* @__PURE__ */ t(Te, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "flex items-center border border-border rounded-lg overflow-hidden bg-bg/50 shadow-2xs", children: [
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => oe("board"),
              className: `px-3 py-1 font-semibold transition-all ${x === "board" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: a("app.tabBoard")
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              onClick: () => oe("table"),
              className: `px-3 py-1 font-semibold transition-all ${x === "table" ? "bg-border text-text shadow-xs" : "text-muted hover:text-text"}`,
              children: a("app.tabTable")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ n("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ t(mt, { size: 13, className: "absolute left-2.5 text-muted pointer-events-none" }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "text",
              placeholder: a("app.searchPlaceholder"),
              value: w,
              onChange: (r) => U(r.target.value),
              className: "bg-bg border border-border rounded-lg pl-7 pr-2.5 py-1 text-xs text-text placeholder:text-muted/60 focus:outline-none focus:border-accent w-36 sm:w-48 transition-all"
            }
          )
        ] }),
        x === "board" && /* @__PURE__ */ n("div", { className: "flex items-center gap-1 bg-bg border border-border rounded-lg px-2 py-0.5 shadow-2xs", children: [
          /* @__PURE__ */ t(pt, { size: 12, className: "text-muted" }),
          /* @__PURE__ */ n(
            "select",
            {
              id: "column-count-selector",
              value: l,
              onChange: (r) => ue(r.target.value),
              className: "bg-transparent text-xs text-text border-none focus:outline-none cursor-pointer pr-1",
              title: a("app.visibleColumnsTooltip"),
              children: [
                /* @__PURE__ */ t("option", { value: "1", children: a("app.columns1") }),
                /* @__PURE__ */ t("option", { value: "2", children: a("app.columns2") }),
                /* @__PURE__ */ t("option", { value: "3", children: a("app.columns3") }),
                /* @__PURE__ */ t("option", { value: "4", children: a("app.columns4") }),
                /* @__PURE__ */ t("option", { value: "all", children: a("app.columnsAll") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n(
          "button",
          {
            onClick: () => {
              J(void 0), V(!0);
            },
            className: "flex items-center gap-1.5 bg-accent text-accent-text hover:opacity-90 px-3 py-1 rounded-lg text-xs font-semibold transition-all shadow-xs",
            children: [
              /* @__PURE__ */ t(De, { size: 13 }),
              /* @__PURE__ */ t("span", { children: a("app.newTask") })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            onClick: me,
            disabled: v,
            className: "p-1.5 rounded-lg border border-border hover:bg-surface text-muted hover:text-text transition-all",
            title: a("app.refreshTasks"),
            children: /* @__PURE__ */ t(Ke, { size: 13, className: v ? "animate-spin text-accent" : "" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ n("main", { className: "flex-1 overflow-x-auto overflow-y-auto p-4 bg-bg/40 min-h-0", children: [
      K && /* @__PURE__ */ n("div", { className: "flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs mb-4", children: [
        /* @__PURE__ */ t(bt, { size: 15 }),
        /* @__PURE__ */ t("span", { children: K })
      ] }),
      v && j.length === 0 ? /* @__PURE__ */ t(Ht, { count: l === "1" ? 1 : 4 }) : x === "table" ? /* @__PURE__ */ t(
        Mt,
        {
          tasks: le,
          statusOptions: ie,
          onMoveStatus: pe,
          onDelete: g,
          onSelectTask: (r) => ee(r.id),
          extraRowActions: (r) => /* @__PURE__ */ t(
            Ie,
            {
              task: r,
              projectTitle: $,
              projectNumber: c,
              owner: o,
              size: 13
            }
          )
        }
      ) : /* @__PURE__ */ t(
        Dt,
        {
          tasks: le,
          statusOptions: ie,
          columnCount: l,
          activeColIndex: D,
          onColIndexChange: E,
          onMoveStatus: pe,
          onReorderTask: s,
          onDelete: g,
          onOpenCreate: (r) => {
            J(r), V(!0);
          },
          onCreateColumn: z,
          onRenameColumn: C,
          onSelectTask: (r) => ee(r.id),
          extraCardActions: (r) => /* @__PURE__ */ t(
            Ie,
            {
              task: r,
              projectTitle: $,
              projectNumber: c,
              owner: o,
              size: 12,
              className: "opacity-0 group-hover:opacity-100"
            }
          ),
          renderColumnHeaderActions: (r, p) => /* @__PURE__ */ t(
            $t,
            {
              columnName: r,
              tasks: p,
              projectTitle: $,
              projectNumber: c,
              owner: o,
              size: 13
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ t(
      Pt,
      {
        isOpen: re,
        onClose: () => V(!1),
        statusOptions: ie,
        initialStatus: ne,
        onSubmit: f
      }
    ),
    /* @__PURE__ */ t(
      jt,
      {
        task: W,
        statusOptions: ie,
        onClose: () => ee(null),
        onMoveStatus: pe,
        onRemoveFromProject: g,
        onIssueDeleted: d,
        headerActions: W ? /* @__PURE__ */ t(
          Ie,
          {
            task: W,
            projectTitle: $,
            projectNumber: c,
            owner: o,
            size: 14
          }
        ) : null
      }
    )
  ] });
}
export {
  qt as default
};

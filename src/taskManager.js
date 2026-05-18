// ============================================================
// taskManager.js — Regras de negócio do gerenciador de tarefas
// ============================================================

let _nextId = 1;

/**
 * Reseta o contador de IDs (útil para testes determinísticos).
 */
export function resetId() {
  _nextId = 1;
}

// ------------------------------------------------------------
// Validação
// ------------------------------------------------------------

export function validateTitle(title) {
  if (typeof title !== 'string') {
    return false;
  }
  const trimmed = title.trim();
  return trimmed.length >= 3;
}

export function validatePriority(priority) {
  return ['low', 'medium', 'high'].includes(priority);
}

export function isDuplicate(tasks, title) {
  const normalizedTitle = title.trim().toLowerCase();
  return tasks.some((task) => task.title.toLowerCase() === normalizedTitle);
}

// ------------------------------------------------------------
// Criação
// ------------------------------------------------------------

export function createTask(title, priority = 'medium') {
  return {
    id: _nextId++,
    title: title.trim(),
    completed: false,
    priority,
  };
}

// ------------------------------------------------------------
// Adição com validação
// ------------------------------------------------------------

export function addTask(tasks, title) {
  if (!validateTitle(title)) {
    throw new Error('Título inválido');
  }

  if (isDuplicate(tasks, title)) {
    throw new Error('Tarefa já existe');
  }

  const newTask = createTask(title);
  return [...tasks, newTask];
}

// ------------------------------------------------------------
// Alteração de estado
// ------------------------------------------------------------

export function toggleTask(task) {
  return {
    ...task,
    completed: !task.completed,
  };
}

// ------------------------------------------------------------
// Remoção
// ------------------------------------------------------------

export function removeTask(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

// ------------------------------------------------------------
// Filtros
// ------------------------------------------------------------

export function filterTasks(tasks, status) {
  switch (status) {
    case 'completed':
      return tasks.filter((task) => task.completed === true);
    case 'pending':
      return tasks.filter((task) => task.completed === false);
    case 'all':
    default:
      return [...tasks];
  }
}

export function filterByPriority(tasks, priority) {
  return tasks.filter((task) => task.priority === priority);
}

export function sortTasks(tasks) {
  const pending = tasks.filter((task) => !task.completed);
  const completed = tasks.filter((task) => task.completed);
  return [...pending, ...completed];
}

export function searchTasks(tasks, query) {
  const normalizedQuery = query.toLowerCase();
  return tasks.filter((task) =>
    task.title.toLowerCase().includes(normalizedQuery)
  );
}

// ------------------------------------------------------------
// Contagens
// ------------------------------------------------------------

export function countTasks(tasks) {
  return tasks.length;
}

export function countCompleted(tasks) {
  return tasks.filter((task) => task.completed === true).length;
}

export function countPending(tasks) {
  return tasks.filter((task) => task.completed === false).length;
}

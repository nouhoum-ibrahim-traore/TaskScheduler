export const loadTasks = () => {
  const tasks = localStorage.getItem("tasks");

  if (!tasks) return [];

  return JSON.parse(tasks);
};

export const saveTasks = (tasks) => {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
};
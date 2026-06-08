export default function TaskList({
  tasks,
  deleteTask,
  editTask
}) {

  const sortedTasks = [...tasks].sort(
    (a, b) =>
      a.startTime.localeCompare(
        b.startTime
      )
  );
  const now = new Date();

  const currentTime =
    String(now.getHours()).padStart(2, "0")
    + ":" +
    String(now.getMinutes()).padStart(2, "0");
  return (
    <div>

      <h2>Emploi du temps</h2>

      {sortedTasks.map((task) => {
        const isCurrent =
          currentTime >= task.startTime &&
          currentTime < task.endTime;
        return (
          <div
            key={task.id}
            className={
              isCurrent
                ? "task-card active-task"
                : "task-card"
            }
          >
            <h3>{task.title}</h3>

            <p>
              {task.startTime}
              {" → "}
              {task.endTime}
            </p>

            <button
              onClick={() =>
                editTask(task)
              }
            >
              Modifier
            </button>

            <button
              onClick={() =>
                deleteTask(task.id)
              }
            >
              Supprimer
            </button>

          </div>);

      })}

    </div>
  );
}
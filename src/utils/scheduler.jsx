export function createSchedule(tasks, startHour = 8) {
  let currentTime = startHour * 60; // minutes

  return tasks
    .map(task => {
      const start = currentTime;
      const end = currentTime + task.duration;

      currentTime = end;

      return {
        ...task,
        startTime: formatTime(start),
        endTime: formatTime(end),
        startMinutes: start
      };
    });
}

function formatTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}
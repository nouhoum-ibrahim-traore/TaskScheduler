export default function Schedule({ schedule }) {
  return (
    <div>
      <h3>Emploi du temps</h3>

      {schedule.map(task => (
        <div key={task.id}>
          <strong>{task.name}</strong>
          <p>
            {task.startTime} → {task.endTime}
          </p>
        </div>
      ))}
    </div>
  );
}
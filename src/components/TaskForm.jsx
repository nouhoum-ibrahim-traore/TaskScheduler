import { useState, useEffect } from "react";
import { db } from "../utils/db";

export default function TaskForm({
  addTask,
  updateTask,
  editingTask
}) {

  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [audioId, setAudioId] = useState(null);

  useEffect(() => {

    if (editingTask) {

      setTitle(editingTask.title);
      setStartTime(editingTask.startTime);
      setEndTime(editingTask.endTime);
      setAudioId(editingTask.audioId || null);

    }

  }, [editingTask]);

  const handleAudioUpload = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const id = crypto.randomUUID();

    await db.audios.put({
      id,
      file
    });

    setAudioId(id);
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const task = {
      id:
        editingTask?.id ||
        crypto.randomUUID(),

      title,
      startTime,
      endTime,
      audioId,
      lastTriggered: null
    };

    if (editingTask) {
      updateTask(task);
    } else {
      addTask(task);
    }

    setTitle("");
    setStartTime("");
    setEndTime("");
    setAudioId(null);

  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Nom de la tâche"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        type="time"
        value={startTime}
        onChange={(e) =>
          setStartTime(e.target.value)
        }
      />

      <input
        type="time"
        value={endTime}
        onChange={(e) =>
          setEndTime(e.target.value)
        }
      />

      <input
        type="file"
        accept="audio/*"
        onChange={handleAudioUpload}
      />

      <button type="submit">
        {editingTask
          ? "Mettre à jour"
          : "Ajouter"}
      </button>

    </form>
  );
}
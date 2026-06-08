import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { db } from "./utils/db";

import {
  loadTasks,
  saveTasks
} from "./utils/storage";

export default function App() {

  const [tasks, setTasks] =
    useState([]);

  const [editingTask,
    setEditingTask] =
    useState(null);
  useEffect(() => {

    const unlock = () => {

      // débloque audio
      const audio = new Audio("");
      audio.play().catch(err => {
        console.log("Audio bloqué:", err);
      });

      // débloque speech synthesis
      const utterance =
        new SpeechSynthesisUtterance(" ");

      speechSynthesis.speak(utterance);

      window.removeEventListener(
        "click",
        unlock
      );

    };

    window.addEventListener(
      "click",
      unlock
    );

  }, []);
  useEffect(() => {

    const saved =
      loadTasks();

    setTasks(saved);

  }, []);
  useEffect(() => {

    if (
      "Notification" in window &&
      Notification.permission !== "granted"
    ) {
      Notification.requestPermission();
    }

  }, []);
  useEffect(() => {

    saveTasks(tasks);

  }, [tasks]);

  const addTask = (task) => {

    setTasks((prev) => [
      ...prev,
      task
    ]);

  };

  const updateTask =
    (updatedTask) => {

      setTasks(
        tasks.map((task) =>
          task.id === updatedTask.id
            ? updatedTask
            : task
        )
      );

      setEditingTask(null);
    };

  const deleteTask = (id) => {

    setTasks(
      tasks.filter(
        (task) =>
          task.id !== id
      )
    );

  };

  const editTask = (task) => {
    setEditingTask(task);
  };
  function showNotification(task) {

    if (
      Notification.permission === "granted"
    ) {

      new Notification(
        "Rappel de tâche",
        {
          body:
            task.title +
            " commence maintenant"
        }
      );

    }

  }
  async function triggerReminder(task) {

    showNotification(task);

    const message = `Il est temps de commencer ${task.title}`;

    let startTime = Date.now();

    const speak = () => {

      if (!("speechSynthesis" in window)) return;

      speechSynthesis.cancel();

      const speech =
        new SpeechSynthesisUtterance(message);

      speech.lang = "fr-FR";
      speech.rate = 1;

      setTimeout(() => {
        speechSynthesis.speak(speech);
      }, 100);

    };
    // 🔁 lancer immédiatement
    speak();

    // 🔁 répéter la voix
    const interval = setInterval(() => {

      const elapsed = Date.now() - startTime;

      if (elapsed >= 60000) {
        clearInterval(interval);
        speechSynthesis.cancel(); // stop la voix
        return;
      }

      speak();

    }, 5000); // répète toutes les 5 secondes

  }

  useEffect(() => {

    const interval =
      setInterval(() => {

        const now =
          new Date();

        const currentTime =
          String(
            now.getHours()
          ).padStart(2, "0")
          +
          ":"
          +
          String(
            now.getMinutes()
          ).padStart(2, "0");

        tasks.forEach(
          (task) => {

            if (
              task.startTime ===
              currentTime &&
              task.lastTriggered !==
              currentTime
            ) {

              triggerReminder(
                task
              );

              setTasks(
                (prev) =>
                  prev.map(
                    (t) =>
                      t.id === task.id
                        ? {
                          ...t,
                          lastTriggered:
                            currentTime
                        }
                        : t
                  )
              );
            }
          }
        );

      }, 10000);

    return () =>
      clearInterval(
        interval
      );

  }, [tasks]);



  return (
    <div className="container">

      <h1>
        📅 Assistant Planning
      </h1>

      <TaskForm
        addTask={addTask}
        updateTask={
          updateTask
        }
        editingTask={
          editingTask
        }
      />

      <TaskList
        tasks={tasks}
        deleteTask={
          deleteTask
        }
        editTask={
          editTask
        }
      />
      <button onClick={() => {
        alert("Assistant activé 🔊");
      }}>
        Activer les rappels vocaux
      </button>
    </div>
  );
}
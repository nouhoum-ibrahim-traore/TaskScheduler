import Dexie from "dexie";

export const db = new Dexie("TaskSchedulerDB");

db.version(1).stores({
  audios: "id"
});
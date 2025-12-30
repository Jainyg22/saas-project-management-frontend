import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import TaskCard from "./TaskCard";

export default function KanbanBoard() {
  const { projectId } = useParams();
  const [kanbanTasks, setKanbanTasks] = useState({
    todo: [],
    in_progress: [],
    done: [],
  });

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get(`/tasks/kanban/${projectId}`);
        setKanbanTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTasks();
  }, [projectId]);

  return (
    <div className="grid grid-cols-3 gap-4 mt-6">
      {Object.entries(kanbanTasks).map(([status, tasks]) => (
        <div key={status} className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2 capitalize">
            {status.replace("_", " ")}
          </h2>

          {tasks.length === 0 && (
            <p className="text-sm text-gray-400 italic text-center mt-4">
              No tasks
            </p>
          )}

          {tasks.map(task => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      ))}
    </div>
  );
}
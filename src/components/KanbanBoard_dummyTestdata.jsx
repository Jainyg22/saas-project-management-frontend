/* before db integration testing
  const [tasks, setTasks] = useState([
    {
      _id: "1",
      title: "Design Dashboard UI",
      description: "Create main dashboard layout",
      status: "todo",
    },
    {
      _id: "4",
      title: "Design Dashboard UI",
      description: "Create main dashboard layout",
      status: "in_progress",
    },
    {
      _id: "5",
      title: "Design Dashboard UI",
      description: "Create main dashboard layout",
      status: "done",
    },
    {
      _id: "2",
      title: "Setup Backend",
      description: "Initialize Express server",
      status: "in_progress",
    },
    {
      _id: "3",
      title: "Deploy App",
      description: "Deploy frontend",
      status: "done",
    },
  ]);

  const groupedTasks = {
    todo: tasks.filter(t => t.status === "todo"),
    in_progress: tasks.filter(t => t.status === "in_progress"),
    done: tasks.filter(t => t.status === "done"),
  };
*/

const handleDragStart = (e, taskId) => {
  e.dataTransfer.setData("taskId", taskId);
  };

  const handleDrop = (e, newStatus) => {
    const taskId = e.dataTransfer.getData("taskId");

    setTasks(prev =>
      prev.map(task =>
        task._id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

const allowDrop = e => {
  e.preventDefault();
};

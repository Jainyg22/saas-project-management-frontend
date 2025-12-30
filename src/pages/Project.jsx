import { useParams } from "react-router-dom";
import KanbanBoard from "../components/KanbanBoard";
import Navbar from "../components/Navbar";

export default function Project() {
  const { projectId } = useParams();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar />
      <h1 className="text-xl font-semibold mb-4">
        Project ID: {projectId}
      </h1>

      <KanbanBoard />
    </div>
  );
}

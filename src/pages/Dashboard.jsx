import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/projects");
        setProjects(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="p-6">
      <Navbar />
      <h1 className="text-xl font-semibold mb-4">Dashboard</h1>

      {projects.length === 0 && (
        <p className="text-gray-500">No projects found</p>
      )}

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="p-4 bg-white rounded shadow cursor-pointer hover:bg-gray-50"
            onClick={() => navigate(`/project/${project._id}`)}
          >
            <h2 className="font-medium">{project.name}</h2>
            <p className="text-sm text-gray-500">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

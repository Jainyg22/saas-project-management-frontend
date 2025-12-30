export default function TaskCard({ task }) {
  return (
    <div
      draggable
      className="
        bg-gray-100 
        p-3 
        rounded 
        mb-3 
        border 
        border-gray-200
        cursor-move
        hover:bg-gray-200
        hover:shadow
        transition
      "
    >
      <h3 className="font-semibold text-gray-800">
        {task.title}
      </h3>

      {task.description && (
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="text-xs text-gray-500 mt-2 uppercase tracking-wide">
        {task.status.replace("_", " ")}
      </div>
    </div>
  );
}
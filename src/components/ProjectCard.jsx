export default function ProjectCard({ title, description, status, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white shadow-md rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow duration-300"
    >
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <span
        className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
          status === "completed"
            ? "bg-green-100 text-green-800"
            : status === "in-progress"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {status.replace("-", " ")}
      </span>
    </div>
  );
}

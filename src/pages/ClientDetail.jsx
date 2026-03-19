import { useParams } from "react-router-dom";

export default function ClientDetail() {
  const { id } = useParams();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white">Client Detail</h1>
      <p className="text-gray-400 mt-2">Viewing client ID: {id}</p>
      <p className="text-gray-600 text-sm mt-4">Full client detail view coming in Day 18.</p>
    </div>
  );
}

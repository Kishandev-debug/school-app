import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/getSchools")
      .then((r) => r.json())
      .then(setSchools)
      .catch(() => setSchools([]));
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Schools</h1>
      {schools.length === 0 && <p className="text-gray-600">No schools found.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools.map((s, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <img
              src={`/schoolImages/${s.image}`}
              alt={s.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-bold text-gray-800">{s.name}</h2>
              <p className="text-sm text-gray-600">{s.address}</p>
              <p className="text-sm text-blue-600 font-medium">{s.city}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

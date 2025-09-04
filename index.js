import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <motion.img
        src="/logo.png"
        alt="Logo"
        className="w-20 h-20 mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
      />

      <motion.h1
        className="text-4xl font-bold text-gray-800 mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Welcome to <span className="text-blue-600">SchoolApp</span>
      </motion.h1>

      <motion.p
        className="text-gray-600 mb-8 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        A modern way to add and explore schools. Built with Next.js + MySQL.
      </motion.p>

      <div className="flex space-x-4">
        <Link href="/addSchool" className="px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg hover:scale-105 transition">
          Add School
        </Link>
        <Link href="/showSchools" className="px-6 py-3 rounded-xl text-white bg-gradient-to-r from-pink-500 to-red-500 shadow-lg hover:scale-105 transition">
          Show Schools
        </Link>
      </div>
    </div>
  );
}

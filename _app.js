import "../styles/globals.css";
import Link from "next/link";

export default function MyApp({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
      {/* Navbar */}
      <nav className="bg-white/70 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="w-8 h-8" />
            <span className="text-lg font-bold text-gray-800">SchoolApp</span>
          </Link>
          <div className="space-x-6 font-medium text-gray-700">
            <Link href="/addSchool" className="hover:text-blue-600">Add School</Link>
            <Link href="/showSchools" className="hover:text-blue-600">Show Schools</Link>
          </div>
        </div>
      </nav>

      <main className="p-4 md:p-6">
        <Component {...pageProps} />
      </main>
    </div>
  );
}

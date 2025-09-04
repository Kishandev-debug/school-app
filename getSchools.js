import { connectDB } from "../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json([]); // return empty array instead of error object
  }
  try {
    const db = await connectDB();
    const [rows] = await db.execute(
      "SELECT name, address, city, image FROM schools ORDER BY id DESC"
    );
    return res.status(200).json(rows || []);
  } catch (e) {
    console.error("DB error:", e);
    return res.status(200).json([]); // ✅ return empty array, so frontend doesn't break
  }
}

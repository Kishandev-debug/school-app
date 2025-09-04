import formidable from "formidable";
import path from "path";
import fs from "fs";
import { connectDB } from "../../lib/db";

// Disable Next.js default body parsing (we handle files with formidable)
export const config = { api: { bodyParser: false } };

// Ensure upload folder exists
function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const uploadDir = path.join(process.cwd(), "public", "schoolImages");
  ensureDirSync(uploadDir);

  const form = formidable({
    multiples: false,
    uploadDir,
    keepExtensions: true,
    filename: (name, ext, part) => {
      const timestamp = Date.now();
      const safe = (part.originalFilename || "image").replace(
        /[^a-zA-Z0-9_.-]/g,
        "_"
      );
      return `${timestamp}_${safe}`;
    },
  });

  try {
    // Parse form
    const { fields, files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    // Clean field values (sometimes formidable returns arrays)
    const cleanField = (val) =>
      Array.isArray(val) ? String(val[0] || "").trim() : String(val || "").trim();

    const name = cleanField(fields.name);
    const address = cleanField(fields.address);
    const city = cleanField(fields.city);
    const state = cleanField(fields.state);
    const contact = cleanField(fields.contact);
    const email_id = cleanField(fields.email_id);

    if (!name || !address || !city || !state || !contact || !email_id) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Handle image safely
    let imageFile = files.image;
    if (Array.isArray(imageFile)) imageFile = imageFile[0];

    if (!imageFile || !imageFile.filepath) {
      return res.status(400).json({ error: "Image required" });
    }

    const image = path.basename(imageFile.filepath);

    // ✅ Insert into database
    const db = await connectDB();
    await db.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, image, email_id]
    );

    return res
      .status(200)
      .json({ message: "School added successfully ✅", image });
  } catch (e) {
    console.error("Error in addSchool API:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
}

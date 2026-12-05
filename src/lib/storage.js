import fs from "fs/promises";
import os from "os";
import path from "path";

const SEED_DIR = path.join(process.cwd(), "php-backend", "data");
const TMP_DIR = path.join(os.tmpdir(), "aviorr-data");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const IS_VERCEL = Boolean(process.env.VERCEL);

function getWritePath(filename) {
  return IS_VERCEL ? path.join(TMP_DIR, filename) : path.join(SEED_DIR, filename);
}

/**
 * Reads a JSON data file. On Vercel, checks writable /tmp first and falls back
 * to the bundled seed file in php-backend/data.
 */
export async function readDataJson(filename, fallback = []) {
  const seedPath = path.join(SEED_DIR, filename);

  if (IS_VERCEL) {
    try {
      const raw = await fs.readFile(path.join(TMP_DIR, filename), "utf8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) || (parsed && typeof parsed === "object")
        ? parsed
        : fallback;
    } catch {
      // Seed from bundled read-only data if /tmp has no copy yet
    }
  }

  try {
    const raw = await fs.readFile(seedPath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) || (parsed && typeof parsed === "object")
      ? parsed
      : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Writes a JSON data file to php-backend/data locally, or /tmp/aviorr-data on Vercel.
 */
export async function writeDataJson(filename, data) {
  const target = getWritePath(filename);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, JSON.stringify(data, null, 2), "utf8");
}

const MIME_TO_EXT = {
  "image/webp": ".webp",
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "image/svg+xml": ".svg",
};

const EXT_TO_MIME = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

/**
 * Saves an uploaded image File to public/uploads locally, or encodes as a data URL
 * on Vercel where the deployment filesystem is read-only.
 */
export async function saveUploadedImage(file) {
  if (!file || typeof file === "string" || !file.size) return null;
  const buffer = Buffer.from(await file.arrayBuffer());
  const rawExt = path.extname(file.name || "").toLowerCase();
  const rawType = String(file.type || "").toLowerCase();

  if (IS_VERCEL) {
    const mime =
      (rawType.startsWith("image/") && rawType) ||
      EXT_TO_MIME[rawExt] ||
      "image/png";
    return `data:${mime};base64,${buffer.toString("base64")}`;
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const ext = rawExt || MIME_TO_EXT[rawType] || ".png";
  const filename = `prod_${Date.now()}_${Math.random().toString(36).slice(2, 7)}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
  return `/uploads/${filename}`;
}

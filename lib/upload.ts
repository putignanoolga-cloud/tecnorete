import path from "path";
import fs from "fs/promises";
import sharp from "sharp";
import { v4 as uuidv4 } from "uuid";

const UPLOAD_DIR = process.env.UPLOAD_DIR || "public/uploads";

export async function saveFile(
  buffer: Buffer,
  originalName: string,
  mimeType: string,
  folder = "uploads"
): Promise<{ filename: string; url: string; width?: number; height?: number; size: number }> {
  const ext = path.extname(originalName).toLowerCase();
  const filename = `${uuidv4()}${ext}`;
  const dir = path.join(process.cwd(), UPLOAD_DIR, folder);
  await fs.mkdir(dir, { recursive: true });
  const filepath = path.join(dir, filename);

  let width: number | undefined;
  let height: number | undefined;

  if (mimeType.startsWith("image/") && mimeType !== "image/gif") {
    const optimized = await sharp(buffer)
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .toBuffer({ resolveWithObject: true });
    await fs.writeFile(filepath, optimized.data);
    width = optimized.info.width;
    height = optimized.info.height;
  } else {
    await fs.writeFile(filepath, buffer);
  }

  const stat = await fs.stat(filepath);
  const url = `/uploads/${folder}/${filename}`;

  return { filename, url, width, height, size: stat.size };
}

export async function deleteFile(url: string): Promise<void> {
  const relative = url.replace(/^\//, "");
  const filepath = path.join(process.cwd(), "public", relative);
  await fs.unlink(filepath).catch(() => {});
}

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47]);

export function save(name, data) {
  const ext = path.extname(name).toLowerCase();
  if (ext !== ".png") return "rejected: type";
  if (data.length > 1000) return "rejected: too big";
  const head = data.subarray(0, 4);
  if (!head.equals(PNG)) return "rejected: not a PNG";
  const id = crypto.randomUUID() + ext;
  fs.mkdirSync("uploads", { recursive: true });
  fs.writeFileSync("uploads/" + id, data);
  return "saved under a random name";
}

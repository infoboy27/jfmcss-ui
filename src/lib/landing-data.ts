import { createHash } from "node:crypto";
import { getProjects } from "@/lib/db";
import type { StoredProject } from "@/lib/portfolio";

// Proyectos para la landing, leídos en el servidor. Las imágenes subidas en el
// admin se guardan como data URL; aquí se cambian por una URL propia
// (/api/portfolio/image/<i>?v=<hash>) para que el HTML no cargue cientos de KB
// en base64 y el navegador pueda cachearlas.
export function getLandingProjects(): StoredProject[] {
  return getProjects().map((p, i) => {
    const img = p.img || "";
    if (!img.startsWith("data:image/")) return p;
    const v = createHash("sha1").update(img).digest("hex").slice(0, 10);
    return { ...p, img: `/api/portfolio/image/${i}?v=${v}` };
  });
}

import { LOCAL_MAP_SVG_URL, LOCAL_AIMAGS_URL } from "../config.js";

let svgCache = null;
let aimagCache = null;

// Монгол Улсын хилийн зургийг (src/img/map.svg) текст хэлбэрээр авна.
export async function getMapSvg() {
  if (svgCache) return svgCache;

  const response = await fetch(LOCAL_MAP_SVG_URL);
  if (!response.ok) throw new Error("Газрын зураг ачаалж чадсангүй");

  svgCache = await response.text();
  return svgCache;
}

// Аймгуудын нэр, төвийн уртраг/өргөрөг (src/data/aimags.json).
export async function getAimags() {
  if (aimagCache) return aimagCache;

  const response = await fetch(LOCAL_AIMAGS_URL);
  if (!response.ok) throw new Error("Аймгийн мэдээлэл ачаалж чадсангүй");

  aimagCache = await response.json();
  return aimagCache;
}

/* Уртраг, өргөрөгийг SVG-ийн (1000 x 500) координат руу хөрвүүлнэ.
   map.svg-ийн хилийг яг энэ томьёогоор зурсан тул цэгүүд хилтэйгээ таарна. */
export function project(lon, lat) {
  return { x: (lon - 87) * 30, y: (52.5 - lat) * 45 };
}

/* "Архангай, Цэнхэр" -> "Архангай". Төрсөн газрын эхний хэсгийг аймаг гэж үзнэ. */
export function getAimagName(birthplace) {
  return String(birthplace || "").split(",")[0].trim();
}

/* Гишүүдийг төрсөн аймгаар нь бүлэглэнэ.
   Гаралт: Map("Архангай" -> [member, member, ...]) */
export function groupMembersByAimag(members) {
  const grouped = new Map();

  for (const m of members) {
    const name = getAimagName(m.birthplace);
    if (!name) continue;
    if (!grouped.has(name)) grouped.set(name, []);
    grouped.get(name).push(m);
  }
  return grouped;
}

import { findRelation } from "./family.js";

/* findRelation()-ийн гаргасан нэрийг ("үеэл ах", "үеэл дүү") нэр томьёоны жагсаалтаас хайна.
   Яг таарахгүй бол эхлэлээр нь хайж, хамгийн урт (хамгийн нарийн) нэрийг сонгоно. */
export function findTerm(label, terms) {
  const exact = terms.find((t) => t.term === label);
  if (exact) return exact;

  const candidates = terms.filter((t) => label.startsWith(`${t.term} `));
  return candidates.sort((a, b) => b.term.length - a.term.length)[0] || null;
}

/* Нэг гишүүнээс бусад бүх гишүүнийг харахад хэн нь хэн болохыг тооцоолно.
   Гаралт: [{ member, label, group, meaning, genDiff }] — үеийн зайгаар эрэмбэлсэн. */
export function getRelativesOf(code, members, terms) {
  const me = members.find((m) => m.member_code === code);
  if (!me) return [];

  return members
    .filter((m) => m.member_code !== code)
    .map((m) => {
      const rel = findRelation(code, m.member_code, members);
      const term = findTerm(rel.label, terms);
      return {
        member: m,
        label: rel.label,
        group: term?.group ?? "Бусад",
        meaning: term?.meaning ?? rel.detail,
        genDiff: m.generation - me.generation,
      };
    })
    .sort((a, b) => a.genDiff - b.genDiff || (a.member.birth_year ?? 0) - (b.member.birth_year ?? 0));
}

/* Хүснэгтийн доорх нийлбэр: бүлэг тус бүрд хэдэн хүн байгааг тоолно.
   Гаралт: [{ group: "Үр удам", count: 4 }, ...] */
export function countByGroup(rows) {
  const map = new Map();
  rows.forEach((r) => map.set(r.group, (map.get(r.group) || 0) + 1));
  return [...map.entries()].map(([group, count]) => ({ group, count }));
}

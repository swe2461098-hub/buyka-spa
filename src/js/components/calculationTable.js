import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { lifeSpan, isMale } from "../fn/family.js";
import { renderTable } from "../layouts/tableLayout.js";
import { getRelativesOf, countByGroup } from "../fn/kinshipGetters.js";

// Үеийн зайг "+1 (доош)", "−2 (дээш)" гэх мэтээр бичнэ.
function formatGenDiff(diff) {
  if (diff === 0) return t("calculation.sameGen");
  return diff > 0 ? `+${diff} ${t("calculation.down")}` : `${diff} ${t("calculation.up")}`;
}

/* Сонгосон гишүүний ("Би") бусад бүх гишүүнтэй ямар холбоотойг хүснэгтээр гаргана.
   Доод мөрөнд (tfoot) бүлэг бүрийн тоог нэгтгэнэ. */
export function renderCalculationTable(code, members, terms) {
  const me = members.find((m) => m.member_code === code);
  const rows = getRelativesOf(code, members, terms);
  const summary = countByGroup(rows);

  const tableRows = rows.map((r) => ({
    name: `<span class="app-dot ${isMale(r.member) ? "is-male" : "is-female"}"></span>${escapeHtml(r.member.full_name)}`,
    years: lifeSpan(r.member),
    gen: formatGenDiff(r.genDiff),
    label: `<span class="tag is-warning is-light">${escapeHtml(r.label)}</span>`,
    group: r.group,
    meaning: r.meaning,
  }));

  const footer = `
    <tr>
      <th colspan="2">${t("calculation.total")}: ${rows.length}</th>
      <th colspan="4">
        ${summary.map((s) => `<span class="tag is-link is-light mr-1">${escapeHtml(s.group)}: ${s.count}</span>`).join("")}
      </th>
    </tr>`;

  return renderTable({
    title: `${me ? me.full_name : ""} — ${t("calculation.tableTitle")}`,
    className: "app-calc-table",
    columns: [
      { key: "name", label: t("calculation.colName"), html: true },
      { key: "years", label: t("calculation.colYears") },
      { key: "gen", label: t("calculation.colGen") },
      { key: "label", label: t("calculation.colLabel"), html: true },
      { key: "group", label: t("calculation.colGroup") },
      { key: "meaning", label: t("calculation.colMeaning") },
    ],
    rows: tableRows,
    footer,
  });
}

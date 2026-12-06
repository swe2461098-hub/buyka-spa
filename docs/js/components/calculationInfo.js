import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

/* Ургийн мод хуудасны дээд талд гарах тайлбар.
   Хамаатныг хэрхэн тооцоолдог, нэр томьёог бүлгээр нь (эцгийн тал, эхийн тал ...) харуулна. */
export function renderCalculationInfo(terms = []) {
  const groups = new Map();
  terms.forEach((term) => {
    if (!groups.has(term.group)) groups.set(term.group, []);
    groups.get(term.group).push(term);
  });

  return `
    <details class="app-calc-info">
      <summary>
        <span class="icon has-text-link"><i class="fas fa-circle-info"></i></span>
        <span>${t("calculation.infoTitle")}</span>
      </summary>
      <div class="content">
        <p>${t("calculation.infoText1")}</p>
        <p>${t("calculation.infoText2")}</p>
        <div class="columns is-multiline">
          ${[...groups.entries()]
            .map(
              ([group, items]) => `
              <div class="column is-6-tablet is-4-desktop">
                <p class="app-calc-info-group">${escapeHtml(group)}</p>
                <ul>
                  ${items.map((i) => `<li><strong>${escapeHtml(i.term)}</strong> — ${escapeHtml(i.meaning)}</li>`).join("")}
                </ul>
              </div>`,
            )
            .join("")}
        </div>
      </div>
    </details>`;
}

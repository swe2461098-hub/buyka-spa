import { t } from "../i18n/i18n.js";
import { escapeHtml, safeValue } from "../fn/format.js";
import { lifeSpan, getAge, paternalLine } from "../fn/family.js";
import { openModal, getModalBody } from "../layouts/modalLayout.js";

/* Гишүүний "Ургийн бичгийн хуудас" — хэвлэх эсвэл PDF болгож хадгалах загвар.
   Хэвлэх үед зөвхөн энэ хуудас гарна (_recordModal.scss доторх @media print). */
function renderRecord(m, byCode) {
  const name = (code) => (byCode.get(code) ? escapeHtml(byCode.get(code).full_name) : "-");
  const children = (m.children || []).map(name).join(", ") || "-";
  const line = paternalLine(m.member_code, byCode).reverse();
  const today = new Date().toLocaleDateString("mn-MN");

  return `
    <article class="app-record" id="printRecord">
      <header class="app-record-head">
        <p class="app-record-kicker">${t("record.kicker")}</p>
        <h2 class="app-record-title">${escapeHtml(m.full_name)}</h2>
        <p>${escapeHtml(m.member_code)} · ${m.generation}-р үе · ${safeValue(m.clan)} овог</p>
      </header>

      <table class="table is-fullwidth is-narrow app-record-table">
        <tbody>
          <tr><th>${t("record.years")}</th><td>${lifeSpan(m)} (${getAge(m) ?? "-"} нас)</td></tr>
          <tr><th>${t("record.birthplace")}</th><td>${safeValue(m.birthplace)}</td></tr>
          <tr><th>${t("record.occupation")}</th><td>${safeValue(m.occupation)}</td></tr>
          <tr><th>${t("record.father")}</th><td>${name(m.father_code)}</td></tr>
          <tr><th>${t("record.mother")}</th><td>${name(m.mother_code)}</td></tr>
          <tr><th>${t("record.spouse")}</th><td>${name(m.spouse_code)}</td></tr>
          <tr><th>${t("record.children")}</th><td>${children}</td></tr>
        </tbody>
      </table>

      <p class="app-record-label">${t("record.line")}</p>
      <p class="app-record-line">${line.map((p) => escapeHtml(p.given_name)).join(" → ")}</p>

      ${m.note ? `<p class="app-record-label">${t("record.note")}</p><p>${escapeHtml(m.note)}</p>` : ""}

      <footer class="app-record-foot">
        <span>${t("record.printed")}: ${today}</span>
        <span>${t("nav.brandSpan")} ${t("nav.brand")}</span>
      </footer>
    </article>

    <div class="buttons is-right mt-4 app-no-print">
      <button class="button is-light" type="button" id="recordBack">
        <span class="icon"><i class="fas fa-arrow-left"></i></span><span>${t("record.back")}</span>
      </button>
      <button class="button is-primary" type="button" id="recordPrint">
        <span class="icon"><i class="fas fa-print"></i></span><span>${t("record.print")}</span>
      </button>
    </div>`;
}

// onBack — "Буцах" дарахад өмнөх (дэлгэрэнгүй) цонх руу буцаах функц
export function openRecordModal(m, byCode, onBack) {
  openModal(renderRecord(m, byCode));

  const body = getModalBody();
  body.querySelector("#recordPrint")?.addEventListener("click", () => window.print());
  body.querySelector("#recordBack")?.addEventListener("click", () => onBack?.());
}

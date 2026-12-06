import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { lifeSpan } from "../fn/family.js";
import { openModal, getModalBody, closeModal } from "../layouts/modalLayout.js";

// Хайлтын хуудас руу дамжуулах гишүүдийн кодыг түр хадгалах түлхүүр
export const PENDING_KEY = "pendingSelectedMembers";

function renderMemberRow(m) {
  return `
    <tr>
      <td>${escapeHtml(m.full_name)}</td>
      <td>${m.generation}</td>
      <td>${lifeSpan(m)}</td>
      <td>${escapeHtml(m.birthplace)}</td>
    </tr>`;
}

/* Газрын зураг дээрх аймаг дээр дарахад нээгдэх цонх.
   Тухайн аймагт төрсөн гишүүдийг жагсааж, "Хайлтад харах" товчоор хайлтын хуудас руу шилжүүлнэ. */
export function openAimagInfoModal(aimag, members) {
  if (!aimag) return;

  const body = members.length
    ? `
      <table class="table is-fullwidth is-narrow is-striped">
        <thead>
          <tr>
            <th>${t("modal.name")}</th><th>${t("modal.generation")}</th>
            <th>${t("modal.years")}</th><th>${t("modal.birthplace")}</th>
          </tr>
        </thead>
        <tbody>${members.map(renderMemberRow).join("")}</tbody>
      </table>
      <div class="buttons is-right">
        <button class="button is-light" type="button" data-close>${t("modal.close")}</button>
        <button class="button is-primary" type="button" id="aimagToSearch">
          <span class="icon"><i class="fas fa-search"></i></span><span>${t("modal.toSearch")}</span>
        </button>
      </div>`
    : `<div class="notification is-light">${t("modal.empty")}</div>`;

  openModal(`
    <p class="title is-4"><span class="icon has-text-primary"><i class="fas fa-location-dot"></i></span> ${escapeHtml(aimag.name)}</p>
    <p class="subtitle is-6">${t("modal.center")}: ${escapeHtml(aimag.center)} · ${t("modal.count")}: ${members.length}</p>
    ${body}
  `);

  getModalBody()
    .querySelector("#aimagToSearch")
    ?.addEventListener("click", () => {
      // Сонгосон гишүүдийг хадгалаад хайлт руу шилжинэ. searchPage.js уншиж checkbox-уудыг чагтална.
      sessionStorage.setItem(PENDING_KEY, JSON.stringify(members.map((m) => m.member_code)));
      closeModal();
      window.location.hash = "#/search";
    });
}

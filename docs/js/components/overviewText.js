import { escapeHtml } from "../fn/format.js";
import { getOverviewTexts } from "../services/txtService.js";

/* Нүүр хуудасны баруун талын тайлбар текст.
   Bulma tabs ашиглаж, нэг удаад нэг сэдэв харуулна. */
function renderTabs(items, activeId) {
  return `
    <div class="tabs is-small is-boxed app-overview-tabs">
      <ul>
        ${items
          .map(
            (item) => `
            <li class="${item.id === activeId ? "is-active" : ""}">
              <a href="#" data-txt="${escapeHtml(item.id)}">
                <span class="icon is-small"><i class="fas ${escapeHtml(item.icon)}"></i></span>
                <span>${escapeHtml(item.title)}</span>
              </a>
            </li>`,
          )
          .join("")}
      </ul>
    </div>`;
}

function renderBody(item) {
  return `
    <h3 class="title is-5">${escapeHtml(item.title)}</h3>
    ${item.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}`;
}

export async function mountOverviewText(rootId = "overviewText") {
  const root = document.getElementById(rootId);
  if (!root) return;

  const items = await getOverviewTexts();

  const show = (id) => {
    const item = items.find((i) => i.id === id) || items[0];
    root.innerHTML = `${renderTabs(items, item.id)}<div class="app-overview-text">${renderBody(item)}</div>`;

    root.querySelectorAll("[data-txt]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        show(a.dataset.txt);
      }),
    );
  };

  show(items[0]?.id);
}

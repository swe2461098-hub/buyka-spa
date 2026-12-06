import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { getMapSvg, getAimags, project, groupMembersByAimag } from "../services/mapService.js";
import { openAimagInfoModal } from "./infoModal.js";

// Газрын зургийн хүрээ. Доторх SVG-г mountMap() ачаалж оруулна.
export function renderMap() {
  return `
    <div class="app-map-box">
      <h2 class="subtitle app-subtitle">${t("overview.mapTitle")}</h2>
      <p class="app-map-hint">${t("overview.mapHint")}</p>
      <div id="mongoliaMap" class="app-map"></div>
      <div class="app-map-legend">
        <span><i class="app-map-dot has-members"></i> ${t("overview.mapHas")}</span>
        <span><i class="app-map-dot"></i> ${t("overview.mapEmpty")}</span>
      </div>
    </div>`;
}

/* Аймаг бүрт нэг цэг зурна. Гишүүн төрсөн аймгийн цэг том, тоотой байна.
   Цэгийн хэмжээ = гишүүдийн тоогоор өснө. */
function renderPoint(aimag, count) {
  const { x, y } = project(aimag.lon, aimag.lat);
  const r = count ? 9 + count * 2 : 5;

  return `
    <g class="app-map-point ${count ? "has-members" : ""}" data-aimag="${escapeHtml(aimag.name)}"
       tabindex="0" role="button" aria-label="${escapeHtml(aimag.name)}: ${count}">
      <circle cx="${x}" cy="${y}" r="${r}"></circle>
      ${count ? `<text class="app-map-count" x="${x}" y="${y + 4}">${count}</text>` : ""}
      <text class="app-map-label" x="${x}" y="${y - r - 6}">${escapeHtml(aimag.name)}</text>
    </g>`;
}

export async function mountMap(members) {
  const root = document.getElementById("mongoliaMap");
  if (!root) return;

  const [svg, aimags] = await Promise.all([getMapSvg(), getAimags()]);
  const grouped = groupMembersByAimag(members);

  root.innerHTML = svg;

  // Гишүүнгүй аймгийг эхэлж, гишүүнтэйг дараа нь зурж дээр нь гаргана.
  const sorted = [...aimags].sort((a, b) => (grouped.get(a.name)?.length || 0) - (grouped.get(b.name)?.length || 0));
  root.querySelector("#aimag-points").innerHTML = sorted
    .map((a) => renderPoint(a, grouped.get(a.name)?.length || 0))
    .join("");

  const open = (el) => {
    const aimag = aimags.find((a) => a.name === el.dataset.aimag);
    openAimagInfoModal(aimag, grouped.get(aimag.name) || []);
  };

  root.querySelectorAll(".app-map-point").forEach((el) => {
    el.addEventListener("click", () => open(el));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(el);
      }
    });
  });
}

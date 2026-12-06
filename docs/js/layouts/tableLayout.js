import { escapeHtml, safeValue } from "../fn/format.js";
import { renderNotification } from "./notificationLayout.js";

/* Дахин ашиглах хүснэгт.
   columns: [{ key, label, html? }] — html: true бол утгыг escape хийлгүй (аль хэдийн аюулгүй болгосон HTML) гаргана.
   footer: <tfoot> дотор орох мөр(үүд)-ийн HTML. */
export function renderTable({ title = "", columns = [], rows = [], emptyMessage = "Мэдээлэл алга.", footer = "", className = "" }) {
  const cell = (row, col) => (col.html ? (row[col.key] ?? "-") : safeValue(row[col.key]));

  return `
    <div class="table-container app-tbl ${className}">
      ${title ? `<h2 class="subtitle app-subtitle">${escapeHtml(title)}</h2>` : ""}
      ${
        rows.length
          ? `
            <table class="table is-striped is-bordered is-hoverable is-fullwidth">
              <thead>
                <tr>${columns.map((col) => `<th>${safeValue(col.label)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${rows.map((row) => `<tr>${columns.map((col) => `<td>${cell(row, col)}</td>`).join("")}</tr>`).join("")}
              </tbody>
              ${footer ? `<tfoot>${footer}</tfoot>` : ""}
            </table>`
          : renderNotification(escapeHtml(emptyMessage))
      }
    </div>
    <br>
  `;
}

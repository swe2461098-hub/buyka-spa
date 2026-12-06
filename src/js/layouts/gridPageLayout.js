import { renderPageLayout } from "./pageLayout.js";

/* pageLayout.js-ийг ашигладаг, дотор нь шүүлтүүр + олон баганатай grid үүсгэдэг reusable layout.
   gridId — картууд дахин зурагдах хэсгийн id, toolbar — шүүлтүүр, товч зэрэг. */
export function renderGridPageLayout({ id = "", title = "", intro = "", toolbar = "", gridId = "grid" }) {
  return renderPageLayout({
    id,
    title,
    content: `
      ${intro ? `<div class="app-grid-intro">${intro}</div>` : ""}
      ${toolbar}
      <div id="${gridId}" class="app-grid"></div>
    `,
  });
}

// Картуудыг Bulma columns grid болгон ороох туслах функц
export function renderGrid(items, renderItem) {
  return `<div class="columns is-multiline">${items.map(renderItem).join("")}</div>`;
}

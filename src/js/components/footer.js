import { t } from "../i18n/i18n.js";

// Бүх хуудасны доор байнга харагдах хөл хэсэг
const links = [
  { href: "#/overview", key: "nav.overview", icon: "fa-house" },
  { href: "#/search", key: "nav.search", icon: "fa-search" },
  { href: "#/calculation", key: "nav.calculation", icon: "fa-sitemap" },
  { href: "#/books", key: "nav.books", icon: "fa-users" },
  { href: "#/contact", key: "nav.contact", icon: "fa-address-card" },
];

export function renderFooter() {
  const year = new Date().getFullYear();

  return `
    <footer class="footer app-footer">
      <div class="container">
        <div class="columns">
          <div class="column is-5">
            <p class="app-footer-brand">
              <img src="./src/img/icon/icon.jpeg" alt="" width="36" height="36">
              <span>${t("nav.brandSpan")} ${t("nav.brand")}</span>
            </p>
            <p class="app-footer-text">${t("footer.about")}</p>
          </div>

          <div class="column">
            <p class="app-footer-title">${t("footer.pages")}</p>
            <ul class="app-footer-links">
              ${links
                .map(
                  (l) => `
                <li><a href="${l.href}"><span class="icon is-small"><i class="fas ${l.icon}"></i></span> ${t(l.key)}</a></li>`,
                )
                .join("")}
            </ul>
          </div>

          <div class="column">
            <p class="app-footer-title">${t("footer.contact")}</p>
            <ul class="app-footer-links">
              <li><span class="icon is-small"><i class="fas fa-location-dot"></i></span> ${t("footer.address")}</li>
              <li><span class="icon is-small"><i class="fas fa-envelope"></i></span> info@urgiinbichig.mn</li>
              <li><span class="icon is-small"><i class="fab fa-github"></i></span>
                <a href="https://github.com/swe2461098-hub/buyka-spa" target="_blank" rel="noopener">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div class="app-footer-bottom">
          <span>© ${year} ${t("nav.brandSpan")} ${t("nav.brand")}. ${t("footer.rights")}</span>
          <a href="#" id="toTop">${t("footer.toTop")} <i class="fas fa-arrow-up"></i></a>
        </div>
      </div>
    </footer>`;
}

export function mountFooter(root) {
  if (!root) return;

  root.innerHTML = renderFooter();

  root.querySelector("#toTop")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

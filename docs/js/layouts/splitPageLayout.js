// Хоёр баганатай (зүүн / баруун) дахин ашиглах загвар. Утсан дээр дээрээс доош цувина.
export function renderSplitPageLayout({ left = "", right = "", leftSize = "is-7", gap = "is-6", className = "" }) {
  return `
    <div class="columns is-variable ${gap} app-split ${className}">
      <div class="column ${leftSize}-desktop is-12-tablet">${left}</div>
      <div class="column">${right}</div>
    </div>
  `;
}

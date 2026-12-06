import { LOCAL_TXT_URL } from "../config.js";
import { getCurrentLanguage } from "../i18n/i18n.js";

let txtCache = null;

// Нүүр хуудасны тайлбар текстүүдийг (src/data/txt.json) сонгосон хэлээр нь буцаана.
export async function getOverviewTexts() {
  if (!txtCache) {
    const response = await fetch(LOCAL_TXT_URL);
    if (!response.ok) throw new Error("Тайлбар текст ачаалж чадсангүй");
    txtCache = await response.json();
  }
  return txtCache[getCurrentLanguage()] || txtCache.mn;
}

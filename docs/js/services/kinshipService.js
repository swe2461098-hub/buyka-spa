import { LOCAL_KINSHIP_URL } from "../config.js";

let termCache = null;

// Монгол хамаатны нэр томьёо, тайлбар (src/data/kinshipTerms.json)
export async function getKinshipTerms() {
  if (termCache) return termCache;

  const response = await fetch(LOCAL_KINSHIP_URL);
  if (!response.ok) throw new Error("Хамаатны нэр томьёо ачаалж чадсангүй");

  termCache = await response.json();
  return termCache;
}

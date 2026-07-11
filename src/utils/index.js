/**
 * Calculates SEO score for a given product.
 * @param {Object} product - The product document from MongoDB.
 * @returns {Object} An object with total score and score breakdown.
 */
export function calculateSeoScore(product) {
  let score = 0;
  const breakdown = {
    titleScore: 0,
    metaDescScore: 0,
    altTextScore: 0,
    urlHandleScore: 0,
    descriptionScore: 0,
  };

  // 1. Title Score (20 pts)
  if (product.productTitle) {
    const len = product.productTitle.length;
    if (len >= 10 && len <= 70) breakdown.titleScore = 20;
    else if (len > 0) breakdown.titleScore = 10;
  }

  // 2. Meta Description Score (20 pts)
  if (product.productMetaDesc) {
    const len = product.productMetaDesc.length;
    if (len >= 50 && len <= 160) breakdown.metaDescScore = 20;
    else if (len > 0) breakdown.metaDescScore = 10;
  }

  // 3. Alt Text Score (20 pts)
  if (Array.isArray(product.images) && product.images.length > 0) {
    const total = product.images.length;
    const withAlt = product.images.filter(img => img.altText && img.altText.trim() !== "").length;
    breakdown.altTextScore = Math.round((withAlt / total) * 20);
  }

  // 4. URL Handle Score (15 pts)
  if (product.productUrlHandle && product.productUrlHandle.trim() !== "") {
    breakdown.urlHandleScore = 15;
  }

  // 5. Description Score (25 pts)
  if (product.productDescription) {
    const len = product.productDescription.length;
    if (len >= 100) breakdown.descriptionScore = 25;
    else if (len > 20) breakdown.descriptionScore = 15;
    else if (len > 0) breakdown.descriptionScore = 10;
  }

  // Total Score
  score = breakdown.titleScore + breakdown.metaDescScore + breakdown.altTextScore + breakdown.urlHandleScore + breakdown.descriptionScore;

  return score
}

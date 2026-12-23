const LIKES_STORAGE_KEY = "likedProducts";
export const LIKES_UPDATED_EVENT = "likesUpdated";


export function getLikedProducts() {
  try {
    const raw = localStorage.getItem(LIKES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse liked products from localStorage:", error);
    return [];
  }
}

/**
 * Persist liked products to localStorage and notify listeners in the current tab.
 */
export function saveLikedProducts(items) {
  localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(LIKES_UPDATED_EVENT));
}


export function isProductLiked(likedProducts, productId) {
  return likedProducts.some((item) => item._id === productId);
}


export function toggleLikedProduct(product) {
  const current = getLikedProducts();
  const exists = isProductLiked(current, product._id);
  const updated = exists
    ? current.filter((item) => item._id !== product._id)
    : [...current, product];

  saveLikedProducts(updated);
  return updated;
}


export function removeLikedProduct(productId) {
  const updated = getLikedProducts().filter((item) => item._id !== productId);
  saveLikedProducts(updated);
  return updated;
}
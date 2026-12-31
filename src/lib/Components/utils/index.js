/**
 * Extracts all properties called 'Anchor' along with their corresponding 'Title' from the given JSON object.
 *
 * @param {Object} json - The JSON object to search through.
 * @returns {Array<{ Title: string, Anchor: string }>} An array of objects containing Title and Anchor pairs.
 */
export function extractAnchors(json) {
  /**
   * Recursively searches for 'Anchor' and 'Title' properties in the JSON object.
   *
   * @param {Object|Array<any>} obj - The current object or array being searched.
   * @param {Array<{ Title: string, Anchor: string }>} result - The array accumulating the Title and Anchor pairs.
   */
  function findAnchors(obj, result = []) {
    if (Array.isArray(obj)) {
      obj.forEach((item) => findAnchors(item, result));
    } else if (typeof obj === "object" && obj !== null) {
      if ("Title" in obj && typeof obj.Title === "string" && "Anchor" in obj && typeof obj.Anchor === "string") {
        const exists = result.some((item) => item.Title === obj.Title);
        if (!exists) {
          result.push({ Title: obj.Title, Anchor: obj.Anchor });
        }
      }
      Object.values(obj).forEach((value) => findAnchors(value, result));
    }
  }

  /** @type {Array<{Title: string, Anchor: string}>} */
  const anchors = [];
  findAnchors(json, anchors);
  return anchors;
}

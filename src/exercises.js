// ====== Higher-order functions ======
export function hasOutOfStock(items) {
    return items.some((p)=> !p.inStock);
  // return Boolean – true om någon produkt är slut i lager
  // använd some()
}

export function allAffordable(items, max) {
    return items.every((p) => p.price <= max);
  // return Boolean – true om alla produkter har pris <= max
  // använd every()
}

export function findByTag(items, tag) {
    return items.find((p) => p.tags && p.tags.includes(tag));
  // return Object | undefined – den första produkt som innehåller taggen, annars undefined
  // använd find()
}

export function totalPrice(items) {
    return items.reduce((sum, p) => sum + (p.price || 0), 0);
  // return Number – summan av alla product.price
  // använd reduce()
}

export function sortByName(items, direction = "asc") {
 return [...items].sort((a, b) => {
    if (a.name < b.name) return direction === "asc" ? -1 : 1;
    if (a.name > b.name) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

// ====== Regex ======
export function extractHashtags(text) {
  // fånga hashtags (unicode-stöd)
  const matches = text.match(/#[\p{L}0-9_]+/gu);
  return matches || [];
}

export function isValidSwedishZip(code) {
  // "12345" eller "123 45"
  return /^\d{3}\s?\d{2}$/.test(code);
}

export function maskEmails(text) {
  // maskera användardelen: "u***@domain.com"
  return text.replace(
    /([A-Za-z0-9._%+-])[A-Za-z0-9._%+-]*(@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g,
    (match, firstChar, domain) => firstChar + "***" + domain
  );
}

// ====== Rekursion ======
export function deepCountTags(items) {
  // räknar alla taggar, rekursivt om children finns
  if (!Array.isArray(items)) return 0;
  return items.reduce((count, item) => {
    const own = Array.isArray(item.tags) ? item.tags.length : 0;
    const childrenCount = item.children ? deepCountTags(item.children) : 0;
    return count + own + childrenCount;
  }, 0);
}

export function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

export function findByIdRecursive(items, id) {
  if (!Array.isArray(items)) return undefined;
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findByIdRecursive(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  // pure: returnerar ny array, opåverkade originalobjekt för övriga
  return items.map((p) => (p.id === id ? { ...p, inStock: value } : p));
}

export function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...next) => curried(...args, ...next);
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
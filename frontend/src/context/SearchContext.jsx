import { createContext, useContext, useState, useMemo, useCallback } from "react";

// ─── Shape ────────────────────────────────────────────────────────────────────
// {
//   query:          string           current search string
//   setQuery()      (string) → void  update query
//   clearQuery()    () → void        reset to ""
//   filterProducts() (Product[]) → Product[]
//                   filters an array by query across title/brand/category/tags
// }

const SearchContext = createContext(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function SearchProvider({ children }) {
  const [query, setQueryState] = useState("");

  const setQuery = useCallback((val) => {
    setQueryState(typeof val === "string" ? val : "");
  }, []);

  const clearQuery = useCallback(() => setQueryState(""), []);

  // Memoised filter function — stable reference, recreated only when query changes
  const filterProducts = useCallback(
    (products = []) => {
      const q = query.trim().toLowerCase();
      if (!q) return products;
      return products.filter(({ title = "", brand = "", category = "", tags = [] }) =>
        title.toLowerCase().includes(q)    ||
        brand.toLowerCase().includes(q)    ||
        category.toLowerCase().includes(q) ||
        tags.some((t) => t.toLowerCase().includes(q))
      );
    },
    [query]
  );

  const value = useMemo(
    () => ({ query, setQuery, clearQuery, filterProducts }),
    [query, setQuery, clearQuery, filterProducts]
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used inside <SearchProvider>");
  return ctx;
}

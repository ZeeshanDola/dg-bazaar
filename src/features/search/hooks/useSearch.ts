import { useMemo } from 'react';
import { useShops } from '../../shops/hooks/useShops';
import type { MatchedShopResult, ShopCategory } from '../../shops/types';

export function useSearch(query: string, category: 'All' | ShopCategory = 'All') {
  const { allShops } = useShops('All');

  const results = useMemo<MatchedShopResult[]>(() => {
    const normalized = query.trim().toLowerCase();

    const categoryScoped =
      category === 'All'
        ? allShops
        : allShops.filter((shop) => shop.category === category);

    if (!normalized) {
      return categoryScoped.map((shop) => ({
        shop,
        matchedProducts: [],
        matchedByShopFields: true,
      }));
    }

    const matches: MatchedShopResult[] = [];

    for (const shop of categoryScoped) {
      const shopFieldsText = [
        shop.name,
        shop.category,
        shop.neighborhood,
        shop.tagline,
        shop.description,
        shop.address,
      ]
        .join(' ')
        .toLowerCase();

      const matchedByShopFields = shopFieldsText.includes(normalized);

      const matchedProducts = shop.products.filter((product) => {
        const productText = `${product.name} ${product.description} ${
          product.materialOrSpec ?? ''
        }`.toLowerCase();
        return productText.includes(normalized);
      });

      if (matchedByShopFields || matchedProducts.length > 0) {
        matches.push({
          shop,
          matchedProducts,
          matchedByShopFields,
        });
      }
    }

    return matches;
  }, [allShops, query, category]);

  return {
    results,
    totalCount: results.length,
  };
}

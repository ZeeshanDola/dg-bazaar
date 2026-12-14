import { useMemo } from 'react';
import { useDirectory } from '../../../context/DirectoryContext';
import { SHOPS_DATA } from '../data/shopsData';
import type { Shop, ShopCategory } from '../types';

function mergeShopReviews(shop: Shop, extraReviews: Shop['reviews']): Shop {
  if (!extraReviews.length) {
    return shop;
  }

  const allReviews = [...extraReviews, ...shop.reviews];
  const baseTotalScore = shop.rating * shop.reviewCount;
  const extraScore = extraReviews.reduce((sum, r) => sum + r.rating, 0);
  const newCount = shop.reviewCount + extraReviews.length;
  const newRating = Number(((baseTotalScore + extraScore) / newCount).toFixed(1));

  return {
    ...shop,
    rating: newRating,
    reviewCount: newCount,
    reviews: allReviews,
  };
}

export function useShops(category: 'All' | ShopCategory = 'All') {
  const { customReviews } = useDirectory();

  const allShops = useMemo<Shop[]>(() => {
    return SHOPS_DATA.map((shop) =>
      mergeShopReviews(shop, customReviews[shop.id] ?? [])
    );
  }, [customReviews]);

  const filteredShops = useMemo<Shop[]>(() => {
    if (category === 'All') {
      return allShops;
    }
    return allShops.filter((shop) => shop.category === category);
  }, [allShops, category]);

  const categoryCounts = useMemo<Record<'All' | ShopCategory, number>>(() => {
    const counts: Record<'All' | ShopCategory, number> = {
      All: allShops.length,
      Clothing: 0,
      Food: 0,
      Electronics: 0,
      Household: 0,
    };

    for (const shop of allShops) {
      counts[shop.category] += 1;
    }

    return counts;
  }, [allShops]);

  return {
    allShops,
    filteredShops,
    categoryCounts,
  };
}

export function useShopById(shopId: string | null): Shop | null {
  const { customReviews } = useDirectory();

  return useMemo(() => {
    if (!shopId) return null;
    const found = SHOPS_DATA.find((shop) => shop.id === shopId);
    if (!found) return null;
    return mergeShopReviews(found, customReviews[found.id] ?? []);
  }, [shopId, customReviews]);
}

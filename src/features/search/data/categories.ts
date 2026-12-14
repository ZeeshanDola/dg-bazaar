import type { ShopCategory } from '../../shops/types';

export interface CategoryOption {
  id: 'All' | ShopCategory;
  label: string;
  description: string;
}

export const SHOP_CATEGORIES: CategoryOption[] = [
  {
    id: 'All',
    label: 'All Shops',
    description: 'Every verified local store in Dera Ghazi Khan',
  },
  {
    id: 'Clothing',
    label: 'Clothing',
    description: 'Tailored cotton, khaddar, embroidery, and footwear',
  },
  {
    id: 'Food',
    label: 'Food',
    description: 'Sohan halwa, traditional bakers, chai, and family dining',
  },
  {
    id: 'Electronics',
    label: 'Electronics',
    description: 'Smartphones, home appliances, solar inverters, and repairs',
  },
  {
    id: 'Household',
    label: 'Household',
    description: 'Multani ceramics, kitchenware, brass, and home textiles',
  },
];

export const POPULAR_SEARCH_TERMS = [
  'Sohan Halwa',
  'Khaddar',
  'Multani Pottery',
  'Solar Inverter',
  'Karahi',
  'Saddar Bazaar',
];

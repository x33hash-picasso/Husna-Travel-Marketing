'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/supabase/client';
import ProductCard from '@/components/products/product-card';
import { Category, Product } from '@/types';

export default function ProductsListClient({
  initialProducts,
  initialCategories,
  type,
  locale
}: {
  initialProducts: Product[];
  initialCategories: Category[];
  type: 'product' | 'herbal';
  locale: string;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [selectedCat, setSelectedCat] = useState<string>('all');

  useEffect(() => {
    const fetchData = async () => {
      const allProds = await db.products.list();
      const allCats = await db.categories.list();
      setCategories(allCats.filter((c: Category) => c.type === type));
      setProducts(allProds);
    };
    fetchData();

    window.addEventListener('husna_db_updated', fetchData);
    window.addEventListener('storage', fetchData);
    return () => {
      window.removeEventListener('husna_db_updated', fetchData);
      window.removeEventListener('storage', fetchData);
    };
  }, [type]);

  const targetCatIds = categories.map((cat) => cat.id);

  const filteredProducts = products.filter((prod) => {
    if (!prod.published) return false;
    if (selectedCat !== 'all') {
      return prod.category_id === selectedCat;
    }
    return prod.category_id && targetCatIds.includes(prod.category_id);
  });

  return (
    <>
      {/* Category Filter Chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setSelectedCat('all')}
          className={`px-4 py-2 font-sans font-bold text-xs uppercase tracking-widest rounded-full border transition-colors cursor-pointer ${
            selectedCat === 'all'
              ? 'bg-emerald-medium text-white border-emerald-medium shadow-sm'
              : 'bg-primary-bg text-text-secondary hover:text-emerald-dark border-gray-200 hover:bg-gold-lighter/25'
          }`}
        >
          {locale === 'ur' ? 'تمام مصنوعات' : 'All Products'}
        </button>
        {categories.map((cat: Category) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id)}
            className={`px-4 py-2 font-sans font-bold text-xs uppercase tracking-widest rounded-full border transition-colors cursor-pointer ${
              selectedCat === cat.id
                ? 'bg-emerald-medium text-white border-emerald-medium shadow-sm'
                : 'bg-primary-bg text-text-secondary hover:text-emerald-dark border-gray-200 hover:bg-gold-lighter/25'
            }`}
          >
            {locale === 'ur' ? cat.name_ur : cat.name_en}
          </button>
        ))}
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-primary-bg rounded-2xl border border-gray-100 max-w-md mx-auto">
          <p className="text-text-secondary font-light text-sm">
            {locale === 'ur' ? 'کوئی پراڈکٹس دستیاب نہیں ہیں۔' : 'No products available at this time.'}
          </p>
        </div>
      )}
    </>
  );
}

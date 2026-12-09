'use client';

import { useState } from 'react';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import MenuHeroSection from '@/components/menu/MenuHeroSection';
import MenuCatalogSection from '@/components/menu/MenuCatalogSection';
import MenuAllergenSection from '@/components/menu/MenuAllergenSection';
import MenuConversionSection from '@/components/menu/MenuConversionSection';
import { menuData, menuCategories } from '@/data/menu';
import { aboutData } from '@/data/about';
import '@/components/menu/menu.css';
import { Reveal } from '@/components/animate/reveal';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeDietary, setActiveDietary] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentCategoryInfo =
    menuCategories[activeCategory] ?? menuCategories.all;

  const filteredProducts = menuData.products.filter((product) => {
    if (activeCategory !== 'all' && product.categoryId !== activeCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchDiet = product.dietary.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchDiet) return false;
    }
    if (activeDietary !== 'all') {
      const tagLower = activeDietary.toLowerCase();
      const dietLower = product.dietary.toLowerCase();
      if (!dietLower.includes(tagLower)) return false;
    }
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header data={menuData.header} />
      <main className="flex flex-col flex-1">
        <Reveal className="w-full" distance={12}>
          <MenuHeroSection
            categoryInfo={currentCategoryInfo}
            onResetCategory={() => {
              setActiveCategory('all');
              setActiveDietary('all');
              setSearchQuery('');
            }}
          />
        </Reveal>
        <MenuCatalogSection
          categoryInfo={currentCategoryInfo}
          activeCategory={activeCategory}
          onSelectCategory={(catId) => {
            setActiveCategory(catId);
            setActiveDietary('all');
          }}
          activeDietary={activeDietary}
          onSelectDietary={setActiveDietary}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          products={filteredProducts}
          categoriesNav={menuData.categoriesNav}
          fulfilment={menuData.fulfilment}
          pagination={menuData.pagination}
        />
        <MenuAllergenSection data={menuData.allergenNote} />
        <MenuConversionSection data={currentCategoryInfo.conversion} />
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

import { notFound } from 'next/navigation';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import ProductDetailSection from '@/components/menu/ProductDetailSection';
import ProductDetailsSection from '@/components/menu/ProductDetailsSection';
import RelatedProductsSection from '@/components/menu/RelatedProductsSection';
import { menuProducts } from '@/data/menu-products';
import { menuData } from '@/data/menu';
import { aboutData } from '@/data/about';
import '@/components/menu/product-detail.css';

export const instant = false;

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = menuProducts.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = menuProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header data={menuData.header} />
      <main className="flex flex-col flex-1">
        <ProductDetailSection product={product} />
        <ProductDetailsSection />
        <RelatedProductsSection products={relatedProducts} />
      </main>
      <Footer data={aboutData.footer} />
    </div>
  );
}

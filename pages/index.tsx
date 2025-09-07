// pages/index.tsx
import React from 'react';
import Hero from '../components/Hero';
import ProductSlideshow from '../components/ProductSlideshow';
import Layout from '../components/Layout';
import { getProducts } from '../data/products'; // Import mock product data

const Home: React.FC = () => {
  const products = getProducts(); // Get product data

  return (
    <Layout>
      <Hero />
      <section className="py-12">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Featured Products</h2>
          <ProductSlideshow products={products} />
        </div>
      </section>
    </Layout>
  );
};

export default Home;

// pages/products/[productId].tsx
import React from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { getProducts } from '../../data/products'; // Import mock product data
import { Product } from '../../types/product'; // Import the Product type

interface ProductPageProps {
  product: Product | undefined;
}

const ProductPage: React.FC<ProductPageProps> = () => {
  const router = useRouter();
  const { productId } = router.query;

  const products = getProducts(); // Get product data
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <Layout>
        <div>Product not found</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto mt-8">
        <h1 className="text-3xl font-semibold mb-4">{product.name}</h1>
        <img
          src={product.image}
          alt={product.name}
          className="rounded-lg shadow-md mb-4"
          style={{ maxWidth: '500px', width: '100%' }}
        />
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-xl font-semibold">Price: ${product.price}</p>
        {/* Add more product details here */}
      </div>
    </Layout>
  );
};

export default ProductPage;

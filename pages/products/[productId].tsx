import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { getProducts } from '../../data/products';
import { Product } from '../../types/product';

interface ProductPageProps {
  product: Product | undefined;
}

const ProductPage: React.FC<ProductPageProps> = () => {
  const router = useRouter();
  const { productId } = router.query;

  const products = getProducts();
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
        <Image
          style={{
            height: "auto",
            maxWidth: '800px',
            width: "100%",
          }}
          width={600}
          height={400}
          src={product.image}
          alt={product.name}
          className="rounded-lg shadow-md mb-4"
        />
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-xl font-semibold">Price: ${product.price}</p>
      </div>
    </Layout>
  );
};

export default ProductPage;

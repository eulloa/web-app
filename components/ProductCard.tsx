// components/ProductCard.tsx
import React from 'react';
import Link from 'next/link';
import { Product } from '../../types/product'; // Import the Product type

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border rounded-lg shadow-md p-4">
      <Link href={`/products/${product.id}`} legacyBehavior>
        <a>
          <img
            src={product.image}
            alt={product.name}
            className="rounded-lg mb-2 w-full md:w-auto"
            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          />
          <h3 className="text-xl font-semibold">{product.name}</h3>
          <p className="text-gray-700">${product.price}</p>
        </a>
      </Link>
    </div>
  );
};

export default ProductCard;

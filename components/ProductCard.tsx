import React from 'react';
import Link from 'next/link';
import { Product } from '../types/product';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border rounded-lg shadow-md p-4">
      <Link href={`/products/${product.id}`} legacyBehavior>
        <a>
            <Image
                src={product.image}
                alt={product.name}
                className="rounded-lg mb-2 w-full md:2-auto"
                style={{ height: '200px', maxWidth: '800px', width: '100%', objectFit: 'cover' }}
                sizes="100vw"
                width={600}
                height={400}
            />
          <h3 className="text-xl font-semibold">{product.name}</h3>
          <p className="text-gray-700">${product.price}</p>
        </a>
      </Link>
    </div>
  );
};

export default ProductCard;

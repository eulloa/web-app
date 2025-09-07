// data/products.ts
import { Product } from '../types/product';

const products: Product[] = [
  {
    id: '1',
    name: 'Product 1',
    description: 'This is a description of Product 1.',
    price: 25.99,
    image: '/img/placeholder.svg',
  },
  {
    id: '2',
    name: 'Product 2',
    description: 'This is a description of Product 2.',
    price: 39.99,
    image: '/img/placeholder.svg',
  },
  {
    id: '3',
    name: 'Product 3',
    description: 'This is a description of Product 3.',
    price: 19.99,
    image: '/img/placeholder.svg',
  },
  {
    id: '4',
    name: 'Product 4',
    description: 'This is a description of Product 4.',
    price: 49.99,
    image: '/img/placeholder.svg',
  },
  {
    id: '5',
    name: 'Product 5',
    description: 'This is a description of Product 5.',
    price: 29.99,
    image: '/img/placeholder.svg',
  },
  {
    id: '6',
    name: 'Product 6',
    description: 'This is a description of Product 6.',
    price: 59.99,
    image: '/img/placeholder.svg',
  },
];

export const getProducts = (): Product[] => {
  return products;
};

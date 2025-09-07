// components/Hero.tsx
import React from 'react';
import Image from 'next/image';

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Store</h1>
        <p className="text-lg text-gray-700 mb-8">
          Find the perfect products for your needs.
        </p>
        <img
          src="/img/placeholder.svg" // Replace with your hero image
          alt="Hero Image"
          className="rounded-lg shadow-md mx-auto w-full"
          // style={{ maxWidth: '800px', width: '100%' }}
          sizes="100vw"
          style={{
            height: "auto",
            maxWidth: '800px',
            width: "100%",
          }}
          width={600}
          height={400}
        />
      </div>
    </section>
  );
};

export default Hero;

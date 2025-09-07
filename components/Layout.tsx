// components/Layout.tsx
import React from 'react';
import Head from 'next/head';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Head>
        <title>My Store</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Add meta tags, CSS links, etc. */}
      </Head>
      <header className="bg-blue-500 py-4">
        <div className="container mx-auto text-white">
          <h1>My Store</h1>
        </div>
      </header>
      <main className="w-full">{children}</main>
      <footer className="bg-gray-200 py-4 text-center">
        <p>&copy; {new Date().getFullYear()} My Store</p>
      </footer>
    </>
  );
};

export default Layout;

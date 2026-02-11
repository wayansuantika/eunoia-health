'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import { ProductDisplay } from '@/components/ProductDisplay';
import { BubblePopup } from '@/components/BubblePopup';
import { Carousel } from '@/components/Carousel';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [componentsOpen, setComponentsOpen] = useState(false);

  const currentProduct = products[currentIndex];
  const bgColor = currentProduct.bgColor;

  const handleOrderClick = () => {
    window.open(currentProduct.whatsapp, '_blank');
  };

  return (
    <main className="w-full h-screen overflow-hidden">
      {/* Background with smooth color transition */}
      <motion.div
        key={`bg-${currentIndex}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
        style={{ backgroundColor: bgColor }}
      />

      {/* Animated gradient overlay */}
      <motion.div
        key={`gradient-${currentIndex}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-black/5 pointer-events-none"
      />

      {/* Carousel Container */}
      <Carousel
        products={products}
        currentIndex={currentIndex}
        onIndexChange={setCurrentIndex}
      >
        {/* Product Display with Static Symbols */}
        <div className="w-full h-full flex items-center justify-center px-4">
          <ProductDisplay 
            product={currentProduct}
            onDetailsClick={() => setDetailsOpen(true)}
            onComponentsClick={() => setComponentsOpen(true)}
            onOrderClick={handleOrderClick}
          />
        </div>
      </Carousel>

      {/* Bubble Popups */}
      <BubblePopup
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title="Benefits"
        content={currentProduct.benefits || currentProduct.details}
      />

      <BubblePopup
        isOpen={componentsOpen}
        onClose={() => setComponentsOpen(false)}
        title="How to Use"
        content={currentProduct.usage || currentProduct.components}
      />
    </main>
  );
}

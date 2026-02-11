'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/lib/products';
import { FloatingSymbols } from './FloatingSymbols';

interface ProductDisplayProps {
  product: Product;
  onDetailsClick: () => void;
  onComponentsClick: () => void;
  onOrderClick: () => void;
}

export function ProductDisplay({ 
  product,
  onDetailsClick,
  onComponentsClick,
  onOrderClick 
}: ProductDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full"
    >
      {/* Product Image */}
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.1, type: 'spring', damping: 10, stiffness: 200 }}
        className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
      >
        <div className="relative w-full h-full">
          {/* Placeholder circle while image loads */}
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
          
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain drop-shadow-2xl"
            priority
            loading="eager"
            sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
          />
        </div>
      </motion.div>

      {/* Product Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mt-8 max-w-2xl px-4 flex flex-col items-center"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2"
        >
          {product.name}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-700 text-lg sm:text-xl"
        >
          {product.details}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 text-sm sm:text-base mt-3 font-medium"
        >
          Premium Healthy Gummy Formula
        </motion.p>

        {/* Static Symbols below formula */}
        <FloatingSymbols
          onDetailsClick={onDetailsClick}
          onComponentsClick={onComponentsClick}
          onOrderClick={onOrderClick}
        />
      </motion.div>
    </motion.div>
  );
}

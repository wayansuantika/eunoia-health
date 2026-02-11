'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/lib/products';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface CarouselProps {
  products: Product[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  children?: React.ReactNode;
}

export function Carousel({
  products,
  currentIndex,
  onIndexChange,
  children,
}: CarouselProps) {
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const touchStartX = useRef(0);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleNext = () => {
    setDirection('left');
    onIndexChange((currentIndex + 1) % products.length);
  };

  const handlePrev = () => {
    setDirection('right');
    onIndexChange((currentIndex - 1 + products.length) % products.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const prevIndex = (currentIndex - 1 + products.length) % products.length;
  const nextIndex = (currentIndex + 1) % products.length;

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Left Product (30%) - Previous - Desktop Only */}
      {!isMobile && (
        <motion.button
          key={`left-${prevIndex}`}
          onClick={handlePrev}
          className="hidden md:flex w-3/10 h-screen items-center justify-center relative group cursor-pointer"
          aria-label="Previous product"
          style={{ backgroundColor: products[prevIndex].bgColor }}
        >
          <motion.div
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex items-center justify-center relative"
          >
            <Image
              src={products[prevIndex].image}
              alt="Previous product"
              fill
              className="object-contain p-24"
              sizes="20vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </motion.button>
      )}

      {/* Center Product (40% Desktop, 100% Mobile) - Main Display */}
      <motion.div
        key={`center-${currentIndex}`}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
        className={`${isMobile ? 'w-full' : 'md:w-2/5'} h-screen flex items-center justify-center relative z-20`}
        drag="x"
        dragElastic={1}
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={(e, { offset, velocity }) => {
          const swipe = swipePower(offset.x, velocity.x);

          if (swipe < -swipeConfidenceThreshold) {
            handleNext();
          } else if (swipe > swipeConfidenceThreshold) {
            handlePrev();
          }
        }}
      >
        {children}
      </motion.div>

      {/* Right Product (30%) - Next - Desktop Only */}
      {!isMobile && (
        <motion.button
          key={`right-${nextIndex}`}
          onClick={handleNext}
          className="hidden md:flex w-3/10 h-screen items-center justify-center relative group cursor-pointer"
          aria-label="Next product"
          style={{ backgroundColor: products[nextIndex].bgColor }}
        >
          <motion.div
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex items-center justify-center relative"
          >
            <Image
              src={products[nextIndex].image}
              alt="Next product"
              fill
              className="object-contain p-24"
              sizes="20vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </motion.button>
      )}

      {/* Navigation Arrows */}
      {!isMobile && (
        <>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrev}
            className="absolute left-[29%] top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition-all"
            aria-label="Previous product"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="absolute right-[29%] top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition-all"
            aria-label="Next product"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </>
      )}

      {/* Pagination Dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2"
      >
        {products.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 'left' : 'right');
              onIndexChange(index);
            }}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/50 w-2 hover:bg-white/75'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Go to product ${index + 1}`}
          />
        ))}
      </motion.div>
    </div>
  );
}

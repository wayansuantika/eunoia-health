'use client';

import Image from 'next/image';

interface FloatingSymbolsProps {
  onDetailsClick: () => void;
  onComponentsClick: () => void;
  onOrderClick: () => void;
}

export function FloatingSymbols({
  onDetailsClick,
  onComponentsClick,
  onOrderClick,
}: FloatingSymbolsProps) {
  const symbols = [
    {
      id: 'details',
      icon: '/svg/Details.svg',
      label: 'Details',
      onClick: onDetailsClick,
    },
    {
      id: 'components',
      icon: '/svg/Use.svg',
      label: 'Components',
      onClick: onComponentsClick,
    },
    {
      id: 'order',
      icon: '/svg/Cart.svg',
      label: 'Order Now',
      onClick: onOrderClick,
    },
  ];

  return (
    <div className="flex gap-6 justify-center mt-4 md:gap-8">
      {symbols.map((symbol) => (
        <button
          key={symbol.id}
          onClick={symbol.onClick}
          className="hover:opacity-70 transition-opacity duration-200 flex items-center justify-center"
          aria-label={symbol.label}
          title={symbol.label}
        >
          <Image
            src={symbol.icon}
            alt={symbol.label}
            width={24}
            height={24}
            className="w-6 h-6"
          />
        </button>
      ))}
    </div>
  );
}

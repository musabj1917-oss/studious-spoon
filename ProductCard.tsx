'use client';

import { motion } from 'framer-motion';
import { Product } from '@/types';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-gradient-to-b from-amber-500/5 to-transparent border border-amber-500/10 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-black/50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-amber-500/10 flex items-center justify-center">
            <ShoppingCart className="w-10 h-10 text-amber-500/30" />
          </div>
        </div>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        {/* Badge */}
        {product.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full">
            Featured
          </div>
        )}
        {!product.inStock && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-red-500/80 text-white text-xs font-bold rounded-full">
            Out of Stock
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button className="w-12 h-12 rounded-full bg-amber-500 text-black flex items-center justify-center hover:bg-amber-400 transition-colors transform hover:scale-110">
            <Eye className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors transform hover:scale-110">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-semibold text-lg group-hover:text-amber-400 transition-colors">
            {product.name}
          </h3>
          <span className="text-amber-400 font-bold text-lg whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-gray-400 text-sm line-clamp-2 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-amber-500/60 uppercase tracking-wider px-2 py-1 bg-amber-500/5 rounded-md border border-amber-500/10">
            {product.category}
          </span>
          <span className={`text-xs font-medium ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

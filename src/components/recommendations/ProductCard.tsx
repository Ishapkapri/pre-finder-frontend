'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Star, 
  ExternalLink, 
  Heart, 
  Share2, 
  TrendingUp, 
  Award,
  ShoppingCart,
  Info
} from 'lucide-react'
import Image from 'next/image'

interface Product {
  id: string
  title: string
  brand: string
  category: string
  price: number
  currency: string
  rating: number
  reviewsCount: number
  images: string[]
  purchaseLinks: Array<{
    store: string
    url: string
    price: number
  }>
  specifications: Record<string, any>
  rank: number
  finalScore: number
  confidence: number
  explanation: string
  explanationHi?: string
}

interface ProductCardProps {
  product: Product
  language: 'en' | 'hi'
  onShare?: (product: Product) => void
  onFavorite?: (product: Product) => void
}

export function ProductCard({ product, language, onShare, onFavorite }: ProductCardProps) {
  const [imageError, setImageError] = useState(false)
  const [showFullExplanation, setShowFullExplanation] = useState(false)

  const explanation = language === 'hi' && product.explanationHi 
    ? product.explanationHi 
    : product.explanation

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: product.currency,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
    if (confidence >= 75) return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30'
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30'
    return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
  }

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white'
      case 3: return 'bg-gradient-to-r from-amber-600 to-amber-800 text-white'
      default: return 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card card-hover p-6 relative overflow-hidden"
    >
      {/* Rank Badge */}
      <div className={`absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${getRankBadgeColor(product.rank)}`}>
        {product.rank}
      </div>

      {/* Favorite Button */}
      <button
        onClick={() => onFavorite?.(product)}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors z-10"
      >
        <Heart className="w-4 h-4 text-gray-600 dark:text-gray-400" />
      </button>

      {/* Product Image */}
      <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
        {!imageError && product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ShoppingCart className="w-12 h-12" />
          </div>
        )}
        
        {/* Confidence Score Overlay */}
        <div className={`absolute bottom-2 right-2 px-2 py-1 rounded-lg text-xs font-medium ${getConfidenceColor(product.confidence)}`}>
          {product.confidence}% {language === 'en' ? 'confident' : 'विश्वसनीय'}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        {/* Brand and Title */}
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{product.brand}</p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
            {product.title}
          </h3>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            ({product.reviewsCount.toLocaleString()} {language === 'en' ? 'reviews' : 'समीक्षाएं'})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatPrice(product.price)}
            </p>
            {product.purchaseLinks.length > 1 && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'en' ? 'Best price from' : 'सबसे अच्छी कीमत'} {product.purchaseLinks[0].store}
              </p>
            )}
          </div>
          <div className="flex items-center space-x-1 text-primary-600 dark:text-primary-400">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">{product.finalScore}/100</span>
          </div>
        </div>

        {/* AI Explanation */}
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <Award className="w-4 h-4 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {showFullExplanation ? explanation : `${explanation.slice(0, 100)}...`}
              </p>
              {explanation.length > 100 && (
                <button
                  onClick={() => setShowFullExplanation(!showFullExplanation)}
                  className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1"
                >
                  {showFullExplanation 
                    ? (language === 'en' ? 'Show less' : 'कम दिखाएं')
                    : (language === 'en' ? 'Read more' : 'और पढ़ें')
                  }
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Key Specifications */}
        {Object.keys(product.specifications).length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white flex items-center space-x-1">
              <Info className="w-4 h-4" />
              <span>{language === 'en' ? 'Key Features' : 'मुख्य विशेषताएं'}</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
                <div key={key} className="bg-white dark:bg-gray-800 rounded px-2 py-1">
                  <span className="text-gray-600 dark:text-gray-400">{key}:</span>
                  <span className="ml-1 font-medium text-gray-900 dark:text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <a
            href={product.purchaseLinks[0]?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-primary text-center flex items-center justify-center space-x-2"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{language === 'en' ? 'Buy Now' : 'अभी खरीदें'}</span>
          </a>
          
          <button
            onClick={() => onShare?.(product)}
            className="p-2 btn-secondary"
            title={language === 'en' ? 'Share product' : 'उत्पाद साझा करें'}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Multiple Store Links */}
        {product.purchaseLinks.length > 1 && (
          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              {language === 'en' ? 'Available at:' : 'यहाँ उपलब्ध:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.purchaseLinks.slice(1).map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {link.store} - {formatPrice(link.price)}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { setViewMode } from '@/store/slices/recommendationsSlice'
import { ProductCard } from './ProductCard'
import { LoadingGrid } from './LoadingCard'
import { ComparisonView } from './ComparisonView'
import { 
  Clock, 
  Zap, 
  AlertCircle, 
  RefreshCw, 
  TrendingUp,
  Award,
  Search,
  Grid3X3,
  BarChart3
} from 'lucide-react'

interface RecommendationsDisplayProps {
  onRetry?: () => void
  onShare?: (product: any) => void
  onFavorite?: (product: any) => void
}

export function RecommendationsDisplay({ 
  onRetry, 
  onShare, 
  onFavorite 
}: RecommendationsDisplayProps) {
  const dispatch = useDispatch()
  const { 
    products, 
    query, 
    category, 
    isLoading, 
    error, 
    processingTime, 
    cacheHit,
    viewMode 
  } = useSelector((state: RootState) => state.recommendations)
  
  const { language } = useSelector((state: RootState) => state.search)

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span className="text-sm font-medium">
              {language === 'en' 
                ? 'Finding the best recommendations for you...' 
                : 'आपके लिए सबसे अच्छी सिफारिशें खोजी जा रही हैं...'}
            </span>
          </div>
        </div>
        <LoadingGrid count={3} />
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {language === 'en' ? 'Something went wrong' : 'कुछ गलत हुआ'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {error}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{language === 'en' ? 'Try Again' : 'फिर कोशिश करें'}</span>
            </button>
          )}
        </div>
      </motion.div>
    )
  }

  // Empty state
  if (!products.length && !isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {language === 'en' ? 'No recommendations yet' : 'अभी तक कोई सिफारिश नहीं'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {language === 'en' 
              ? 'Search for any product to get AI-powered recommendations' 
              : 'AI-संचालित सिफारिशें पाने के लिए किसी भी उत्पाद की खोज करें'}
          </p>
        </div>
      </motion.div>
    )
  }

  // Results state
  return (
    <div className="space-y-6">
      {/* Results Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {language === 'en' 
              ? `Top 3 Recommendations for "${query}"` 
              : `"${query}" के लिए शीर्ष 3 सिफारिशें`}
          </h2>
          {category && (
            <p className="text-gray-600 dark:text-gray-400">
              {language === 'en' ? 'Category:' : 'श्रेणी:'} <span className="font-medium">{category}</span>
            </p>
          )}
        </div>

        {/* Performance Metrics */}
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center space-x-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-3 py-1 rounded-full">
            <Clock className="w-4 h-4" />
            <span>
              {processingTime < 1000 
                ? `${processingTime}ms` 
                : `${(processingTime / 1000).toFixed(1)}s`}
            </span>
          </div>
          
          {cacheHit && (
            <div className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">
              <Zap className="w-4 h-4" />
              <span>{language === 'en' ? 'Cached' : 'कैश्ड'}</span>
            </div>
          )}
          
          <div className="flex items-center space-x-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full">
            <Award className="w-4 h-4" />
            <span>{language === 'en' ? 'AI Powered' : 'AI संचालित'}</span>
          </div>
        </div>

        {/* Quality Indicator */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 px-4 py-2 rounded-xl">
          <TrendingUp className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {language === 'en' 
              ? 'Ranked by AI analysis of specs, reviews, and popularity' 
              : 'स्पेक्स, समीक्षाओं और लोकप्रियता के AI विश्लेषण द्वारा रैंक किया गया'}
          </span>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-1 shadow-lg border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => dispatch(setViewMode('cards'))}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'cards'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              <span className="text-sm font-medium">
                {language === 'en' ? 'Cards' : 'कार्ड्स'}
              </span>
            </button>
            <button
              onClick={() => dispatch(setViewMode('comparison'))}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'comparison'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-medium">
                {language === 'en' ? 'Compare' : 'तुलना'}
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Products Display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard
                  product={product}
                  language={language}
                  onShare={onShare}
                  onFavorite={onFavorite}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <ComparisonView
            products={products}
            language={language}
          />
        )}
      </motion.div>

      {/* Footer Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-gray-600 dark:text-gray-400 space-y-2"
      >
        <p>
          {language === 'en' 
            ? 'Recommendations are based on AI analysis and may vary based on availability and pricing.' 
            : 'सिफारिशें AI विश्लेषण पर आधारित हैं और उपलब्धता और मूल्य निर्धारण के आधार पर भिन्न हो सकती हैं।'}
        </p>
        <p>
          {language === 'en' 
            ? 'Prices and availability are subject to change. Please verify on the retailer website.' 
            : 'कीमतें और उपलब्धता परिवर्तन के अधीन हैं। कृपया रिटेलर वेबसाइट पर सत्यापित करें।'}
        </p>
      </motion.div>
    </div>
  )
}
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Star, 
  ExternalLink, 
  Award, 
  TrendingUp, 
  Check, 
  X, 
  ChevronDown, 
  ChevronUp,
  Crown,
  Medal,
  Trophy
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

interface ComparisonViewProps {
  products: Product[]
  language: 'en' | 'hi'
}

export function ComparisonView({ products, language }: ComparisonViewProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['basic', 'pricing']))
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const handleImageError = (productId: string) => {
    setImageErrors(prev => new Set(prev).add(productId))
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-500" />
      case 2: return <Medal className="w-5 h-5 text-gray-400" />
      case 3: return <Trophy className="w-5 h-5 text-amber-600" />
      default: return <div className="w-5 h-5 rounded-full bg-gray-300 text-gray-600 text-xs flex items-center justify-center">{rank}</div>
    }
  }

  const getAdvantageColor = (value: any, allValues: any[], isHigherBetter: boolean = true) => {
    if (typeof value !== 'number') return ''
    
    const numericValues = allValues.filter(v => typeof v === 'number')
    if (numericValues.length === 0) return ''
    
    const max = Math.max(...numericValues)
    const min = Math.min(...numericValues)
    
    if (isHigherBetter) {
      if (value === max) return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
      if (value === min) return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
    } else {
      if (value === min) return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
      if (value === max) return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
    }
    
    return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800'
  }

  // Collect all unique specification keys
  const allSpecKeys = Array.from(
    new Set(products.flatMap(p => Object.keys(p.specifications)))
  )

  interface ComparisonRow {
    label: string
    getValue: (product: Product) => any
    isHigherBetter?: boolean
  }

  const sections: Array<{
    id: string
    title: string
    rows: ComparisonRow[]
  }> = [
    {
      id: 'basic',
      title: language === 'en' ? 'Basic Information' : 'बुनियादी जानकारी',
      rows: [
        {
          label: language === 'en' ? 'Product' : 'उत्पाद',
          getValue: (product: Product) => (
            <div className="space-y-2">
              <div className="relative w-20 h-20 mx-auto rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                {!imageErrors.has(product.id) && product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover"
                    onError={() => handleImageError(product.id)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <Award className="w-8 h-8" />
                  </div>
                )}
              </div>
              <div className="text-center">
                <p className="font-medium text-sm">{product.brand}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{product.title}</p>
              </div>
            </div>
          )
        },
        {
          label: language === 'en' ? 'Rank' : 'रैंक',
          getValue: (product: Product) => (
            <div className="flex items-center justify-center space-x-2">
              {getRankIcon(product.rank)}
              <span className="font-bold">#{product.rank}</span>
            </div>
          )
        },
        {
          label: language === 'en' ? 'AI Score' : 'AI स्कोर',
          getValue: (product: Product) => product.finalScore,
          isHigherBetter: true
        },
        {
          label: language === 'en' ? 'Confidence' : 'विश्वसनीयता',
          getValue: (product: Product) => `${product.confidence}%`,
          isHigherBetter: true
        }
      ]
    },
    {
      id: 'pricing',
      title: language === 'en' ? 'Pricing & Ratings' : 'मूल्य निर्धारण और रेटिंग',
      rows: [
        {
          label: language === 'en' ? 'Price' : 'कीमत',
          getValue: (product: Product) => formatPrice(product.price, product.currency),
          isHigherBetter: false
        },
        {
          label: language === 'en' ? 'Rating' : 'रेटिंग',
          getValue: (product: Product) => (
            <div className="flex items-center justify-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          )
        },
        {
          label: language === 'en' ? 'Reviews' : 'समीक्षाएं',
          getValue: (product: Product) => product.reviewsCount.toLocaleString(),
          isHigherBetter: true
        }
      ]
    },
    {
      id: 'specifications',
      title: language === 'en' ? 'Specifications' : 'विशेषताएं',
      rows: allSpecKeys.map(key => ({
        label: key,
        getValue: (product: Product) => product.specifications[key] || '-'
      }))
    },
    {
      id: 'explanation',
      title: language === 'en' ? 'AI Explanation' : 'AI व्याख्या',
      rows: [
        {
          label: language === 'en' ? 'Why Recommended' : 'क्यों सिफारिश की गई',
          getValue: (product: Product) => (
            <div className="text-sm text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              {language === 'hi' && product.explanationHi ? product.explanationHi : product.explanation}
            </div>
          )
        }
      ]
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6">
        <div className="flex items-center space-x-2 mb-2">
          <TrendingUp className="w-6 h-6" />
          <h2 className="text-xl font-bold">
            {language === 'en' ? 'Side-by-Side Comparison' : 'साइड-बाई-साइड तुलना'}
          </h2>
        </div>
        <p className="text-primary-100">
          {language === 'en' 
            ? 'Compare features, pricing, and AI recommendations' 
            : 'फीचर्स, मूल्य निर्धारण और AI सिफारिशों की तुलना करें'}
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left p-4 font-medium text-gray-900 dark:text-white w-48">
                {language === 'en' ? 'Features' : 'विशेषताएं'}
              </th>
              {products.map((product) => (
                <th key={product.id} className="text-center p-4 min-w-64">
                  <div className="flex items-center justify-center space-x-2">
                    {getRankIcon(product.rank)}
                    <span className="font-medium text-gray-900 dark:text-white">
                      {language === 'en' ? 'Option' : 'विकल्प'} {product.rank}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={products.length + 1} className="p-0">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full text-left p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-center justify-between"
                    >
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {section.title}
                      </span>
                      {expandedSections.has(section.id) ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </td>
                </tr>

                {/* Section Rows */}
                {expandedSections.has(section.id) && section.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-4 font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800">
                      {row.label}
                    </td>
                    {products.map((product) => {
                      const value = row.getValue(product)
                      const allValues = products.map(p => row.getValue(p))
                      const colorClass = row.isHigherBetter !== undefined 
                        ? getAdvantageColor(value, allValues, row.isHigherBetter)
                        : ''
                      
                      return (
                        <td key={product.id} className={`p-4 text-center border-l border-gray-100 dark:border-gray-700 ${colorClass}`}>
                          {typeof value === 'object' ? value : (
                            <span className="font-medium text-gray-900 dark:text-white">
                              {value}
                            </span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </React.Fragment>
            ))}

            {/* Action Buttons Row */}
            <tr>
              <td className="p-4 font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800">
                {language === 'en' ? 'Actions' : 'कार्य'}
              </td>
              {products.map((product) => (
                <td key={product.id} className="p-4 text-center border-l border-gray-100 dark:border-gray-700">
                  <div className="space-y-2">
                    <a
                      href={product.purchaseLinks[0]?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full inline-flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{language === 'en' ? 'Buy Now' : 'अभी खरीदें'}</span>
                    </a>
                    
                    {product.purchaseLinks.length > 1 && (
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        +{product.purchaseLinks.length - 1} {language === 'en' ? 'more stores' : 'और स्टोर'}
                      </div>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-4 bg-gray-50 dark:bg-gray-700 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          {language === 'en' 
            ? 'Green highlights indicate advantages, red indicates disadvantages, yellow indicates neutral.' 
            : 'हरे रंग की हाइलाइट्स फायदे दिखाती हैं, लाल नुकसान दिखाता है, पीला तटस्थ दिखाता है।'}
        </p>
      </div>
    </motion.div>
  )
}
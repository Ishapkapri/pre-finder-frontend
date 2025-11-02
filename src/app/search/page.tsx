'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { SearchInterface } from '../../components/search/SearchInterface'
import { RecommendationsDisplay } from '../../components/recommendations/RecommendationsDisplay'
import { setQuery } from '@/store/slices/searchSlice'
import { setRecommendations, setLoading, setError } from '@/store/slices/recommendationsSlice'

// Mock data for demonstration
const mockProducts = [
  {
    id: '1',
    title: 'Samsung Galaxy S24 Ultra 5G (Titanium Black, 256GB)',
    brand: 'Samsung',
    category: 'Smartphones',
    price: 124999,
    currency: 'INR',
    rating: 4.5,
    reviewsCount: 15420,
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'],
    purchaseLinks: [
      { store: 'Amazon', url: '#', price: 124999 },
      { store: 'Flipkart', url: '#', price: 126999 },
      { store: 'Samsung Store', url: '#', price: 129999 }
    ],
    specifications: {
      'Display': '6.8" Dynamic AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB'
    },
    rank: 1,
    finalScore: 92,
    confidence: 95,
    explanation: 'Best overall flagship with excellent camera, performance, and S Pen functionality. Premium build quality and long software support make it a top choice.',
    explanationHi: 'उत्कृष्ट कैमरा, प्रदर्शन और S Pen कार्यक्षमता के साथ सबसे अच्छा समग्र फ्लैगशिप। प्रीमियम बिल्ड क्वालिटी और लंबा सॉफ्टवेयर समर्थन इसे एक शीर्ष विकल्प बनाता है।'
  },
  {
    id: '2',
    title: 'iPhone 15 Pro (Natural Titanium, 256GB)',
    brand: 'Apple',
    category: 'Smartphones',
    price: 134900,
    currency: 'INR',
    rating: 4.6,
    reviewsCount: 8930,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
    purchaseLinks: [
      { store: 'Apple Store', url: '#', price: 134900 },
      { store: 'Amazon', url: '#', price: 136900 },
      { store: 'Croma', url: '#', price: 134900 }
    ],
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A17 Pro',
      'RAM': '8GB',
      'Storage': '256GB'
    },
    rank: 2,
    finalScore: 90,
    confidence: 92,
    explanation: 'Premium iOS experience with excellent build quality and camera. Best choice for Apple ecosystem users, though pricier than Android alternatives.',
    explanationHi: 'उत्कृष्ट बिल्ड क्वालिटी और कैमरा के साथ प्रीमियम iOS अनुभव। Apple इकोसिस्टम उपयोगकर्ताओं के लिए सबसे अच्छा विकल्प, हालांकि Android विकल्पों से महंगा।'
  },
  {
    id: '3',
    title: 'OnePlus 12 5G (Flowy Emerald, 256GB)',
    brand: 'OnePlus',
    category: 'Smartphones',
    price: 64999,
    currency: 'INR',
    rating: 4.4,
    reviewsCount: 12150,
    images: ['https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400'],
    purchaseLinks: [
      { store: 'OnePlus Store', url: '#', price: 64999 },
      { store: 'Amazon', url: '#', price: 66999 },
      { store: 'Flipkart', url: '#', price: 65999 }
    ],
    specifications: {
      'Display': '6.82" LTPO AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB'
    },
    rank: 3,
    finalScore: 88,
    confidence: 89,
    explanation: 'Excellent value flagship with fast charging and smooth performance. Great balance of features and price, ideal for performance enthusiasts.',
    explanationHi: 'तेज़ चार्जिंग और स्मूथ प्रदर्शन के साथ उत्कृष्ट वैल्यू फ्लैगशिप। फीचर्स और कीमत का बेहतरीन संतुलन, प्रदर्शन प्रेमियों के लिए आदर्श।'
  }
]

export default function SearchPage() {
  const searchParams = useSearchParams()
  const dispatch = useDispatch()
  const query = searchParams.get('q')

  useEffect(() => {
    if (query) {
      dispatch(setQuery(query))
      handleSearch(query)
    }
  }, [query, dispatch])

  const handleSearch = async (searchQuery: string) => {
    dispatch(setLoading(true))
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock API response
      dispatch(setRecommendations({
        products: mockProducts,
        query: searchQuery,
        category: 'Smartphones',
        processingTime: 1200,
        cacheHit: false
      }))
    } catch (error) {
      dispatch(setError('Failed to fetch recommendations. Please try again.'))
    }
  }

  const handleRetry = () => {
    if (query) {
      handleSearch(query)
    }
  }

  const handleShare = (product: any) => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Check out this ${product.title} - ${product.explanation.slice(0, 100)}...`,
        url: window.location.href
      })
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(`${product.title} - ${window.location.href}`)
      alert('Product link copied to clipboard!')
    }
  }

  const handleFavorite = (product: any) => {
    // TODO: Implement favorite functionality
    console.log('Favorited:', product.title)
    alert('Added to favorites! (Feature coming soon)')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto mb-8">
          <SearchInterface />
        </div>
        
        <RecommendationsDisplay
          onRetry={handleRetry}
          onShare={handleShare}
          onFavorite={handleFavorite}
        />
      </div>
    </div>
  )
}
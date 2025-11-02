'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, Mic, Globe, Clock, TrendingUp, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { setQuery, setLanguage, setSuggestions, addRecentSearch } from '@/store/slices/searchSlice'

export function SearchInterface() {
  const dispatch = useDispatch()
  const { query, language, suggestions, recentSearches } = useSelector((state: RootState) => state.search)
  const [isListening, setIsListening] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = language === 'hi' ? 'hi-IN' : 'en-US'
      
      recognitionInstance.onstart = () => {
        setIsListening(true)
      }
      
      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        dispatch(setQuery(transcript))
      }
      
      recognitionInstance.onend = () => {
        setIsListening(false)
      }
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }
      
      setRecognition(recognitionInstance)
    }
  }, [language, dispatch])

  // Generate suggestions based on query
  useEffect(() => {
    if (query.length > 2) {
      const mockSuggestions = generateSuggestions(query, language)
      dispatch(setSuggestions(mockSuggestions))
      setShowSuggestions(true)
    } else {
      dispatch(setSuggestions([]))
      setShowSuggestions(false)
    }
  }, [query, language, dispatch])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node) &&
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query
    if (finalQuery.trim()) {
      dispatch(addRecentSearch(finalQuery))
      setShowSuggestions(false)
      // Navigate to search results page
      window.location.href = `/search?q=${encodeURIComponent(finalQuery)}`
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  const handleVoiceInput = () => {
    if (!recognition) {
      alert(language === 'en' 
        ? 'Speech recognition is not supported in your browser' 
        : 'आपके ब्राउज़र में वॉयस रिकग्निशन समर्थित नहीं है')
      return
    }

    if (isListening) {
      recognition.stop()
    } else {
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US'
      recognition.start()
    }
  }

  const toggleLanguage = () => {
    dispatch(setLanguage(language === 'en' ? 'hi' : 'en'))
  }

  const handleSuggestionClick = (suggestion: string) => {
    dispatch(setQuery(suggestion))
    handleSearch(suggestion)
  }

  const handleInputFocus = () => {
    if (query.length > 2 || recentSearches.length > 0) {
      setShowSuggestions(true)
    }
  }

  const clearQuery = () => {
    dispatch(setQuery(''))
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  return (
    <div className="w-full max-w-4xl mx-auto relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <div className="absolute left-4 z-10">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => dispatch(setQuery(e.target.value))}
            onFocus={handleInputFocus}
            placeholder={
              language === 'en' 
                ? "Search for anything... e.g., 'Best phones under ₹30,000'" 
                : "कुछ भी खोजें... जैसे, '₹30,000 के अंतर्गत सबसे अच्छे फोन'"
            }
            className="w-full pl-12 pr-32 py-4 text-lg bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:border-primary-500 focus:outline-none transition-colors shadow-lg"
          />
          
          <div className="absolute right-2 flex items-center space-x-2">
            {query && (
              <button
                type="button"
                onClick={clearQuery}
                className="p-2 rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title={language === 'en' ? 'Clear search' : 'खोज साफ़ करें'}
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isListening 
                  ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 animate-pulse' 
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              title={language === 'en' ? 'Voice Search' : 'आवाज़ से खोजें'}
            >
              <Mic className="w-4 h-4" />
            </button>
            
            <button
              type="button"
              onClick={toggleLanguage}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            >
              <Globe className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <button type="submit" className="sr-only">Search</button>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto"
        >
          {/* Recent Searches */}
          {recentSearches.length > 0 && query.length <= 2 && (
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-3">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {language === 'en' ? 'Recent Searches' : 'हाल की खोजें'}
                </span>
              </div>
              <div className="space-y-1">
                {recentSearches.slice(0, 5).map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(search)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div className="p-4">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {language === 'en' ? 'Suggestions' : 'सुझाव'}
                </span>
              </div>
              <div className="space-y-1">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                  >
                    <span className="font-medium">{suggestion}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Voice Recognition Status */}
      {isListening && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
          <div className="flex items-center justify-center space-x-2 text-red-600 dark:text-red-400">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">
              {language === 'en' ? 'Listening... Speak now' : 'सुन रहा हूँ... अब बोलें'}
            </span>
          </div>
        </div>
      )}
      
      {/* Language indicator */}
      <div className="flex justify-center mt-4">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {language === 'en' ? 'English' : 'हिंदी'} • 
          <button
            onClick={toggleLanguage}
            className="ml-1 text-primary-600 dark:text-primary-400 hover:underline"
          >
            {language === 'en' ? 'हिंदी में बदलें' : 'Switch to English'}
          </button>
        </span>
      </div>
    </div>
  )
}

// Helper function to generate mock suggestions
function generateSuggestions(query: string, language: 'en' | 'hi'): string[] {
  const lowerQuery = query.toLowerCase()
  
  const suggestions = language === 'en' ? {
    'phone': ['Best phones under ₹30,000', 'Latest smartphones 2024', 'iPhone vs Android comparison'],
    'laptop': ['Best laptops for students', 'Gaming laptops under ₹80,000', 'MacBook alternatives'],
    'headphone': ['Best wireless headphones', 'Noise cancelling headphones', 'Budget earbuds under ₹2,000'],
    'tv': ['Best smart TV 55 inch', '4K TV under ₹50,000', 'OLED vs QLED comparison'],
    'car': ['Best cars under ₹10 lakhs', 'Electric cars in India', 'Fuel efficient cars 2024'],
    'bike': ['Best bikes under ₹2 lakhs', 'Electric bikes in India', 'Sports bikes comparison'],
    'camera': ['Best DSLR cameras', 'Mirrorless vs DSLR', 'Action cameras under ₹20,000'],
    'watch': ['Best smartwatches', 'Fitness trackers comparison', 'Luxury watches under ₹50,000'],
  } : {
    'फोन': ['₹30,000 के अंतर्गत सबसे अच्छे फोन', '2024 के नवीनतम स्मार्टफोन', 'iPhone बनाम Android तुलना'],
    'लैपटॉप': ['छात्रों के लिए सबसे अच्छे लैपटॉप', '₹80,000 के अंतर्गत गेमिंग लैपटॉप', 'MacBook के विकल्प'],
    'हेडफोन': ['सबसे अच्छे वायरलेस हेडफोन', 'नॉइज़ कैंसलिंग हेडफोन', '₹2,000 के अंतर्गत बजट ईयरबड्स'],
    'टीवी': ['सबसे अच्छा स्मार्ट TV 55 इंच', '₹50,000 के अंतर्गत 4K TV', 'OLED बनाम QLED तुलना'],
    'कार': ['₹10 लाख के अंतर्गत सबसे अच्छी कारें', 'भारत में इलेक्ट्रिक कारें', '2024 की ईंधन कुशल कारें'],
    'बाइक': ['₹2 लाख के अंतर्गत सबसे अच्छी बाइक', 'भारत में इलेक्ट्रिक बाइक', 'स्पोर्ट्स बाइक तुलना'],
  }

  // Find matching suggestions
  const matchingSuggestions: string[] = []
  
  Object.entries(suggestions).forEach(([key, values]) => {
    if (key.includes(lowerQuery) || lowerQuery.includes(key)) {
      matchingSuggestions.push(...values)
    }
  })

  // If no specific matches, provide general suggestions
  if (matchingSuggestions.length === 0) {
    const generalSuggestions = language === 'en' ? [
      `Best ${query}`,
      `${query} under ₹50,000`,
      `${query} comparison 2024`,
      `Top rated ${query}`,
      `${query} reviews and ratings`
    ] : [
      `सबसे अच्छा ${query}`,
      `₹50,000 के अंतर्गत ${query}`,
      `${query} तुलना 2024`,
      `टॉप रेटेड ${query}`,
      `${query} समीक्षा और रेटिंग`
    ]
    
    return generalSuggestions.slice(0, 5)
  }

  return matchingSuggestions.slice(0, 5)
}
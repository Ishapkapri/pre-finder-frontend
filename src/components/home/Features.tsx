'use client'

import { motion } from 'framer-motion'
import { 
  Search, 
  Brain, 
  Globe, 
  Shield, 
  Smartphone, 
  TrendingUp,
  MessageSquare,
  Bell
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Natural Language Search',
    description: 'Search using everyday language. Ask for "best phones under ₹30,000" or "cute apartment-friendly cats"',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-100 dark:bg-blue-900/30'
  },
  {
    icon: Brain,
    title: 'AI-Powered Ranking',
    description: 'Advanced machine learning algorithms analyze specs, reviews, and popularity to rank products',
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-100 dark:bg-purple-900/30'
  },
  {
    icon: Globe,
    title: 'Multi-Source Data',
    description: 'Aggregates data from Flipkart, Amazon, OLX, and more to give you comprehensive options',
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-100 dark:bg-green-900/30'
  },
  {
    icon: MessageSquare,
    title: 'Human-Like Explanations',
    description: 'Get clear, friendly explanations for why each product is recommended in under 40 words',
    color: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-100 dark:bg-orange-900/30'
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Fully responsive design with touch gestures and voice input for seamless mobile experience',
    color: 'text-pink-600 dark:text-pink-400',
    bg: 'bg-pink-100 dark:bg-pink-900/30'
  },
  {
    icon: TrendingUp,
    title: 'Personalized Results',
    description: 'Learn your preferences over time to provide increasingly relevant recommendations',
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-100 dark:bg-indigo-900/30'
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'GDPR compliant with secure authentication and encrypted data storage',
    color: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-100 dark:bg-red-900/30'
  },
  {
    icon: Bell,
    title: 'Price Alerts',
    description: 'Get notified when prices drop on products you\'re interested in',
    color: 'text-yellow-600 dark:text-yellow-400',
    bg: 'bg-yellow-100 dark:bg-yellow-900/30'
  }
]

export function Features() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
          >
            Everything You Need for Smart Shopping
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Powered by cutting-edge AI technology to make your shopping decisions easier and smarter
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 px-8 py-4 rounded-2xl">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full border-2 border-white dark:border-gray-800"></div>
              <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
              <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white dark:border-gray-800"></div>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Join 10,000+ happy users
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Making smarter shopping decisions every day
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
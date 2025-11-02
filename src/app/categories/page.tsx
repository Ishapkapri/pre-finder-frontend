export default function CategoriesPage() {
  const categories = [
    { name: 'Electronics', icon: '📱', description: 'Smartphones, laptops, gadgets' },
    { name: 'Fashion', icon: '👕', description: 'Clothing, shoes, accessories' },
    { name: 'Home', icon: '🏠', description: 'Furniture, appliances, decor' },
    { name: 'Sports', icon: '⚽', description: 'Fitness, outdoor, equipment' },
    { name: 'Books', icon: '📚', description: 'Fiction, non-fiction, textbooks' },
    { name: 'Automotive', icon: '🚗', description: 'Cars, parts, accessories' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Product Categories</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div 
              key={category.name}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="text-4xl mb-4 text-center">{category.icon}</div>
              <h3 className="text-xl font-semibold text-center mb-2">{category.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center text-sm">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
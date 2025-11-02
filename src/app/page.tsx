import { SearchInterface } from '../components/search/SearchInterface'
import { Hero } from '../components/home/Hero'
import { Features } from '../components/home/Features'

export default function HomePage() {
  return (
    <div className="space-y-12">
      <Hero />
      <div className="container mx-auto px-4">
        <SearchInterface />
      </div>
      <Features />
    </div>
  )
}
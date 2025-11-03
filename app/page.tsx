import Navigation from "@/components/navigation"
import Carousel from "@/components/carousel"
import FeaturedCategories from "@/components/featured-categories"
import FeaturedProducts from "@/components/featured-products"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Carousel />
      <FeaturedCategories />
      <FeaturedProducts />
      <Footer />
    </main>
  )
}

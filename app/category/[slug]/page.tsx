import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CategoryFilters from "@/components/category-filters"
import CategoryProducts from "@/components/category-products"

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryName = params.slug.charAt(0).toUpperCase() + params.slug.slice(1)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-border">
        <p className="text-sm text-muted-foreground">
          <a href="/" className="hover:text-foreground transition-colors">
            Home
          </a>
          {" / "}
          <span className="text-foreground font-medium">{categoryName}</span>
        </p>
      </div>

      {/* Category Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-serif font-bold text-foreground mb-2">{categoryName}</h1>
        <p className="text-muted-foreground">
          Discover our exquisite collection of premium {categoryName.toLowerCase()}
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <CategoryFilters />
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <CategoryProducts />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

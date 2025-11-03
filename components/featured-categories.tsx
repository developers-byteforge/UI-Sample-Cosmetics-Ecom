export default function FeaturedCategories() {
  const categories = [
    {
      id: 1,
      name: "Necklaces",
      image: "/luxury-gold-necklace.jpg",
      count: "48 items",
    },
    {
      id: 2,
      name: "Rings",
      image: "/luxury-diamond-rings.jpg",
      count: "62 items",
    },
    {
      id: 3,
      name: "Earrings",
      image: "/luxury-pearl-earrings.jpg",
      count: "35 items",
    },
    {
      id: 4,
      name: "Bracelets",
      image: "/luxury-bracelet.jpg",
      count: "41 items",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-lg">Explore our curated collections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 h-64 bg-secondary">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-1">{category.name}</h3>
              <p className="text-sm text-muted-foreground">{category.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Emerald Elegance Necklace",
      price: "$2,450",
      image: "/luxury-emerald-necklace.jpg",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Diamond Solitaire Ring",
      price: "$3,890",
      image: "/luxury-diamond-ring.jpg",
      rating: 5,
    },
    {
      id: 3,
      name: "Pearl Drop Earrings",
      price: "$1,250",
      image: "/luxury-pearl-earrings.jpg",
      rating: 4.9,
    },
    {
      id: 4,
      name: "Gold Bangle Bracelet",
      price: "$1,890",
      image: "/luxury-gold-bracelet.jpg",
      rating: 4.7,
    },
    {
      id: 5,
      name: "Sapphire Statement Ring",
      price: "$2,750",
      image: "/luxury-sapphire-ring.jpg",
      rating: 4.9,
    },
    {
      id: 6,
      name: "Crystal Chandelier Earrings",
      price: "$1,450",
      image: "/luxury-crystal-earrings.jpg",
      rating: 4.8,
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Featured Products
          </h2>
          <p className="text-muted-foreground text-lg">Our most coveted pieces</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-background rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative overflow-hidden h-64 bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 bg-white/90 hover:bg-white text-foreground p-2 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-serif font-bold text-foreground mb-2">{product.name}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-primary" : "fill-muted"}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{product.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-primary">{product.price}</span>
                  <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

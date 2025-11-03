"use client"

import { useState } from "react"
import { Heart, Star } from "lucide-react"

export default function CategoryProducts() {
  const [sortBy, setSortBy] = useState("featured")
  const [wishlist, setWishlist] = useState<number[]>([])

  const products = [
    {
      id: 1,
      name: "Delicate Gold Chain Necklace",
      price: 189,
      rating: 4.8,
      reviews: 124,
      image: "/elegant-gold-chain-necklace.jpg",
    },
    {
      id: 2,
      name: "Pearl Pendant Necklace",
      price: 245,
      rating: 4.9,
      reviews: 89,
      image: "/luxury-pearl-pendant-necklace.jpg",
    },
    {
      id: 3,
      name: "Diamond Solitaire Necklace",
      price: 599,
      rating: 5.0,
      reviews: 156,
      image: "/diamond-solitaire-necklace.jpg",
    },
    {
      id: 4,
      name: "Rose Gold Layered Necklace",
      price: 279,
      rating: 4.7,
      reviews: 92,
      image: "/rose-gold-layered-necklace.jpg",
    },
    {
      id: 5,
      name: "Minimalist Silver Necklace",
      price: 129,
      rating: 4.6,
      reviews: 67,
      image: "/minimalist-silver-necklace.jpg",
    },
    {
      id: 6,
      name: "Statement Gemstone Necklace",
      price: 449,
      rating: 4.9,
      reviews: 103,
      image: "/statement-gemstone-necklace.jpg",
    },
    {
      id: 7,
      name: "Vintage Gold Locket Necklace",
      price: 329,
      rating: 4.8,
      reviews: 78,
      image: "/vintage-gold-locket-necklace.jpg",
    },
    {
      id: 8,
      name: "Elegant Choker Necklace",
      price: 199,
      rating: 4.7,
      reviews: 95,
      image: "/elegant-choker-necklace.jpg",
    },
  ]

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <div>
      {/* Sort Bar */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
        <p className="text-sm text-muted-foreground">Showing {products.length} products</p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-foreground">
            Sort by:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="group border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            {/* Product Image */}
            <div className="relative h-64 bg-secondary overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wishlist.includes(product.id) ? "fill-primary text-primary" : "text-foreground"
                  }`}
                />
              </button>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="font-serif font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-serif font-bold text-foreground">${product.price}</span>
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

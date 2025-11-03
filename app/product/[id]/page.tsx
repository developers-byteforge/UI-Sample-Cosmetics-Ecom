"use client"

import { useState } from "react"
import { Heart, Star, Truck, RotateCcw, Shield } from "lucide-react"
import Link from "next/link"

export default function ProductPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  // Sample product data - in a real app, this would come from a database
  const product = {
    id: params.id,
    name: "Emerald Elegance Necklace",
    price: 2450,
    originalPrice: 2950,
    rating: 4.8,
    reviews: 324,
    description:
      "A stunning piece of jewelry that combines timeless elegance with modern sophistication. This exquisite necklace features a carefully selected emerald stone set in 18K white gold with diamond accents.",
    details: [
      "Material: 18K White Gold",
      "Stone: Natural Emerald (2.5 carats)",
      "Accent Stones: VS1 Diamonds",
      "Chain Length: 16-18 inches (adjustable)",
      "Weight: 8.5 grams",
      "Certification: GIA Certified",
    ],
    images: [
      "/luxury-emerald-necklace.jpg",
      "/luxury-pearl-pendant-necklace.jpg",
      "/diamond-solitaire-necklace.jpg",
      "/rose-gold-layered-necklace.jpg",
    ],
    inStock: true,
    sku: "EME-NECK-001",
  }

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of ${product.name} to cart`)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/category/necklace" className="hover:text-foreground transition-colors">
            Necklaces
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative bg-secondary rounded-lg overflow-hidden h-96 lg:h-[500px]">
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? "fill-primary text-primary" : "text-foreground"}`} />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-serif font-bold text-foreground">${product.price.toLocaleString()}</span>
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
                <span className="text-sm font-semibold text-primary">
                  Save ${(product.originalPrice - product.price).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            <div className="border-t border-b border-border py-6">
              <h3 className="font-serif font-semibold text-foreground mb-4">Product Details</h3>
              <ul className="space-y-2">
                {product.details.map((detail, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <label htmlFor="quantity" className="font-medium text-foreground">
                  Quantity:
                </label>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-foreground hover:bg-secondary transition-colors"
                  >
                    −
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-l border-r border-border bg-background text-foreground focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-foreground hover:bg-secondary transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>

              {/* Stock Status */}
              <p className={`text-sm font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`}>
                {product.inStock ? "✓ In Stock" : "Out of Stock"}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="flex flex-col items-center gap-2 text-center">
                <Truck className="w-6 h-6 text-primary" />
                <p className="text-xs font-medium text-foreground">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $100</p>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <RotateCcw className="w-6 h-6 text-primary" />
                <p className="text-xs font-medium text-foreground">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">Hassle-free returns</p>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <Shield className="w-6 h-6 text-primary" />
                <p className="text-xs font-medium text-foreground">Certified</p>
                <p className="text-xs text-muted-foreground">GIA Certified</p>
              </div>
            </div>

            {/* SKU */}
            <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-20 pt-12 border-t border-border">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Link
                key={item}
                href={`/product/${item}`}
                className="group border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-secondary overflow-hidden">
                  <img
                    src={`/luxury-jewelry-product-.jpg?height=200&width=200&query=luxury jewelry product ${item}`}
                    alt={`Related product ${item}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif font-semibold text-foreground mb-2">Related Product {item}</h3>
                  <p className="text-lg font-serif font-bold text-foreground">$1,299</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

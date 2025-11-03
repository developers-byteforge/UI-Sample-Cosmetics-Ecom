"use client"

import { Star } from "lucide-react"

export default function ProductReviews() {
  const reviews = [
    {
      id: 1,
      author: "Sarah M.",
      rating: 5,
      date: "2 weeks ago",
      title: "Absolutely stunning!",
      content: "This necklace exceeded my expectations. The quality is impeccable and it arrived beautifully packaged.",
      verified: true,
    },
    {
      id: 2,
      author: "Jessica L.",
      rating: 4,
      date: "1 month ago",
      title: "Beautiful piece, great service",
      content: "Love the design and the customer service was excellent. Highly recommend!",
      verified: true,
    },
    {
      id: 3,
      author: "Emma R.",
      rating: 5,
      date: "1 month ago",
      title: "Perfect gift",
      content: "Bought this as a gift and the recipient loved it. Premium quality at a fair price.",
      verified: true,
    },
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-serif font-bold text-foreground">Customer Reviews</h3>

      {reviews.map((review) => (
        <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="font-semibold text-foreground">{review.author}</p>
              <p className="text-sm text-muted-foreground">{review.date}</p>
            </div>
            {review.verified && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified Purchase</span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-primary text-primary" : "text-border"}`} />
            ))}
          </div>

          <h4 className="font-semibold text-foreground mb-1">{review.title}</h4>
          <p className="text-muted-foreground">{review.content}</p>
        </div>
      ))}
    </div>
  )
}

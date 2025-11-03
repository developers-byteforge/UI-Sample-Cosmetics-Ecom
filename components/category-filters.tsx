"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function CategoryFilters() {
  const [expandedFilters, setExpandedFilters] = useState({
    price: true,
    category: true,
    color: true,
  })

  const toggleFilter = (filter: string) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filter]: !prev[filter],
    }))
  }

  const priceRanges = [
    { label: "Under $50", value: "0-50" },
    { label: "$50 - $100", value: "50-100" },
    { label: "$100 - $250", value: "100-250" },
    { label: "$250 - $500", value: "250-500" },
    { label: "Over $500", value: "500+" },
  ]

  const categories = ["Gold", "Silver", "Rose Gold", "Platinum", "Mixed Metals"]

  const colors = [
    { name: "Gold", hex: "#D4AF37" },
    { name: "Silver", hex: "#C0C0C0" },
    { name: "Rose Gold", hex: "#B76E79" },
    { name: "White", hex: "#F5F5F5" },
    { name: "Black", hex: "#1A1A1A" },
  ]

  return (
    <div className="space-y-6">
      {/* Price Filter */}
      <div className="border border-border rounded-lg p-4">
        <button onClick={() => toggleFilter("price")} className="flex items-center justify-between w-full mb-4">
          <h3 className="font-serif font-semibold text-foreground">Price Range</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedFilters.price ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedFilters.price && (
          <div className="space-y-3">
            {priceRanges.map((range) => (
              <label key={range.value} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
                <span className="text-sm text-foreground">{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Category Filter */}
      <div className="border border-border rounded-lg p-4">
        <button onClick={() => toggleFilter("category")} className="flex items-center justify-between w-full mb-4">
          <h3 className="font-serif font-semibold text-foreground">Material</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedFilters.category ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedFilters.category && (
          <div className="space-y-3">
            {categories.map((category) => (
              <label key={category} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
                <span className="text-sm text-foreground">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color Filter */}
      <div className="border border-border rounded-lg p-4">
        <button onClick={() => toggleFilter("color")} className="flex items-center justify-between w-full mb-4">
          <h3 className="font-serif font-semibold text-foreground">Color</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              expandedFilters.color ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedFilters.color && (
          <div className="space-y-3">
            {colors.map((color) => (
              <label key={color.name} className="flex items-center gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-border" style={{ backgroundColor: color.hex }} />
                  <span className="text-sm text-foreground">{color.name}</span>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters Button */}
      <button className="w-full py-2 px-4 border border-border rounded-lg text-sm font-medium text-foreground hover:bg-secondary transition-colors">
        Clear Filters
      </button>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Search, User, ShoppingCart, Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const categories = ["Necklaces", "Rings", "Earrings", "Bracelets", "Brooches"]

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-serif font-bold text-foreground tracking-wide">LUXE</h1>
          </div>

          {/* Desktop Categories */}
          <div className="hidden md:flex items-center gap-8">
            {categories.map((category) => (
              <a
                key={category}
                href="#"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {category}
              </a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            {/* Search */}
            <div className="hidden lg:flex items-center bg-secondary rounded-full px-4 py-2">
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none w-32"
              />
              <Search className="w-4 h-4 text-muted-foreground ml-2" />
            </div>

            {/* Profile */}
            <button className="p-2 hover:bg-secondary rounded-full transition-colors">
              <User className="w-5 h-5 text-foreground" />
            </button>

            {/* Cart */}
            <button className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors"
            >
              {isOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-4 pt-4">
              {categories.map((category) => (
                <a
                  key={category}
                  href="#"
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors px-4"
                >
                  {category}
                </a>
              ))}
              <div className="flex items-center bg-secondary rounded-full px-4 py-2 mx-4">
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none flex-1"
                />
                <Search className="w-4 h-4 text-muted-foreground ml-2" />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

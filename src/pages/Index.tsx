import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Premium Cotton T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      category: "Women",
      rating: 4.5,
      reviews: 128,
      isNew: true,
      isSale: true
    },
    {
      id: 2,
      name: "Casual Denim Jacket",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
      category: "Men",
      rating: 4.2,
      reviews: 89,
      isNew: false,
      isSale: false
    },
    {
      id: 3,
      name: "Elegant Summer Dress",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
      category: "Women",
      rating: 4.8,
      reviews: 203,
      isNew: false,
      isSale: true
    },
    {
      id: 4,
      name: "Classic Polo Shirt",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
      category: "Men",
      rating: 4.3,
      reviews: 156,
      isNew: true,
      isSale: false
    },
    {
      id: 5,
      name: "Cozy Knit Sweater",
      price: 69.99,
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
      category: "Women",
      rating: 4.6,
      reviews: 174,
      isNew: false,
      isSale: false
    },
    {
      id: 6,
      name: "Smart Casual Blazer",
      price: 149.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      category: "Men",
      rating: 4.4,
      reviews: 92,
      isNew: false,
      isSale: true
    }
  ];

  const categories = ["Women", "Men"];
  
  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
          <p className="text-muted-foreground">Discover our curated selection of premium clothing</p>
        </div>
        
        <CategoryFilter 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <ProductGrid products={filteredProducts} />
      </main>
    </div>
  );
};

export default Index;

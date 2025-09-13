'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Calendar, User, Tag, ArrowRight, Filter } from 'lucide-react';
import Link from 'next/link';

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "Maximizing Your Property's Rental Income in Cape Town",
    excerpt: "Discover proven strategies to increase your property&apos;s earning potential in Cape Town&apos;s competitive short-term rental market.",
    content: "Cape Town&apos;s property market offers incredible opportunities for property owners looking to maximize their rental income. With the right strategies and local market knowledge, you can significantly increase your property&apos;s earning potential...",
    author: "Sarah Johnson",
    date: "2024-01-15",
    category: "Property Management",
    tags: ["Rental Income", "Cape Town", "Strategy"],
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
    readTime: "5 min read",
    featured: true
  },
  {
    id: 2,
    title: "The Complete Guide to Short-term vs Long-term Rentals",
    excerpt: "Compare the pros and cons of short-term and long-term rental strategies to find what works best for your property.",
    content: "When it comes to property investment, choosing between short-term and long-term rentals can significantly impact your returns. Each approach has its unique advantages and challenges...",
    author: "Michael Chen",
    date: "2024-01-10",
    category: "Investment Strategy",
    tags: ["Short-term", "Long-term", "Comparison"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
    readTime: "8 min read",
    featured: false
  },
  {
    id: 3,
    title: "Cape Town Property Market Trends 2024",
    excerpt: "Stay ahead of the curve with our comprehensive analysis of Cape Town&apos;s property market trends for 2024.",
    content: "The Cape Town property market continues to evolve, with new trends emerging that property investors need to understand. From changing guest preferences to regulatory updates...",
    author: "Emma Thompson",
    date: "2024-01-05",
    category: "Market Analysis",
    tags: ["Market Trends", "2024", "Cape Town"],
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop",
    readTime: "6 min read",
    featured: true
  },
  {
    id: 4,
    title: "Essential Property Management Tips for New Investors",
    excerpt: "New to property investment? Learn the essential tips and tricks for successful property management in Cape Town.",
    content: "Starting your journey as a property investor can be overwhelming, but with the right guidance, you can set yourself up for success. Here are the essential tips every new investor should know...",
    author: "David Williams",
    date: "2023-12-28",
    category: "Property Management",
    tags: ["New Investors", "Tips", "Guide"],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
    readTime: "7 min read",
    featured: false
  },
  {
    id: 5,
    title: "How to Prepare Your Property for Peak Season",
    excerpt: "Get your property ready for Cape Town&apos;s peak tourist season with our comprehensive preparation guide.",
    content: "Cape Town&apos;s peak season brings increased demand and higher rates, but it also requires careful preparation. From maintenance checks to guest experience enhancements...",
    author: "Lisa Rodriguez",
    date: "2023-12-20",
    category: "Seasonal Tips",
    tags: ["Peak Season", "Preparation", "Tourism"],
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
    readTime: "4 min read",
    featured: false
  },
  {
    id: 6,
    title: "Understanding Cape Town&apos;s Short-term Rental Regulations",
    excerpt: "Navigate the complex world of short-term rental regulations in Cape Town with our comprehensive guide.",
    content: "Short-term rental regulations in Cape Town can be complex and ever-changing. Understanding these regulations is crucial for legal compliance and avoiding penalties...",
    author: "James Wilson",
    date: "2023-12-15",
    category: "Legal & Compliance",
    tags: ["Regulations", "Legal", "Compliance"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
    readTime: "9 min read",
    featured: false
  }
];

const categories = [
  "All Categories",
  "Property Management",
  "Investment Strategy", 
  "Market Analysis",
  "Seasonal Tips",
  "Legal & Compliance"
];

export default function InsightsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let filtered = blogPosts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    setFilteredPosts(filtered);
  }, [searchTerm, selectedCategory]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
                Property Management Insights
              </h1>
              <p className="max-w-3xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
                Stay informed with the latest trends, tips, and strategies for successful property management in Cape Town.
              </p>
            </div>

            {/* Search and Filter Section */}
            <div className="max-w-4xl mx-auto animate-fade-in-up animate-stagger-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      onClick={() => setShowFilters(!showFilters)}
                      className="md:hidden"
                    >
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="w-full py-12 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
              <h2 className="text-3xl font-bold mb-8 text-gray-900">Featured Articles</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {featuredPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-4 h-4" />
                          {post.readTime}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-gray-900">{post.title}</h3>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href={`/insights/${post.id}`}>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className="w-full py-12 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                {searchTerm || selectedCategory !== 'All Categories' ? 'Search Results' : 'All Articles'}
              </h2>
              <p className="text-gray-600">{filteredPosts.length} articles found</p>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No articles found matching your criteria.</p>
                <Button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All Categories');
                  }}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {regularPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.date)}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold mb-3 text-gray-900">{post.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href={`/insights/${post.id}`}>
                        <Button variant="outline" className="w-full">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
} 

'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  TrendingUp, 
  FileText, 
  Calendar, 
  ArrowRight,
  Clock,
  User,
  Tag,
  ExternalLink
} from 'lucide-react';

const featuredArticle = {
  title: "2025 Cape Town Tenancy Law Changes: What Property Owners Need to Know",
  excerpt: "Stay ahead of the latest tenancy law changes affecting Cape Town property owners. Learn about new regulations, compliance requirements, and how to protect your investment.",
  image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=400&fit=crop",
  author: "Sarah Mitchell",
  date: "2024-12-15",
  readTime: "8 min read",
  category: "Legal Updates",
  tags: ["Tenancy Law", "Compliance", "Property Investment", "Cape Town"],
  slug: "2025-cape-town-tenancy-law-changes"
};

const blogPosts = [
  {
    title: "Maximizing Rental Income in Cape Town's Atlantic Seaboard",
    excerpt: "Discover proven strategies to increase your rental income by up to 30% in Cape Town's most sought-after locations.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop",
    author: "Michael Rodriguez",
    date: "2024-12-10",
    readTime: "6 min read",
    category: "Revenue Optimization",
    tags: ["Rental Income", "Atlantic Seaboard", "Pricing Strategy"],
    slug: "maximizing-rental-income-atlantic-seaboard"
  },
  {
    title: "Load Shedding Solutions for Cape Town Property Owners",
    excerpt: "Protect your rental income during power outages with our comprehensive guide to backup power solutions.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop",
    author: "David Chen",
    date: "2024-12-05",
    readTime: "5 min read",
    category: "Property Maintenance",
    tags: ["Load Shedding", "Backup Power", "Property Maintenance"],
    slug: "load-shedding-solutions-cape-town"
  },
  {
    title: "Tenant Screening: The 10-Point Checklist Every Landlord Needs",
    excerpt: "Learn our proven tenant screening process that has resulted in 98.7% occupancy rates and zero problematic tenants.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
    author: "Jennifer Williams",
    date: "2024-11-28",
    readTime: "7 min read",
    category: "Tenant Management",
    tags: ["Tenant Screening", "Risk Management", "Property Investment"],
    slug: "tenant-screening-10-point-checklist"
  },
  {
    title: "Cape Town Property Investment: 2024 Market Analysis",
    excerpt: "Comprehensive analysis of Cape Town's property market trends, investment opportunities, and future outlook.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop",
    author: "Sarah Mitchell",
    date: "2024-11-20",
    readTime: "10 min read",
    category: "Market Analysis",
    tags: ["Market Analysis", "Investment Strategy", "Cape Town Market"],
    slug: "cape-town-property-investment-2024-analysis"
  },
  {
    title: "Short-term vs Long-term Rentals: Which is Right for Your Property?",
    excerpt: "Compare the pros and cons of different rental strategies to maximize your property's earning potential.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop",
    author: "Michael Rodriguez",
    date: "2024-11-15",
    readTime: "6 min read",
    category: "Rental Strategy",
    tags: ["Short-term Rentals", "Long-term Rentals", "Strategy"],
    slug: "short-term-vs-long-term-rentals-comparison"
  },
  {
    title: "Property Maintenance: Preventing Costly Repairs",
    excerpt: "Proactive maintenance strategies that save you thousands in emergency repairs while maintaining property value.",
    image: "https://images.unsplash.com/photo-1581578731548-c6a0c3f2f4c4?w=400&h=250&fit=crop",
    author: "David Chen",
    date: "2024-11-10",
    readTime: "5 min read",
    category: "Property Maintenance",
    tags: ["Maintenance", "Cost Savings", "Property Value"],
    slug: "property-maintenance-preventing-costly-repairs"
  }
];

const categories = [
  { name: "Market Analysis", count: 12, color: "bg-blue-100 text-blue-800" },
  { name: "Legal Updates", count: 8, color: "bg-red-100 text-red-800" },
  { name: "Revenue Optimization", count: 15, color: "bg-green-100 text-green-800" },
  { name: "Tenant Management", count: 10, color: "bg-purple-100 text-purple-800" },
  { name: "Property Maintenance", count: 7, color: "bg-orange-100 text-orange-800" },
  { name: "Investment Strategy", count: 9, color: "bg-cyan-100 text-cyan-800" }
];

const popularTags = [
  "Cape Town Market", "Rental Income", "Tenant Screening", "Property Investment",
  "Load Shedding", "Legal Compliance", "Revenue Optimization", "Maintenance",
  "Short-term Rentals", "Market Trends", "Investment Strategy", "Property Value"
];

export default function ResourceHubSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Property Investment Resource Hub
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with expert insights, market analysis, and practical tips to maximize your Cape Town property investment returns.
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h3>
          <Card className="overflow-hidden shadow-xl border-0 group hover:shadow-2xl transition-all duration-300">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">Latest</Badge>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-4">
                  <Badge className={categories.find(c => c.name === featuredArticle.category)?.color}>
                    {featuredArticle.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {featuredArticle.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {featuredArticle.readTime}
                  </div>
                </div>
                
                <h4 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {featuredArticle.title}
                </h4>
                
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredArticle.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{featuredArticle.author}</p>
                      <p className="text-sm text-gray-500">Property Investment Expert</p>
                    </div>
                  </div>
                  <Link href={`/insights/${featuredArticle.slug}`}>
                    <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-full">
                      Read Full Article
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Blog Posts Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Latest Insights</h3>
            <Link href="/insights">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                View All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={categories.find(c => c.name === post.category)?.color}>
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {post.title}
                  </h4>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{post.author}</span>
                    </div>
                    <Link href={`/insights/${post.slug}`}>
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        Read More
                        <ExternalLink className="ml-1 w-3 h-3" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Categories and Tags */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Categories */}
          <Card className="p-6 shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center text-xl font-bold text-gray-900">
                <BookOpen className="w-6 h-6 mr-2 text-blue-600" />
                Browse by Category
              </CardTitle>
              <CardDescription>
                Find articles organized by topic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category, index) => (
                  <Link key={index} href={`/insights/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
                      <span className="font-medium text-gray-700">{category.name}</span>
                      <Badge className={category.color}>{category.count}</Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Popular Tags */}
          <Card className="p-6 shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center text-xl font-bold text-gray-900">
                <Tag className="w-6 h-6 mr-2 text-blue-600" />
                Popular Tags
              </CardTitle>
              <CardDescription>
                Explore trending topics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag, index) => (
                  <Link key={index} href={`/insights/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Badge 
                      variant="outline" 
                      className="hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors duration-200 cursor-pointer"
                    >
                      {tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Newsletter Signup */}
        <Card className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-2xl border-0">
          <CardContent className="p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Stay Ahead of the Market</h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get weekly insights, market updates, and exclusive tips delivered to your inbox. 
              Join 2,000+ property owners who trust our expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold"
              >
                Subscribe
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-white/70 mt-4">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}


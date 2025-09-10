'use client';

import React from 'react';
import Header from '../../../components/header';
import Footer from '../../../components/footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, Tag, Share2, Bookmark, Clock } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Sample blog posts data (same as main page)
const blogPosts = [
  {
    id: 1,
    title: "Maximizing Your Property's Rental Income in Cape Town",
    excerpt: "Discover proven strategies to increase your property's earning potential in Cape Town's competitive short-term rental market.",
    content: `
      <p>Cape Town's property market offers incredible opportunities for property owners looking to maximize their rental income. With the right strategies and local market knowledge, you can significantly increase your property's earning potential.</p>
      
      <h2>Understanding the Cape Town Market</h2>
      <p>Cape Town's unique position as a global tourist destination creates a dynamic short-term rental market. The city experiences distinct peak seasons, with December to March being the busiest period. Understanding these patterns is crucial for maximizing your returns.</p>
      
      <h2>Strategic Pricing Strategies</h2>
      <p>Dynamic pricing is essential in Cape Town's competitive market. Consider these factors when setting your rates:</p>
      <ul>
        <li>Seasonal demand fluctuations</li>
        <li>Local events and festivals</li>
        <li>Competitor pricing analysis</li>
        <li>Property location and amenities</li>
      </ul>
      
      <h2>Optimizing Your Property Listing</h2>
      <p>Your property listing is your first impression on potential guests. Here's how to make it stand out:</p>
      <ul>
        <li>High-quality professional photography</li>
        <li>Compelling property descriptions</li>
        <li>Highlight unique features and amenities</li>
        <li>Include local area information</li>
      </ul>
      
      <h2>Leveraging Multiple Platforms</h2>
      <p>Don't limit yourself to just one booking platform. Cape Town's diverse tourist market means guests use various platforms:</p>
      <ul>
        <li>Airbnb for international travelers</li>
        <li>Booking.com for broader reach</li>
        <li>Local platforms for domestic tourists</li>
        <li>Direct bookings for repeat guests</li>
      </ul>
      
      <h2>Guest Experience Optimization</h2>
      <p>Exceptional guest experiences lead to higher ratings, repeat bookings, and increased revenue. Focus on:</p>
      <ul>
        <li>Prompt communication and support</li>
        <li>Clean, well-maintained properties</li>
        <li>Local recommendations and insights</li>
        <li>Personalized touches and amenities</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Maximizing rental income in Cape Town requires a combination of market knowledge, strategic pricing, and exceptional guest service. By implementing these strategies, you can significantly increase your property's earning potential while building a sustainable rental business.</p>
    `,
    author: "Sarah Johnson",
    date: "2024-01-15",
    category: "Property Management",
    tags: ["Rental Income", "Cape Town", "Strategy"],
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=500&fit=crop",
    readTime: "5 min read",
    featured: true
  },
  {
    id: 2,
    title: "The Complete Guide to Short-term vs Long-term Rentals",
    excerpt: "Compare the pros and cons of short-term and long-term rental strategies to find what works best for your property.",
    content: `
      <p>When it comes to property investment, choosing between short-term and long-term rentals can significantly impact your returns. Each approach has its unique advantages and challenges.</p>
      
      <h2>Short-term Rentals: Pros and Cons</h2>
      <h3>Advantages:</h3>
      <ul>
        <li>Higher potential returns per night</li>
        <li>Flexibility in pricing and availability</li>
        <li>Ability to use the property personally</li>
        <li>Dynamic pricing based on demand</li>
      </ul>
      
      <h3>Challenges:</h3>
      <ul>
        <li>Higher management overhead</li>
        <li>Seasonal fluctuations</li>
        <li>More intensive guest communication</li>
        <li>Regulatory compliance requirements</li>
      </ul>
      
      <h2>Long-term Rentals: Pros and Cons</h2>
      <h3>Advantages:</h3>
      <ul>
        <li>Stable, predictable income</li>
        <li>Lower management requirements</li>
        <li>Less wear and tear on property</li>
        <li>Simpler regulatory compliance</li>
      </ul>
      
      <h3>Challenges:</h3>
      <ul>
        <li>Lower potential returns</li>
        <li>Less flexibility in pricing</li>
        <li>Longer vacancy periods</li>
        <li>Limited personal use</li>
      </ul>
      
      <h2>Making the Right Choice</h2>
      <p>Consider these factors when choosing your rental strategy:</p>
      <ul>
        <li>Property location and market demand</li>
        <li>Your time availability for management</li>
        <li>Financial goals and risk tolerance</li>
        <li>Local regulations and restrictions</li>
      </ul>
    `,
    author: "Michael Chen",
    date: "2024-01-10",
    category: "Investment Strategy",
    tags: ["Short-term", "Long-term", "Comparison"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop",
    readTime: "8 min read",
    featured: false
  },
  {
    id: 3,
    title: "Cape Town Property Market Trends 2024",
    excerpt: "Stay ahead of the curve with our comprehensive analysis of Cape Town's property market trends for 2024.",
    content: `
      <p>The Cape Town property market continues to evolve, with new trends emerging that property investors need to understand. From changing guest preferences to regulatory updates, staying informed is crucial for success.</p>
      
      <h2>Emerging Market Trends</h2>
      <p>2024 brings several key trends that will shape the Cape Town property market:</p>
      
      <h3>1. Sustainable Tourism</h3>
      <p>Guests are increasingly seeking eco-friendly accommodations with sustainable features and practices.</p>
      
      <h3>2. Digital Nomad Boom</h3>
      <p>Cape Town's appeal to remote workers continues to grow, creating demand for longer-term flexible rentals.</p>
      
      <h3>3. Local Experience Focus</h3>
      <p>Travelers want authentic local experiences, not just accommodation.</p>
      
      <h2>Regulatory Changes</h2>
      <p>Stay informed about these important regulatory updates:</p>
      <ul>
        <li>Updated short-term rental regulations</li>
        <li>New safety and compliance requirements</li>
        <li>Tax implications for property owners</li>
      </ul>
      
      <h2>Technology Integration</h2>
      <p>Smart home features and contactless check-ins are becoming standard expectations for guests.</p>
    `,
    author: "Emma Thompson",
    date: "2024-01-05",
    category: "Market Analysis",
    tags: ["Market Trends", "2024", "Cape Town"],
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=500&fit=crop",
    readTime: "6 min read",
    featured: true
  }
];

export default function BlogPostPage() {
  const params = useParams();
  const postId = parseInt(params.id as string);
  const post = blogPosts.find(p => p.id === postId);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!post) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-white">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-6">The article you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/insights">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Back to Insights
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* Article Header */}
        <section className="w-full py-12 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <Link href="/insights" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Insights
              </Link>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  {post.featured && (
                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="p-8">
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      {post.category}
                    </div>
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{post.title}</h1>
                  <p className="text-lg text-gray-600 mb-6">{post.excerpt}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bookmark className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="w-full py-12 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <article className="prose prose-lg max-w-none">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </article>
              
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Written by</p>
                    <p className="font-semibold text-gray-900">{post.author}</p>
                  </div>
                  <Link href="/insights">
                    <Button variant="outline">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Insights
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
} 
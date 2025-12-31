import React, { useState } from 'react';
import { Newspaper, Clock, TrendingUp, Search, Calendar, ChevronRight, Share2, Bookmark } from 'lucide-react';
import { cn } from '../lib/utils';

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  trending?: boolean;
}

export interface NewsProps {
  items?: NewsItem[];
  title?: string;
  className?: string;
}

const DEFAULT_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'The Future of Web Development: What to Expect in 2024',
    excerpt: 'As we move further into the decade, new technologies are emerging that will reshape how we build and interact with the web.',
    category: 'Technology',
    author: 'Alex Rivera',
    date: 'Oct 24, 2023',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    trending: true,
  },
  {
    id: '2',
    title: 'Sustainable Architecture: Building for a Greener Tomorrow',
    excerpt: 'Architects are increasingly turning to eco-friendly materials and energy-efficient designs to combat climate change.',
    category: 'Design',
    author: 'Sarah Chen',
    date: 'Oct 23, 2023',
    readTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1518005020251-582c7b824653?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Exploring the Hidden Gems of Southeast Asia',
    excerpt: 'From pristine beaches to mountain retreats, discover the lesser-known destinations that offer authentic experiences.',
    category: 'Travel',
    author: 'Marcus Thorne',
    date: 'Oct 22, 2023',
    readTime: '12 min read',
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'The Rise of Remote Work: A Cultural Shift',
    excerpt: 'Companies worldwide are rethinking their office spaces and work-life balance in the wake of the global shift to remote work.',
    category: 'Business',
    author: 'Elena Gomez',
    date: 'Oct 21, 2023',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1573163231162-83526283ff5a?auto=format&fit=crop&q=80&w=800',
  },
];

export function News({ items = DEFAULT_NEWS, title = "Latest News", className }: NewsProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...new Set(items.map(item => item.category))];

  const filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={cn("flex flex-col h-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100", className)}>
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          </div>
          
          <div className="relative group max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-900 border-transparent focus:bg-white dark:focus:bg-zinc-800 border focus:border-blue-500 rounded-full text-sm outline-none transition-all"
            />
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="px-4 py-4 md:px-8 border-b border-zinc-100 dark:border-zinc-900 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                activeCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <article 
                  key={item.id}
                  className={cn(
                    "group flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300",
                    index === 0 && activeCategory === 'All' && !searchQuery ? "md:col-span-2 lg:flex-row" : ""
                  )}
                >
                  <div className={cn(
                    "relative overflow-hidden aspect-video",
                    index === 0 && activeCategory === 'All' && !searchQuery ? "lg:aspect-auto lg:w-1/2" : ""
                  )}>
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.trending && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                        <TrendingUp className="w-3 h-3" />
                        Trending
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="w-1 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
                      <span className="text-xs text-zinc-500">{item.readTime}</span>
                    </div>
                    
                    <h3 className={cn(
                      "font-bold leading-tight group-hover:text-blue-600 transition-colors mb-3",
                      index === 0 && activeCategory === 'All' && !searchQuery ? "text-2xl md:text-3xl" : "text-xl"
                    )}>
                      {item.title}
                    </h3>
                    
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-3 mb-6">
                      {item.excerpt}
                    </p>
                    
                    <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-xs">
                          {item.author[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">{item.author}</span>
                          <span className="text-xs text-zinc-500">{item.date}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-full mb-4">
                <Search className="w-10 h-10 text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">No results found</h3>
              <p className="text-zinc-500 max-w-xs">
                We couldn't find any articles matching "{searchQuery}" in {activeCategory}.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

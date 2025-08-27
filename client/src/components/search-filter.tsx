import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import type { Product } from '@shared/schema';

interface SearchFilterProps {
  products: Product[];
  onFilteredProducts: (filtered: Product[]) => void;
}

export function SearchFilter({ products, onFilteredProducts }: SearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  // Get unique categories (if categories exist in the future)
  const categories: string[] = [];

  const filterProducts = (search: string, category: string, price: string) => {
    let filtered = [...products];

    // Search filter
    if (search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter (skip for now since no categories)
    if (category !== 'all') {
      // filtered = filtered.filter(product => product.category === category);
    }

    // Price filter
    if (price !== 'all') {
      switch (price) {
        case 'under-100':
          filtered = filtered.filter(product => parseFloat(product.price) < 100);
          break;
        case '100-300':
          filtered = filtered.filter(product => parseFloat(product.price) >= 100 && parseFloat(product.price) <= 300);
          break;
        case '300-500':
          filtered = filtered.filter(product => parseFloat(product.price) >= 300 && parseFloat(product.price) <= 500);
          break;
        case 'over-500':
          filtered = filtered.filter(product => parseFloat(product.price) > 500);
          break;
      }
    }

    onFilteredProducts(filtered);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    filterProducts(value, selectedCategory, priceRange);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    filterProducts(searchTerm, value, priceRange);
  };

  const handlePriceChange = (value: string) => {
    setPriceRange(value);
    filterProducts(searchTerm, selectedCategory, value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceRange('all');
    onFilteredProducts(products);
  };

  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || priceRange !== 'all';

  return (
    <div className="space-y-4 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
            data-testid="product-search"
          />
        </div>

        {/* Category Filter - Hidden for now */}
        {categories.length > 0 && (
          <Select value={selectedCategory} onValueChange={handleCategoryChange}>
            <SelectTrigger className="w-full md:w-48" data-testid="category-filter">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* Price Filter */}
        <Select value={priceRange} onValueChange={handlePriceChange}>
          <SelectTrigger className="w-full md:w-48" data-testid="price-filter">
            <SelectValue placeholder="All Prices" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Prices</SelectItem>
            <SelectItem value="under-100">Under 100 SEK</SelectItem>
            <SelectItem value="100-300">100-300 SEK</SelectItem>
            <SelectItem value="300-500">300-500 SEK</SelectItem>
            <SelectItem value="over-500">Over 500 SEK</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          {searchTerm && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Search: "{searchTerm}"
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handleSearchChange('')}
              />
            </Badge>
          )}
          {selectedCategory !== 'all' && categories.length > 0 && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Category: {selectedCategory}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handleCategoryChange('all')}
              />
            </Badge>
          )}
          {priceRange !== 'all' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Price: {priceRange.replace('-', ' - ')} SEK
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handlePriceChange('all')}
              />
            </Badge>
          )}
          <button
            onClick={clearFilters}
            className="text-sm text-rewd-red hover:underline"
            data-testid="clear-filters"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
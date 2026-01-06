import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { useBooks } from '@/context/BookContext';
import BookCard from '@/components/BookCard';
import BookFilter from '@/components/BookFilter';
import RecommendedBooks from '@/components/RecommendedBooks';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Index: React.FC = () => {
  const { books } = useBooks();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [sortBy, setSortBy] = useState('newest');

  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((book) => book.category === selectedCategory);
    }

    // Price filter
    result = result.filter(
      (book) => book.price >= priceRange[0] && book.price <= priceRange[1]
    );

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'bestseller':
        result.sort((a, b) => (b.originalPrice ? 1 : 0) - (a.originalPrice ? 1 : 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => b.publishedYear - a.publishedYear);
        break;
    }

    return result;
  }, [books, searchQuery, selectedCategory, priceRange, sortBy]);

  const bestSellers = useMemo(() => {
    return [...books]
      .filter((book) => book.originalPrice)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }, [books]);

  const FilterSidebar = (
    <BookFilter
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      priceRange={priceRange}
      onPriceRangeChange={setPriceRange}
      sortBy={sortBy}
      onSortChange={setSortBy}
    />
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary to-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="animate-fade-in mb-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Khám Phá Thế Giới
              <span className="block text-primary">Qua Từng Trang Sách</span>
            </h1>
            <p className="animate-slide-up text-lg text-muted-foreground md:text-xl" style={{ animationDelay: '200ms' }}>
              Hàng ngàn đầu sách hay đang chờ bạn. Miễn phí vận chuyển cho đơn hàng từ
              300.000đ.
            </p>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -bottom-1 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Search Results Header */}
        {searchQuery && (
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold">
              Kết quả tìm kiếm cho "{searchQuery}"
            </h2>
            <p className="text-muted-foreground">
              Tìm thấy {filteredBooks.length} kết quả
            </p>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            {FilterSidebar}
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filter Button */}
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <p className="text-muted-foreground">
                {filteredBooks.length} sản phẩm
              </p>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Bộ lọc
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <div className="pt-6">{FilterSidebar}</div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Book Grid */}
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <BookCard book={book} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="mb-2 text-lg font-medium">Không tìm thấy sách</p>
                <p className="text-muted-foreground">
                  Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                </p>
              </div>
            )}
          </main>
        </div>

        {/* Recommended Section */}
        {!searchQuery && (
          <RecommendedBooks books={bestSellers} title="Sách Bán Chạy" />
        )}
      </div>
    </div>
  );
};

export default Index;

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Minus, Plus, BookOpen } from 'lucide-react';
import { useBooks } from '@/context/BookContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import RecommendedBooks from '@/components/RecommendedBooks';

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { books, getBookById } = useBooks();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const book = getBookById(id || '');

  if (!book) {
    return (
      <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center px-4">
        <BookOpen className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 font-serif text-2xl font-bold">Không tìm thấy sách</h1>
        <p className="mb-4 text-muted-foreground">Sách bạn đang tìm không tồn tại.</p>
        <Button onClick={() => navigate('/')}>Quay lại trang chủ</Button>
      </div>
    );
  }

  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  const relatedBooks = books.filter(
    (b) => b.category === book.category && b.id !== book.id
  );

  const handleAddToCart = () => {
    addToCart(book, quantity);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Book Cover */}
          <div className="animate-fade-in">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary shadow-soft">
              <img
                src={book.coverImage}
                alt={book.title}
                className="h-full w-full object-cover"
              />
              {discount > 0 && (
                <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                  -{discount}%
                </Badge>
              )}
            </div>
          </div>

          {/* Book Details */}
          <div className="animate-slide-up">
            <Badge variant="outline" className="mb-3">
              {book.category}
            </Badge>
            
            <h1 className="mb-2 font-serif text-3xl font-bold md:text-4xl">
              {book.title}
            </h1>
            
            <p className="mb-4 text-lg text-muted-foreground">
              Tác giả: <span className="font-medium text-foreground">{book.author}</span>
            </p>

            <div className="mb-4 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(book.rating)
                        ? 'fill-accent text-accent'
                        : 'text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium">{book.rating}</span>
              <span className="text-muted-foreground">• {book.stock} cuốn có sẵn</span>
            </div>

            <div className="mb-6 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-primary">
                {formatPrice(book.price)}
              </span>
              {book.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(book.originalPrice)}
                </span>
              )}
            </div>

            <Separator className="my-6" />

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Số lượng</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-md border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.min(book.stock, quantity + 1))}
                    disabled={quantity >= book.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  (Tối đa {book.stock} cuốn)
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              className="w-full gap-2 sm:w-auto"
              onClick={handleAddToCart}
              disabled={book.stock === 0}
            >
              <ShoppingCart className="h-5 w-5" />
              {book.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ hàng'}
            </Button>

            <Separator className="my-6" />

            {/* Book Info */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-semibold">Thông tin sách</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Năm xuất bản:</span>
                  <span className="ml-2 font-medium">{book.publishedYear}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Số trang:</span>
                  <span className="ml-2 font-medium">{book.pages}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">ISBN:</span>
                  <span className="ml-2 font-medium">{book.isbn}</span>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Description */}
            <div>
              <h3 className="mb-3 font-serif text-xl font-semibold">Mô tả</h3>
              <p className="leading-relaxed text-muted-foreground">{book.description}</p>
            </div>
          </div>
        </div>

        {/* Related Books */}
        <RecommendedBooks
          books={relatedBooks}
          currentBookId={book.id}
          title="Sách cùng thể loại"
        />
      </div>
    </div>
  );
};

export default BookDetail;

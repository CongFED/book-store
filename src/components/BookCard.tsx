import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Book } from '@/types/book';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';

interface BookCardProps {
  book: Book;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { addToCart } = useCart();
  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-hover animate-fade-in">
      <Link to={`/book/${book.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
          <img
            src={book.coverImage}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground">
              -{discount}%
            </Badge>
          )}
          {book.stock < 10 && book.stock > 0 && (
            <Badge variant="secondary" className="absolute right-2 top-2">
              Còn {book.stock}
            </Badge>
          )}
        </div>
      </Link>
      
      <CardContent className="p-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {book.category}
        </Badge>
        
        <Link to={`/book/${book.id}`}>
          <h3 className="mb-1 line-clamp-2 font-serif text-lg font-semibold text-foreground transition-colors hover:text-primary">
            {book.title}
          </h3>
        </Link>
        
        <p className="mb-2 text-sm text-muted-foreground">{book.author}</p>
        
        <div className="mb-3 flex items-center gap-1">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="text-sm font-medium">{book.rating}</span>
        </div>
        
        <div className="mb-3 flex items-baseline gap-2">
          <span className="font-serif text-xl font-bold text-primary">
            {formatPrice(book.price)}
          </span>
          {book.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(book.originalPrice)}
            </span>
          )}
        </div>
        
        <Button
          onClick={() => addToCart(book)}
          className="w-full gap-2"
          disabled={book.stock === 0}
        >
          <ShoppingCart className="h-4 w-4" />
          {book.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default BookCard;

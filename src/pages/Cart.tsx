import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useBooks } from '@/context/BookContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import RecommendedBooks from '@/components/RecommendedBooks';

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalAmount } = useCart();
  const { books } = useBooks();
  const navigate = useNavigate();

  const shippingFee = totalAmount >= 300000 ? 0 : 30000;
  const finalTotal = totalAmount + shippingFee;

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center px-4">
        <ShoppingCart className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 font-serif text-2xl font-bold">Giỏ hàng trống</h1>
        <p className="mb-4 text-muted-foreground">
          Bạn chưa có sản phẩm nào trong giỏ hàng.
        </p>
        <Button asChild>
          <Link to="/">Tiếp tục mua sắm</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 font-serif text-3xl font-bold">Giỏ hàng của bạn</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item, index) => (
                <Card
                  key={item.book.id}
                  className="animate-slide-up overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Book Cover */}
                      <Link to={`/book/${item.book.id}`} className="shrink-0">
                        <img
                          src={item.book.coverImage}
                          alt={item.book.title}
                          className="h-28 w-20 rounded object-cover transition-opacity hover:opacity-80"
                        />
                      </Link>

                      {/* Book Info */}
                      <div className="flex flex-1 flex-col">
                        <Link
                          to={`/book/${item.book.id}`}
                          className="font-serif text-lg font-semibold transition-colors hover:text-primary"
                        >
                          {item.book.title}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {item.book.author}
                        </p>
                        <div className="mt-1 text-lg font-bold text-primary">
                          {formatPrice(item.book.price)}
                        </div>

                        {/* Quantity & Remove */}
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-md border border-border">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateQuantity(
                                  item.book.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-10 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                updateQuantity(
                                  item.book.id,
                                  Math.min(item.book.stock, item.quantity + 1)
                                )
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => removeFromCart(item.book.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="mb-4 font-serif text-xl font-bold">
                  Tóm tắt đơn hàng
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tạm tính</span>
                    <span className="font-medium">{formatPrice(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phí vận chuyển</span>
                    <span className="font-medium">
                      {shippingFee === 0 ? (
                        <span className="text-green-600">Miễn phí</span>
                      ) : (
                        formatPrice(shippingFee)
                      )}
                    </span>
                  </div>
                  {shippingFee > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Miễn phí vận chuyển cho đơn hàng từ 300.000đ
                    </p>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="mb-6 flex justify-between text-lg font-bold">
                  <span>Tổng cộng</span>
                  <span className="text-primary">{formatPrice(finalTotal)}</span>
                </div>

                <Button
                  className="w-full gap-2"
                  size="lg"
                  onClick={() => navigate('/checkout')}
                >
                  Tiến hành thanh toán
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <Button variant="outline" className="mt-3 w-full" asChild>
                  <Link to="/">Tiếp tục mua sắm</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommended Books */}
        <RecommendedBooks
          books={books.filter((b) => !items.find((i) => i.book.id === b.id))}
          title="Có thể bạn cũng thích"
        />
      </div>
    </div>
  );
};

export default Cart;

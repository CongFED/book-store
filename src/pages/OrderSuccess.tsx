import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4">
        <Card className="max-w-lg animate-scale-in text-center">
          <CardContent className="p-8">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
            </div>

            <h1 className="mb-2 font-serif text-3xl font-bold text-green-600">
              Đặt hàng thành công!
            </h1>
            
            <p className="mb-6 text-muted-foreground">
              Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.
            </p>

            <div className="mb-6 rounded-lg bg-secondary p-4 text-left">
              <h3 className="mb-2 font-semibold">Thông tin liên hệ hỗ trợ:</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>Hotline: 1900 1234 567</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="flex-1 gap-2">
                <Link to="/">
                  <Home className="h-4 w-4" />
                  Về trang chủ
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderSuccess;

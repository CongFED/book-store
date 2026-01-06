import React from 'react';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold text-primary">
                BookStore
              </span>
            </div>
            <p className="mb-4 text-muted-foreground">
              Hiệu sách trực tuyến với hàng ngàn đầu sách chất lượng. Chúng tôi cam kết
              mang đến cho bạn những cuốn sách hay nhất với giá tốt nhất.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Liên hệ</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>1900 1234 567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contact@bookstore.vn</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>123 Nguyễn Huệ, Q.1, TP. Hồ Chí Minh</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Hỗ trợ</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Chính sách đổi trả
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Hướng dẫn mua hàng
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Phương thức thanh toán
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Chính sách bảo mật
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="text-center text-sm text-muted-foreground">
          <p>© 2024 BookStore. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

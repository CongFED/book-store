export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
  category: string;
  description: string;
  rating: number;
  stock: number;
  publishedYear: number;
  pages: number;
  isbn: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerName: string;
  phone: string;
  address: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered';
  createdAt: Date;
}

export type BookCategory = 
  | 'Văn học'
  | 'Kinh tế'
  | 'Tâm lý'
  | 'Kỹ năng sống'
  | 'Thiếu nhi'
  | 'Khoa học'
  | 'Lịch sử'
  | 'Ngoại ngữ';

export const CATEGORIES: BookCategory[] = [
  'Văn học',
  'Kinh tế',
  'Tâm lý',
  'Kỹ năng sống',
  'Thiếu nhi',
  'Khoa học',
  'Lịch sử',
  'Ngoại ngữ',
];

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Book } from '@/types/book';
import { sampleBooks } from '@/data/books';
import { toast } from 'sonner';

interface BookContextType {
  books: Book[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  getBookById: (id: string) => Book | undefined;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export const BookProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>(sampleBooks);

  const addBook = useCallback((bookData: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now().toString(),
    };
    setBooks((prev) => [...prev, newBook]);
    toast.success(`Đã thêm sách "${newBook.title}"`);
  }, []);

  const updateBook = useCallback((id: string, bookData: Partial<Book>) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, ...bookData } : book
      )
    );
    toast.success('Đã cập nhật thông tin sách');
  }, []);

  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => {
      const book = prev.find((b) => b.id === id);
      if (book) {
        toast.info(`Đã xóa sách "${book.title}"`);
      }
      return prev.filter((b) => b.id !== id);
    });
  }, []);

  const getBookById = useCallback((id: string) => {
    return books.find((book) => book.id === id);
  }, [books]);

  return (
    <BookContext.Provider
      value={{
        books,
        addBook,
        updateBook,
        deleteBook,
        getBookById,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBooks = () => {
  const context = useContext(BookContext);
  if (context === undefined) {
    throw new Error('useBooks must be used within a BookProvider');
  }
  return context;
};

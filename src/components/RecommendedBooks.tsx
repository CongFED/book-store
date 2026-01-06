import React from 'react';
import { Book } from '@/types/book';
import BookCard from './BookCard';

interface RecommendedBooksProps {
  books: Book[];
  currentBookId?: string;
  title?: string;
}

const RecommendedBooks: React.FC<RecommendedBooksProps> = ({
  books,
  currentBookId,
  title = 'Có thể bạn cũng thích',
}) => {
  const filteredBooks = currentBookId
    ? books.filter((book) => book.id !== currentBookId)
    : books;

  const recommendedBooks = filteredBooks.slice(0, 4);

  if (recommendedBooks.length === 0) return null;

  return (
    <section className="py-8">
      <h2 className="mb-6 font-serif text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {recommendedBooks.map((book, index) => (
          <div
            key={book.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedBooks;

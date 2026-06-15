import { createSlice } from '@reduxjs/toolkit';

const MOCK_BOOKS = [
  { id: 1, title: 'The Art of Clean Code', author: 'Robert C. Martin', genre: 'Technology', price: 29.99, rating: 4.8, reviews: 1240, cover: 'https://picsum.photos/seed/book1/300/420', description: 'A handbook of agile software craftsmanship that teaches programmers to write clean, maintainable code through practical principles and real-world examples.', publisher: 'Prentice Hall', year: 2008, pages: 431, language: 'English', isbn: '978-0132350884' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', price: 19.99, rating: 4.9, reviews: 8750, cover: 'https://picsum.photos/seed/book2/300/420', description: 'An easy and proven way to build good habits and break bad ones. Tiny changes, remarkable results.', publisher: 'Avery', year: 2018, pages: 320, language: 'English', isbn: '978-0735211292' },
  { id: 3, title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', price: 14.99, rating: 4.7, reviews: 5320, cover: 'https://picsum.photos/seed/book3/300/420', description: 'Set in the distant future amidst a feudal interstellar society, Dune tells the story of young Paul Atreides.', publisher: 'Chilton Books', year: 1965, pages: 688, language: 'English', isbn: '978-0441013593' },
  { id: 4, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', price: 17.99, rating: 4.6, reviews: 6890, cover: 'https://picsum.photos/seed/book4/300/420', description: 'A brief history of humankind, exploring how Homo sapiens came to dominate the Earth.', publisher: 'Harper', year: 2011, pages: 443, language: 'English', isbn: '978-0062316097' },
  { id: 5, title: 'The Pragmatic Programmer', author: 'David Thomas', genre: 'Technology', price: 34.99, rating: 4.7, reviews: 2100, cover: 'https://picsum.photos/seed/book5/300/420', description: 'Your journey to mastery — from journeyman to master programmer with timeless advice.', publisher: 'Addison-Wesley', year: 1999, pages: 352, language: 'English', isbn: '978-0135957059' },
  { id: 6, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', price: 9.99, rating: 4.3, reviews: 3450, cover: 'https://picsum.photos/seed/book6/300/420', description: 'A story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.', publisher: 'Scribner', year: 1925, pages: 180, language: 'English', isbn: '978-0743273565' },
  { id: 7, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', genre: 'Psychology', price: 16.99, rating: 4.5, reviews: 4200, cover: 'https://picsum.photos/seed/book7/300/420', description: 'Explores the two systems that drive the way we think — fast, intuitive thinking and slow, deliberate thinking.', publisher: 'Farrar, Straus and Giroux', year: 2011, pages: 499, language: 'English', isbn: '978-0374533557' },
  { id: 8, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', price: 12.99, rating: 4.6, reviews: 9100, cover: 'https://picsum.photos/seed/book8/300/420', description: 'A magical story about following your dreams and listening to your heart.', publisher: 'HarperOne', year: 1988, pages: 208, language: 'English', isbn: '978-0062315007' },
  { id: 9, title: 'Zero to One', author: 'Peter Thiel', genre: 'Business', price: 22.99, rating: 4.4, reviews: 3800, cover: 'https://picsum.photos/seed/book9/300/420', description: 'Notes on startups, or how to build the future. A blueprint for creating companies that create new things.', publisher: 'Crown Business', year: 2014, pages: 224, language: 'English', isbn: '978-0804139021' },
  { id: 10, title: '1984', author: 'George Orwell', genre: 'Fiction', price: 11.99, rating: 4.8, reviews: 7600, cover: 'https://picsum.photos/seed/book10/300/420', description: 'A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism.', publisher: 'Secker & Warburg', year: 1949, pages: 328, language: 'English', isbn: '978-0451524935' },
  { id: 11, title: 'Deep Work', author: 'Cal Newport', genre: 'Self-Help', price: 18.99, rating: 4.5, reviews: 2900, cover: 'https://picsum.photos/seed/book11/300/420', description: 'Rules for focused success in a distracted world. How to cultivate deep focus in your professional life.', publisher: 'Grand Central Publishing', year: 2016, pages: 296, language: 'English', isbn: '978-1455586691' },
  { id: 12, title: 'The Lean Startup', author: 'Eric Ries', genre: 'Business', price: 21.99, rating: 4.3, reviews: 3100, cover: 'https://picsum.photos/seed/book12/300/420', description: 'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.', publisher: 'Crown Business', year: 2011, pages: 336, language: 'English', isbn: '978-0307887894' },
];

export const GENRES = ['All', ...new Set(MOCK_BOOKS.map((b) => b.genre))];

const bookSlice = createSlice({
  name: 'books',
  initialState: {
    books: MOCK_BOOKS,
    selectedBook: null,
  },
  reducers: {
    setSelectedBook(state, { payload }) {
      state.selectedBook = state.books.find((b) => b.id === payload) || null;
    },
  },
});

export const { setSelectedBook } = bookSlice.actions;
export default bookSlice.reducer;

const express = require('express');
const router = express.Router();

// Original LMS sample book data retained in memory as in the earlier app.
let books = [
  { id: 1, title: 'Introduction to Programming', author: 'John Smith', category: 'Programming', publicationYear: 2022, availability: 'Available' },
  { id: 2, title: 'Web Development Basics', author: 'Maria Santos', category: 'Web Development', publicationYear: 2023, availability: 'Available' },
  { id: 3, title: 'Database Management', author: 'Pedro Cruz', category: 'Database', publicationYear: 2021, availability: 'Borrowed' }
];

router.get('/', (req, res) => res.json(books));
router.get('/:id', (req, res) => {
  const book = books.find(item => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});
router.post('/', (req, res) => {
  const { title, author, category, publicationYear, availability } = req.body;
  if (!title || !author || !category || !publicationYear || !availability) {
    return res.status(400).json({ message: 'All book fields are required' });
  }
  const book = { id: books.length ? books[books.length - 1].id + 1 : 1, title, author, category, publicationYear, availability };
  books.push(book);
  res.status(201).json({ message: 'Book added successfully', book });
});
router.put('/:id', (req, res) => {
  const index = books.findIndex(item => item.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ message: 'Book not found' });
  const { title, author, category, publicationYear, availability } = req.body;
  if (!title || !author || !category || !publicationYear || !availability) {
    return res.status(400).json({ message: 'All book fields are required' });
  }
  books[index] = { id: Number(req.params.id), title, author, category, publicationYear, availability };
  res.json({ message: 'Book updated successfully', book: books[index] });
});
router.delete('/:id', (req, res) => {
  const index = books.findIndex(item => item.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ message: 'Book not found' });
  books.splice(index, 1);
  res.status(204).send();
});

module.exports = router;

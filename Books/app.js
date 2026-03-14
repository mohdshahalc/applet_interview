const express = require('express');
const app = express();
const port = 3000;

const mongoose = require('mongoose');

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/booksDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(express.json());

const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: true
  }
});

const Book = mongoose.model('Book', bookSchema);


app.get('/books', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.post('/books', async (req, res) => {
  const { bookName } = req.body;
  const newBook = new Book({ bookName });
  await newBook.save();
  res.json(newBook);
});

app.delete('/books/:id', async (req, res) => {
  const { id } = req.params;
  await Book.findByIdAndDelete(id);
  res.json({ message: "Book deleted successfully" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
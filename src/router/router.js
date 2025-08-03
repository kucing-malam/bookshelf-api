const bookController = require('../controller/bookController');

const booksRoute = [
  {
    // Menyimpan
    method: 'POST',
    path: '/books',
    handler: bookController.createBook,
  },
  {
    // Mengambil
    method: 'GET',
    path: '/books',
    handler: bookController.getBooks,
  },
  {
    // Detail
    method: 'GET',
    path: '/books/{bookId}',
    handler: bookController.detailBook,
  },
  {
    // Mengubah
    method: 'PUT',
    path: '/books/{bookId}',
    handler: bookController.updateBook,
  },
  {
    // Menghapus
    method: 'DELETE',
    path: '/books/{bookId}',
    handler: bookController.deleteBook,
  },
];

module.exports = booksRoute;

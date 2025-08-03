const { nanoid } = require('nanoid');

const books = [];
const { isDefined } = require('../utill/utill');

const createBook = (request, h) => {
  const {
    name, year, author, summary, publisher, pageCount, readPage, reading,
  } = request.payload;

  const finished = readPage === pageCount;

  const insertedAt = Date();
  const updatedAt = Date();

  const id = nanoid(16);
  const data = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  if (!name) {
    return h.response({
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku',
    }).code(400);
  }
  if (readPage > pageCount) {
    return h.response({
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
    }).code(400);
  }

  books.push(data);

  const response = {
    status: 'success',
    message: 'Buku berhasil ditambahkan',
    data: {
      bookId: id,
    },
  };

  return h.response(response).code(201);
};

const getBooks = (request, h) => {
  const {
    name, reading, finished,
  } = request.query;

  const data = books.filter((book) => {
    const bmap = {
      0: false,
      1: true,
    };
    const matchName = name ? book.name.toLowerCase().includes(name.toLowerCase()) : true;
    const matchReading = bmap[reading] !== undefined ? book.reading === bmap[reading] : true;
    const matchFinished = bmap[finished] !== undefined ? book.finished === bmap[finished] : true;
    return matchName && matchFinished && matchReading;
  });

  const formated = data.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher,
  }));
  const response = {
    status: 'success',
    data: {
      books: formated,
    },
  };

  return h.response(response).code(200);
};

const detailBook = (request, h) => {
  const { bookId } = request.params;
  const data = books.filter((book) => book.id === bookId);

  if (data.length === 0) {
    return h.response({
      status: 'fail',
      message: 'Buku tidak ditemukan',
    }).code(404);
  }

  const response = {
    status: 'success',
    data: {
      book: data[0],
    },
  };

  return h.response(response).code(200);
};

const updateBook = (request, h) => {
  const { bookId } = request.params;
  const {
    name, year, author, summary, publisher, pageCount, readPage, reading,
  } = request.payload;

  const index = books.findIndex((book) => book.id === bookId);

  if (index === -1) {
    return h.response({
      status: 'fail',
      message: 'Gagal memperbarui buku. Id tidak ditemukan',
    }).code(404);
  }
  if (!name) {
    return h.response({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku',
    }).code(400);
  }
  if (readPage > pageCount) {
    return h.response({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
    }).code(400);
  }
  const updatedAt = Date();

  books[index] = {
    ...books[index],
    name: isDefined(name) ? name : books[index].name,
    year: isDefined(year) ? year : books[index].year,
    author: isDefined(author) ? author : books[index].author,
    summary: isDefined(summary) ? summary : books[index].summary,
    publisher: isDefined(publisher) ? publisher : books[index].publisher,
    pageCount: isDefined(pageCount) ? pageCount : books[index].pageCount,
    readPage: isDefined(readPage) ? readPage : books[index].readPage,
    reading: isDefined(reading) ? reading : books[index].reading,
    updatedAt,
  };
  const response = {
    status: 'success',
    message: 'Buku berhasil diperbarui',
  };

  return h.response(response).code(200);
};

const deleteBook = (request, h) => {
  const { bookId } = request.params;
  const index = books.findIndex((book) => book.id === bookId);

  if (index === -1) {
    return h.response({
      status: 'fail',
      message: 'Buku gagal dihapus. Id tidak ditemukan',
    }).code(404);
  }

  books.splice(index, 1);
  const response = {
    status: 'success',
    message: 'Buku berhasil dihapus',
  };

  return h.response(response).code(200);
};

module.exports = {
  getBooks, detailBook, updateBook, createBook, deleteBook,
};

import { books } from "../main.js";
import createLists from "./lists.js";
import { openModal } from "./modal.js";

const findBookById = (id) => {
  return books.find((book) => book.id === id);
};

export const getFinishedBook = () => {
  return books.filter((book) => book.isCompleted);
};

export const getUnfinishedBook = () => {
  return books.filter((book) => !book.isCompleted);
};

export const createId = () => {
  return Date.now().toString().slice(-8);
};

export const onSubmit = (data, editId = null) => {
  const { title, author, year, isCompleted } = data;
  const convertedYear = parseInt(year);

  if (editId) {
    const book = findBookById(editId);
    book.title = title;
    book.author = author;
    book.year = convertedYear;
    book.isCompleted = isCompleted;
  } else {
    const id = createId();
    const book = { id, title, author, year: convertedYear, isCompleted };
    books.push(book);
  }

  console.log(books);

  localStorage.setItem("books", JSON.stringify(books));
  renderElement();
};

export const editBook = (id) => {
  const book = findBookById(id);

  openModal({
    heading: "Edit Buku",
    data: book,
    onSubmit: (data) => onSubmit(data, id),
  });
};

export const deleteBook = (id) => {
  const bookIndex = books.findIndex((book) => book.id === id);
  books.splice(bookIndex, 1);
  localStorage.setItem("books", JSON.stringify(books));
  renderElement();
};

export const updateIsCompleted = (id) => {
  const book = findBookById(id);
  book.isCompleted = !book.isCompleted;
  localStorage.setItem("books", JSON.stringify(books));
  renderElement();
};

export function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

export function renderElement(keyword = "") {
  const finished = document.getElementById("finished");
  const unfinished = document.getElementById("unfinished");

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  const finishedBooks = filtered.filter((b) => b.isCompleted);
  const unfinishedBooks = filtered.filter((b) => !b.isCompleted);

  finished.innerHTML = "";
  unfinished.innerHTML = "";

  finished.append(createLists("Selesai Dibaca", finishedBooks));
  unfinished.append(createLists("Sedang Dibaca", unfinishedBooks));
}

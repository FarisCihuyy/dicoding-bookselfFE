import { books } from "../main.js";
import createLists from "./lists.js";
import { createModal } from "./modal.js";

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

export const onSubmit = (data) => {
  const id = createId();
  const { title, author, year, isCompleted } = data;
  const convertedYear = parseInt(year);
  const book = { id, title, author, year: convertedYear, isCompleted };
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
  renderElement();
};

export const editBook = (id) => {
  const book = findBookById(id);
  createModal({ title: "Edit Buku", data: book, onSubmit });
  renderElement();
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

export function renderElement() {
  const finished = document.getElementById("finished");
  const unfinished = document.getElementById("unfinished");

  finished.innerHTML = "";
  finished.append(createLists("Selesai Dibaca", getFinishedBook()));

  unfinished.innerHTML = "";
  unfinished.append(createLists("Sedang Dibaca", getUnfinishedBook()));
}

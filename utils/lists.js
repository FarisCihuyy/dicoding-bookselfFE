import { deleteBook, editBook, updateIsCompleted } from "./index.js";

export default function createLists(title, books) {
  const fragment = document.createDocumentFragment();
  const heading = document.createElement("h2");
  heading.textContent = title;

  if (books.length === 0) {
    const p = document.createElement("p");
    p.textContent = "Belum ada buku";
    p.className = "h-10 flex items-center justify-center opacity-50";
    fragment.append(heading, p);

    return fragment;
  }

  const ol = document.createElement("ol");
  ol.className = "outline-2 outline-black mt-8";

  const displayBooks = books.map((book, i) => {
    const { id, title, author, year, isCompleted } = book;
    return `
        <li
            data-bookid="${id}"
            data-testid="bookItem"
            class="group flex justify-between items-center p-4 bg-background/30 border-b border-main/30 last:border-0 hover:bg-background/20"
            >
                <div class="flex gap-2 items-start">
                    <span class="text-xs font-bold opacity-50">${i + 1}.</span>
                    <div class="space-y-1">
                    <h3 data-testid="bookItemTitle" class="font-bold text-sm">
                        ${title}
                        <span
                        data-testid="bookItemYear"
                        class="text-[10px] font-light tracking-wide"
                        >(${year})</span
                        >
                    </h3>
                    <p data-testid="bookItemAuthor" class="text-xs">${author}</p>
                    </div>
                </div>
                <div class="md:opacity-0 group-hover:opacity-100 flex gap-2 items-center">
                    <span
                        data-testid="bookItemIsCompleteButton"
                        class="material-symbols-outlined cursor-pointer hover:text-green-600"
                        title=${isCompleted ? "Baca lagi" : "Selesai"}
                    >
                      ${isCompleted ? "undo" : "check"}
                    </span>
                    <span
                        data-testid="bookItemDeleteButton"
                        class="material-symbols-outlined cursor-pointer hover:text-rose-600"
                        title="Hapus"
                    >
                       delete
                    </span>
                        <span
                        data-testid="bookItemEditButton"
                        class="material-symbols-outlined cursor-pointer hover:text-main"
                        title="Edit"
                    >
                      edit
                    </span>
                </div>
        </li>
    `;
  });

  ol.innerHTML = displayBooks.join("");

  ol.querySelectorAll("[data-testid='bookItemEditButton']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bookId = btn.closest("[data-bookid]").getAttribute("data-bookid");
      editBook(bookId);
    });
  });

  ol.querySelectorAll("[data-testid='bookItemDeleteButton']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bookId = btn.closest("[data-bookid]").getAttribute("data-bookid");
      deleteBook(bookId);
    });
  });

  ol.querySelectorAll("[data-testid='bookItemIsCompleteButton']").forEach(
    (btn) => {
      btn.addEventListener("click", () => {
        const bookId = btn.closest("[data-bookid]").getAttribute("data-bookid");
        updateIsCompleted(bookId);
      });
    },
  );

  fragment.append(heading, ol);

  return fragment;
}

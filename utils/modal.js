export function openModal({ heading = "Modal", data, onSubmit }) {
  const modalForm = document.getElementById("modalForm");
  modalForm.style.display = "flex";

  const h2 = document.getElementById("heading");
  h2.textContent = heading;

  const bookForm = document.querySelector("[data-testid='bookForm']");

  if (data) {
    const { title, author, year, isCompleted } = data;
    bookForm.querySelector("[name='title']").value = title;
    bookForm.querySelector("[name='author']").value = author;
    bookForm.querySelector("[name='year']").value = year;
    bookForm.querySelector("[name='isCompleted']").checked = isCompleted;
  }

  bookForm.onsubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    data.isCompleted = formData.get("isCompleted") === "on";

    onSubmit?.(data);

    modalForm.style.display = "none";
    e.target.reset();
  };

  modalForm.querySelector("#close-btn").addEventListener("click", () => {
    modalForm.style.display = "none";
  });

  modalForm.addEventListener("click", (e) => {
    if (e.target === modalForm) modalForm.style.display = "none";
  });
}

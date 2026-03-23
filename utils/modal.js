export function createModal({ title = "Modal", data, onSubmit }) {
  const modal = document.createElement("section");
  modal.className =
    "fixed bg-black/30 backdrop-blur inset-0 p-4 flex items-center justify-center";

  modal.innerHTML = `
    <div class="relative card w-full max-w-sm bg-foreground md:bg-background/30">
      <div id="close-btn" class="btn size-6 absolute top-2 right-2 cursor-pointer">
          <span class="material-symbols-outlined"> close </span>
      </div>
      <h2>${title}</h2>
      <form class="mt-8 space-y-4 w-full">
        <div class="flex flex-col gap-1">
          <label for="title" class="label">Judul buku</label>
          <input id="title" type="text" name="title" value="${data ? data.title : ""}" required placeholder="Judul buku" class="input"/>
        </div>

        <div class="flex flex-col gap-1">
          <label for="author" class="label">Penulis</label>
          <input id="author" type="text" name="author" value="${data ? data.author : ""}" required placeholder="Penulis" class="input"/>
        </div>

        <div class="flex flex-col gap-1">
          <label for="year" class="label">Tahun Rilis</label>
          <input id="year" type="number" name="year" value="${data ? data.year : ""}" required placeholder="Tahun" class="input"/>
        </div>

        <label class="flex items-center gap-2 cursor-pointer relative">
            <input
                type="checkbox"
                name="isCompleted"
                ${data ? (data.isCompleted ? "checked" : "") : ""}
                class="peer appearance-none size-4 outline-2 outline-black checked:bg-main"
            />

            <span class="material-symbols-outlined absolute w-4 h-4 -mt-1.5 -ml-1 opacity-0 pointer-events-none peer-checked:opacity-100">
                check_small
            </span>

            <span class="label">Selesai dibaca</span>
        </label>

        <button type="submit"
          class="shadow-card outline-2 outline-black mt-4 w-full bg-main font-bold text-foreground rounded-md p-2 cursor-pointer hover:bg-main/80">
          Simpan
        </button>
      </form>
    </div>
  `;

  document.body.append(modal);

  modal.querySelector("[name='isCompleted']").addEventListener("change", () => {
    console.log("checked");
  });

  const form = modal.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    data.isCompleted = formData.get("isCompleted") === "on";

    onSubmit?.(data);
    modal.remove();
  });

  modal.querySelector("#close-btn").addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });

  return modal;
}

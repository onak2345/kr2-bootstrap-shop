document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#catalogGrid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".tea-card")].map(card => ({el: card.parentElement, text: card.innerText.toLocaleLowerCase("ru")}));
    const search = document.querySelector("#teaSearch");
    const type = document.querySelector("#teaType");
    const count = document.querySelector("#resultCount");
    const empty = document.querySelector("#emptyState");
    const apply = () => {
      const q = search.value.trim().toLocaleLowerCase("ru");
      const t = type.value;
      let shown = 0;
      cards.forEach(item => {
        const match = item.text.includes(q) && (t === "all" || item.text.includes(t));
        item.el.classList.toggle("d-none", !match);
        if (match) shown++;
      });
      count.textContent = `Показано ${shown} ${shown === 1 ? "сорт" : "сортов"}`;
      empty.classList.toggle("d-none", shown !== 0);
    };
    search.addEventListener("input", apply);
    type.addEventListener("change", apply);
    document.querySelector("#resetFilters").addEventListener("click", () => {search.value = ""; type.value = "all"; apply();});
  }
  const form = document.querySelector("#orderForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      bootstrap.Modal.getOrCreateInstance(document.querySelector("#successModal")).show();
      form.reset();
      form.classList.remove("was-validated");
    });
  }
});
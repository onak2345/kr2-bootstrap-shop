(() => {
  "use strict";

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav__link").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
      link.classList.add("site-nav__link--active");
    }
  });

  const dialogElement = document.getElementById("orderDialog");
  const productInput = dialogElement?.querySelector("[data-product-input]");
  const selectedProduct = dialogElement?.querySelector("[data-selected-product]");
  const orderDialog = dialogElement && window.bootstrap
    ? bootstrap.Modal.getOrCreateInstance(dialogElement)
    : null;

  document.querySelectorAll("[data-product]").forEach((button) => {
    button.addEventListener("click", () => {
      const productName = button.dataset.product || "Чайная коллекция";
      if (dialogElement && orderDialog) {
        if (productInput) productInput.value = productName;
        if (selectedProduct) selectedProduct.textContent = productName;
        orderDialog.show();
      } else {
        window.location.href = `order.html?product=${encodeURIComponent(productName)}`;
      }
    });
  });

  const orderProduct = document.getElementById("order-product");
  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  if (orderProduct && requestedProduct) {
    const matchingOption = [...orderProduct.options].find((option) => option.textContent.trim() === requestedProduct);
    if (matchingOption) orderProduct.value = matchingOption.value;
  }

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const alert = form.querySelector("[data-form-alert]");
      if (alert) {
        alert.classList.remove("d-none");
        alert.setAttribute("tabindex", "-1");
        alert.focus();
      }
      const submit = form.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Форма проверена";
      }
    });
  });

  const filterForm = document.getElementById("catalogFilters");
  const productGrid = document.getElementById("catalogProducts");
  if (filterForm && productGrid) {
    const category = document.getElementById("filter-category");
    const sort = document.getElementById("filter-sort");
    const search = document.getElementById("filter-search");
    const count = document.querySelector("[data-product-count]");
    const emptyState = document.querySelector("[data-empty-state]");
    const cards = [...productGrid.querySelectorAll(".product-card")];

    const applyFilters = () => {
      const selectedCategory = category?.value || "all";
      const query = (search?.value || "").trim().toLocaleLowerCase("ru");
      const visibleCards = [];

      cards.forEach((card) => {
        const categoryMatches = selectedCategory === "all" || card.dataset.category === selectedCategory;
        const searchMatches = (card.dataset.name || "").includes(query);
        const visible = categoryMatches && searchMatches;
        card.classList.toggle("d-none", !visible);
        if (visible) visibleCards.push(card);
      });

      visibleCards.sort((a, b) => {
        const priceA = Number(a.dataset.price || 0);
        const priceB = Number(b.dataset.price || 0);
        if (sort?.value === "price-asc") return priceA - priceB;
        if (sort?.value === "price-desc") return priceB - priceA;
        return cards.indexOf(a) - cards.indexOf(b);
      });
      visibleCards.forEach((card) => productGrid.appendChild(card));
      if (count) count.textContent = `${visibleCards.length} ${visibleCards.length === 1 ? "сорт" : visibleCards.length < 5 ? "сорта" : "сортов"}`;
      if (emptyState) emptyState.classList.toggle("d-none", visibleCards.length !== 0);
    };

    filterForm.addEventListener("input", applyFilters);
    filterForm.addEventListener("change", applyFilters);
    filterForm.addEventListener("reset", () => window.setTimeout(applyFilters, 0));

    const categoryFromUrl = new URLSearchParams(window.location.search).get("category");
    if (categoryFromUrl && category?.querySelector(`option[value="${CSS.escape(categoryFromUrl)}"]`)) {
      category.value = categoryFromUrl;
    }
    applyFilters();
  }
})();
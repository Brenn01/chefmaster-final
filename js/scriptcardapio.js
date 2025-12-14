document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll("#menuGrid .card"));
  const filters = document.querySelectorAll(".filter");

  // === Botões Mostrar Mais / Mostrar Menos ===
  const showMoreBtn = document.createElement("button");
  const showLessBtn = document.createElement("button");

  showMoreBtn.textContent = "Mostrar mais";
  showLessBtn.textContent = "Mostrar menos";

  showMoreBtn.classList.add("btn", "show-more");
  showLessBtn.classList.add("btn", "show-less");

  const menuGrid = document.getElementById("menuGrid");
  menuGrid.after(showMoreBtn);
  menuGrid.after(showLessBtn);

  showLessBtn.style.display = "none"; // começa escondido

  let cardsVisible = 6;
  let showAll = false;

  function updateCards(filter = "all", showAllParam = false) {
    let count = 0;

    cards.forEach(card => {
      const category = card.dataset.category;
      if ((filter === "all" || category === filter) && (showAllParam || count < cardsVisible)) {
        card.style.display = "block";
        count++;
      } else {
        card.style.display = "none";
      }
    });

    // === Controle dos botões ===
    const filteredCards = filter === "all" ? cards : cards.filter(c => c.dataset.category === filter);

    if (showAllParam) {
      showMoreBtn.style.display = "none";
      showLessBtn.style.display = "block";
    } else {
      if (filteredCards.length > cardsVisible) {
        showMoreBtn.style.display = "block";
      } else {
        showMoreBtn.style.display = "none";
      }
      showLessBtn.style.display = "none";
    }
  }

  // Inicial
  updateCards();

  // === Filtros ===
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      showAll = false;
      updateCards(btn.dataset.filter);
    });
  });

  // === Mostrar Mais ===
  showMoreBtn.addEventListener("click", () => {
    showAll = true;
    const activeFilter = document.querySelector(".filter.active").dataset.filter;
    updateCards(activeFilter, true);
  });

  // === Mostrar Menos ===
  showLessBtn.addEventListener("click", () => {
    showAll = false;
    const activeFilter = document.querySelector(".filter.active").dataset.filter;
    updateCards(activeFilter, false);
  });

  // === Modal ===
  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>
      <img id="modalImg" src="" alt="" style="width:100%; border-radius:8px; margin-bottom:1rem;">
      <h2 id="modalName"></h2>
      <p><strong>Preço:</strong> <span id="modalPrice"></span></p>
      <p id="modalDesc"></p>
      <button id="orderButton" class="btn">Pedir</button>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector("#modalImg");
  const modalName = modal.querySelector("#modalName");
  const modalDesc = modal.querySelector("#modalDesc");
  const modalPrice = modal.querySelector("#modalPrice");
  const modalClose = modal.querySelector(".close");
  const orderButton = modal.querySelector("#orderButton");

  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });

  // === Abrir modal ===
  function attachModalEvents() {
    const buttons = document.querySelectorAll(".card button, .mini-card button");

    buttons.forEach(btn => {
      btn.onclick = () => {
        const card = btn.closest(".card") || btn.closest(".mini-card");
        const dish = JSON.parse(btn.dataset.dish);
        const imgSrc = card.querySelector("img").src;

        modalImg.src = imgSrc;
        modalImg.alt = dish.name;
        modalName.textContent = dish.name;
        modalDesc.textContent = dish.desc;
        modalPrice.textContent = dish.price;

        orderButton.onclick = () => {
          window.location.href = "pedido.html";
        };

        modal.style.display = "flex";
      };
    });
  }

  attachModalEvents();
    // ==========================
  // BEBIDAS — Mostrar Mais / Menos (VERSÃO FINAL)
  // ==========================
  const bebidas = Array.from(
    document.querySelectorAll("#bebidasGrid .mini-card")
  );

  const bebidasGrid = document.getElementById("bebidasGrid");

  const showMoreBebidas = document.createElement("button");
  const showLessBebidas = document.createElement("button");

  showMoreBebidas.textContent = "Mostrar mais";
  showLessBebidas.textContent = "Mostrar menos";

  showMoreBebidas.className = "btn show-more";
  showLessBebidas.className = "btn show-less";

  // wrapper simples, sem CSS novo
  const bebidasButtons = document.createElement("div");
  bebidasButtons.style.display = "flex";
  bebidasButtons.style.justifyContent = "center";
  bebidasButtons.style.gap = "1rem";
  bebidasButtons.style.marginTop = "2rem";

  bebidasButtons.append(showMoreBebidas, showLessBebidas);
  bebidasGrid.after(bebidasButtons);

  let bebidasVisiveis = 6;

  function updateBebidas(showAll = false) {
    bebidas.forEach((card, index) => {
      card.style.display =
        showAll || index < bebidasVisiveis ? "flex" : "none";
    });

    if (showAll) {
      showMoreBebidas.style.display = "none";
      showLessBebidas.style.display = "inline-flex";
    } else {
      showMoreBebidas.style.display =
        bebidas.length > bebidasVisiveis ? "inline-flex" : "none";
      showLessBebidas.style.display = "none";
    }
  }

  // inicial
  updateBebidas();

  showMoreBebidas.onclick = () => updateBebidas(true);
  showLessBebidas.onclick = () => updateBebidas(false);

});

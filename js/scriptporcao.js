document.addEventListener("DOMContentLoaded", () => {

  const modal = document.getElementById("modalPorcao");
  const closeModal = document.querySelector(".close");
  const verBtns = document.querySelectorAll(".ver-btn");

  verBtns.forEach(btn => {
    btn.addEventListener("click", function() {

      const info = JSON.parse(this.getAttribute("data-dish"));

      document.getElementById("modalName").innerText = info.name;
      document.getElementById("modalPrice").innerText = info.price;
      document.getElementById("modalDesc").innerText = info.desc;

      const imgSrc = this.parentElement.previousElementSibling.src;
      document.getElementById("modalImg").src = imgSrc;

      modal.style.display = "block";
    });
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
});

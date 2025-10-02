// Elements selection
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");


// Total calculate function
function calculateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    const unitPrice = parseInt(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });
  totalDisplay.textContent = total + " $";
  }

// the + buttons
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    calculateTotal();
  });
});

// the - buttons
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      calculateTotal();
    }
  });
});

// Delete product
trashBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cardBody = btn.closest(".card-body");
    cardBody.remove();
    calculateTotal();
  });
});

// Gestion des coeurs (like)
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    if (btn.classList.contains("liked")) {
      btn.style.color = "red";
    } else {
      btn.style.color = "black";
    }
  });
});


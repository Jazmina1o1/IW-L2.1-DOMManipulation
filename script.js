console.log("script running");
//home
const appleButton = document.querySelector("#apple");
const bananaButton = document.querySelector("#banana");
const mangoButton = document.querySelector("#mango");
const shoppingCart = document.querySelector("#shopping-cart");
const totalSpan = document.querySelector("#total-span");
const clearCartButton = document.querySelector("#clear-cart");

const fruit = {
  apple: { name: "Apple", price: 75, quantity: 0 },
  banana: { name: "Banana", price: 30, quantity: 0 },
  mango: { name: "Mango", price: 125, quantity: 0 },
};
// Function to render the shopping cart yes
const renderCart = () => {
  let totalCents = 0;
  let cartHTML = "";

  for (const fruitId in fruit) {
    const item = fruit[fruitId];
// only display items with quantity greater than 0 
// and buton x
    if (item.quantity > 0) {
      totalCents += item.price * item.quantity;
      cartHTML += `

    <div class="cart-item">
    <span>${item.name} x${item.quantity}</span>
    <button class="remove-button" data-fruit="${fruitId}" aria-label="Remove one ${item.name}">
  x
 </button>
   </div>
      `;
    }
  }

  shoppingCart.innerHTML = cartHTML;
  totalSpan.textContent = (totalCents / 100).toFixed(2);
// Add event listeners to the remove buttons
  const removeButtons = document.querySelectorAll(".remove-button");
  removeButtons.forEach((button) => {
    button.addEventListener("click", removeOne);
  });
};

// at least once to initialize the cart display
const addFruit = (fruitId) => {
  fruit[fruitId].quantity += 1;
  renderCart();
};

const addApple = () => addFruit("apple");
const addBanana = () => addFruit("banana");
const addMango = () => addFruit("mango");
// Function to remove one item from the cart
const removeOne = (event) => {
  const fruitId = event.currentTarget.dataset.fruit;

  if (fruit[fruitId].quantity > 0) {
    fruit[fruitId].quantity -= 1;
  }

  renderCart();
};

const clearCart = () => {
  for (const fruitId in fruit) {
    fruit[fruitId].quantity = 0;
  }

  renderCart();
};

appleButton.addEventListener("click", addApple);
bananaButton.addEventListener("click", addBanana);
mangoButton.addEventListener("click", addMango);
clearCartButton.addEventListener("click", clearCart);

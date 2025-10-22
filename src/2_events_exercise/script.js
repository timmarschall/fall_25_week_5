/**
 * Create this button using ONLY JavaScript.
Add styles using CSS classes
One class for the overall button
One for when it has been added to the cart
On click
Add the class that the item has been added to the cart 
Update the text content of the button.
Bonus - 
can you make the button change the text and style back after 10 seconds? (Research setTimeout)
 */

const addToCartButton = document.createElement("button");
addToCartButton.textContent = "Add to cart";
addToCartButton.classList.add("added-to-cart-button");

document.body.appendChild(addToCartButton);

function revertButton() {
  addToCartButton.textContent = "Add to cart";
  addToCartButton.classList.remove("is-added");
}

function handleAddToCart() {
  addToCartButton.textContent = "Added to cart";
  addToCartButton.classList.add("is-added");
  // Bonus: revert back after 10 seconds
  setTimeout(revertButton, 10000);
}

addToCartButton.addEventListener("click", handleAddToCart);

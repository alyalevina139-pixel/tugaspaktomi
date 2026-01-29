function openCart() {
  renderCartSidebar();
  document.getElementById("cart-sidebar").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function closeCart() {
  document.getElementById("cart-sidebar").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}

function renderCartSidebar() {
  const sidebar = document.getElementById("cart-sidebar");

  if (!state.user) {
    sidebar.innerHTML = `
      <h3>My Cart</h3>
      <p>Silakan login terlebih dahulu</p>
      <button class="primary" onclick="navigate('login'); closeCart();">
        Login
      </button>
    `;
    return;
  }

  if (state.cart.length === 0) {
    sidebar.innerHTML = `
      <h3>My Cart</h3>
      <p>Cart masih kosong</p>
    `;
    return;
  }


let total = state.cart.reduce((sum, item) => {
  return sum + item.price * item.qty;
}, 0);


  cartSidebar.innerHTML = `
  <div class="cart-total">
    <span>Total</span>
    <strong>${formatRupiah(total)}</strong>
  </div>
`;


    ${state.cart.map(item => {
      total += item.price * item.qty;
      return `
       <div class="cart-item">
  <img src="${item.image}" alt="${item.name}">
  
  <div class="cart-info">
    <h4>${item.name}</h4>
    <p>${formatRupiah(item.price)}</p>

    <div class="cart-qty">
      <button onclick="decreaseQty(${item.id})">−</button>
      <span>${item.qty}</span>
      <button onclick="increaseQty(${item.id})">+</button>
    </div>
  </div>

  <button class="btn-delete" onclick="removeItem(${item.id})">🗑</button>
</div>
      `;
    }).join("")}

    <div class="cart-footer">
      <p><strong>Total:</strong> Rp ${total.toLocaleString()}</p>
      <button class="primary" onclick="navigate('checkout'); closeCart();">
        Checkout
      </button>
    </div>
  `;

  function formatRupiah(number) {
  return "Rp " + number.toLocaleString("id-ID");
}

}
function increaseQty(id) {
  const item = state.cart.find(i => i.id === id);
  item.qty++;
  updateHeader();
  renderCartSidebar();
}

function decreaseQty(id) {
  const item = state.cart.find(i => i.id === id);
  if (item.qty > 1) {
    item.qty--;
  }
  updateHeader();
  renderCartSidebar();
}

function removeItem(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  updateHeader();
  renderCartSidebar();
}

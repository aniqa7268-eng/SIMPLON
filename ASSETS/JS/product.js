    document.addEventListener('DOMContentLoaded', () => {
    const productsBtn = document.getElementById('products-btn');
    const megaMenu = document.getElementById('mega-menu-content');
    const mobileToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    productsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        megaMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!megaMenu.contains(e.target) && e.target !== productsBtn) {
            megaMenu.classList.remove('active');
        }
    });

    mobileToggle.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '60px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.backgroundColor = '#000';
    });
});

document.addEventListener("DOMContentLoaded", () => {
  let cart = [];

  const cartBtn = document.getElementById("cartBtn");
  const closeCart = document.getElementById("closeCart");
  const cartOffcanvas = document.getElementById("cartOffcanvas");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  const toggleCart = (state) => {
      if (state === 'open') cartOffcanvas.classList.add("open");
      else cartOffcanvas.classList.remove("open");
  };

  if (cartBtn) cartBtn.onclick = () => toggleCart('open');
  if (closeCart) closeCart.onclick = () => toggleCart('close');

  document.addEventListener("click", (e) => {
      if (e.target.classList.contains("add-to-cart")) {
          const card = e.target.closest(".product-cards");
          if (!card) return;

          const product = {
              id: card.dataset.id,
              name: card.dataset.name,
              price: Number(card.dataset.price),
              img: card.dataset.image,
              qty: 1
          };

          const existing = cart.find(item => item.id === product.id);
          if (existing) existing.qty++;
          else cart.push(product);

          renderCart();
          toggleCart('open'); 
      }
  });

  function renderCart() {
      if (!cartItems) return;
      cartItems.innerHTML = "";
      let total = 0;
      let count = 0;

      cart.forEach(item => {
          total += item.price * item.qty;
          count += item.qty;

          const li = document.createElement("li");
          li.className = "cart-item";
          li.innerHTML = `
              <img src="${item.img}" class="cart-img">
              <div style="flex:1">
                  <p style="margin:0; font-size:14px">${item.name}</p>
                  <small>${item.qty} x $${item.price}</small>
              </div>
              <button class="remove-btn" onclick="removeItem('${item.id}')" 
              style="background:#ae0000; color:#fff; border:none; padding:5px 8px; border-radius:4px; cursor:pointer">
              X</button>
          `;
          cartItems.appendChild(li);
      });

      if (cartTotal) cartTotal.innerText = total.toFixed(2);
      if (cartCount) cartCount.innerText = count;
  }

  window.removeItem = (id) => {
      cart = cart.filter(item => item.id !== id);
      renderCart();
  };
});
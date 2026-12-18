const products = [
  {id:1,name:"Ceramic Pot",price:1250,unit:"Set",category:"Sets",image:"1.jpg"},
  {id:2,name:"Black Khajur Set - 2 Piece",price:1000,unit:"Set",category:"Sets",image:"IMG-20240718-WA0052.jpg"},
  {id:3,name:"Mix Color Designer Pots",price:800,unit:"Single",category:"Decorative",image:"IMG-20240718-WA0005.jpg"},
  {id:4,name:"Big Tower Flower Pot (2.5 ft.)",price:800,unit:"Single",category:"Planters",image:"1784608896859916117813936748478.jpg"},
  {id:5,name:"Big Tower Flower Pot",price:700,unit:"Single",category:"Planters",image:"IMG-20241018-WA0001.jpg"},
  {id:6,name:"Big Tree Flower Pot (2.5 ft.)",price:750,unit:"Single",category:"Planters",image:"IMG20241026101953.jpg"},
  {id:7,name:"Mix Colour Flower Pot (12 inch)",price:350,unit:"Single",category:"Decorative",image:"17846090353748760707960356803568.jpg"},
  {id:8,name:"Tulsi Ganesh Pot (12 inch)",price:750,unit:"Single",category:"Decorative",image:"IMG-20240718-WA0043.jpg"},
  {id:9,name:"Gamala Set (3 pcs)",price:1050,unit:"Set",category:"Sets",image:"IMG-20240718-WA0055.jpg"},
  {id:10,name:"Cat Pot (6 inch)",price:200,unit:"Single",category:"Decorative",image:"IMG-20260515-WA0005.jpeg"},
  {id:11,name:"Small Flower Pot",price:700,unit:"Single",category:"Planters",image:"IMG-20240718-WA0024.jpg"},
  {id:12,name:"Big Flower Pot (30 inch)",price:1100,unit:"Single",category:"Planters",image:"IMG20251201094258.jpg"},
  {id:13,name:"Kamal Plate (3 pcs)",price:1050,unit:"Set",category:"Sets",image:"IMG-20240816-WA0047.jpg"},
  {id:14,name:"Small Duck",price:350,unit:"Single",category:"Decorative",image:"17861829912014735447630418690326.jpg"}
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const filters = document.querySelector("#category-filters");
const emptyState = document.querySelector("#empty-state");
const cartOverlay = document.querySelector("#cart-overlay");
const cartItemsEl = document.querySelector("#cart-items");
let activeCategory = "All";
let cart = [];

const money = value => "₹" + value.toLocaleString("en-IN");

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product =>
    (activeCategory === "All" || product.category === activeCategory) &&
    product.name.toLowerCase().includes(query)
  );
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)} <small>/${product.unit.toLowerCase()}</small></span>
          <button class="add-button" type="button" data-add="${product.id}">Add to cart +</button>
        </div>
      </div>
    </article>`).join("");
  emptyState.hidden = visible.length !== 0;
}

function renderCart(){
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  document.querySelector("#cart-count").textContent = count;
  if(!cart.length){
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add a pot you love to get started.</p>';
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-row">
        <img src="${item.image}" alt="">
        <div><h3>${item.name}</h3><small>${money(item.price)} each</small>
          <div class="quantity">
            <button type="button" data-minus="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-plus="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-item" type="button" data-remove="${item.id}">Remove</button>
        </div>
        <strong>${money(item.price*item.quantity)}</strong>
      </div>`).join("");
  }
  const total = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  document.querySelector("#cart-total").textContent = money(total);
  document.querySelector("#checkout-button").disabled = !cart.length;
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if(!button) return;
  const product = products.find(item=>item.id===Number(button.dataset.add));
  const existing = cart.find(item=>item.id===product.id);
  if(existing) existing.quantity++;
  else cart.push({...product,quantity:1});
  renderCart();
  button.textContent = "Added ✓";
  setTimeout(()=>button.textContent="Add to cart +",900);
});

cartItemsEl.addEventListener("click", event => {
  const target = event.target;
  const id = Number(target.dataset.plus || target.dataset.minus || target.dataset.remove);
  if(!id) return;
  const item = cart.find(product=>product.id===id);
  if(target.dataset.plus && item) item.quantity++;
  if(target.dataset.minus && item) item.quantity--;
  if(target.dataset.remove || (item && item.quantity<=0)) cart = cart.filter(product=>product.id!==id);
  renderCart();
});

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if(!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));
  renderProducts();
});
searchInput.addEventListener("input",renderProducts);

function openCart(){cartOverlay.hidden=false;document.body.style.overflow="hidden";}
function closeCart(){cartOverlay.hidden=true;document.body.style.overflow="";}
document.querySelector("#open-cart").addEventListener("click",openCart);
document.querySelector("#close-cart").addEventListener("click",closeCart);
cartOverlay.addEventListener("click",event=>{if(event.target===cartOverlay)closeCart();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart();});

document.querySelector("#checkout-button").addEventListener("click",()=>{
  if(!cart.length) return;
  const lines = cart.map(item=>`${item.name} x ${item.quantity} = ${money(item.price*item.quantity)}`);
  const total = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const message = `Namaste! I would like to order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\nPlease confirm availability and delivery charges.`;
  window.open(`https://wa.me/918600155156?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart(); 

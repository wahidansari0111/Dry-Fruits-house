// DRY FRUITS HOUSE — sample catalogue. Edit names, prices, weights and image URLs here.
const WHATSAPP_NUMBER = "910000000000"; // Replace with your WhatsApp number, country code + number, no + sign.
const products = [
  {id:1,name:"Premium Almonds",category:"Almonds",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=80",prices:{"250g":249,"500g":479,"1kg":929},old:279},
  {id:2,name:"Whole Cashews",category:"Cashews",tag:"CUSTOMER FAVOURITE",image:"https://images.unsplash.com/photo-1536591375667-f3e5b2b1a9f2?auto=format&fit=crop&w=700&q=80",prices:{"250g":279,"500g":539,"1kg":1049},old:599},
  {id:3,name:"Roasted Pistachios",category:"Pistachios",tag:"PREMIUM PICK",image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",prices:{"250g":349,"500g":679,"1kg":1329}},
  {id:4,name:"Kashmiri Walnuts",category:"Walnuts",tag:"NATURAL GOODNESS",image:"https://images.unsplash.com/photo-1574570163488-1b8a6f3f7c3c?auto=format&fit=crop&w=700&q=80",prices:{"250g":299,"500g":579,"1kg":1129}},
  {id:5,name:"Golden Raisins",category:"Raisins",tag:"EVERYDAY FAVOURITE",image:"https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=700&q=80",prices:{"250g":129,"500g":239,"1kg":459}},
  {id:6,name:"Premium Dates",category:"Dates",tag:"NATURALLY SWEET",image:"https://images.unsplash.com/photo-1604495772376-9657f0035eb5?auto=format&fit=crop&w=700&q=80",prices:{"250g":159,"500g":299,"1kg":579}},
  {id:7,name:"Anjeer (Dried Figs)",category:"Anjeer",tag:"SPECIAL SELECTION",image:"https://images.unsplash.com/photo-1604495772376-9657f0035eb5?auto=format&fit=crop&w=700&q=80",prices:{"250g":399,"500g":779,"1kg":1529}},
  {id:8,name:"Royal Dry Fruit Mix",category:"Dry Fruit Mix",tag:"HOUSE SPECIAL",image:"https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=700&q=80",prices:{"250g":329,"500g":639,"1kg":1249},old:699}
];
const categories = [
  ["Almonds","Badam","https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=500&q=75"],
  ["Cashews","Kaju","https://images.unsplash.com/photo-1536591375667-f3e5b2b1a9f2?auto=format&fit=crop&w=500&q=75"],
  ["Pistachios","Pista","https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=75"],
  ["Walnuts","Akhrot","https://images.unsplash.com/photo-1574570163488-1b8a6f3f7c3c?auto=format&fit=crop&w=500&q=75"],
  ["Raisins","Kishmish","https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=500&q=75"],
  ["Dates","Khajoor","https://images.unsplash.com/photo-1604495772376-9657f0035eb5?auto=format&fit=crop&w=500&q=75"],
  ["Anjeer","Dried figs","https://images.unsplash.com/photo-1604495772376-9657f0035eb5?auto=format&fit=crop&w=500&q=75"],
  ["Dry Fruit Mix","Curated mixes","https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=500&q=75"]
];
let cart = [];
let activeFilter = "All";
const $ = (selector) => document.querySelector(selector);
const money = (amount) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount);

function renderCategories(){
  $("#categoryGrid").innerHTML = categories.map(([name,sub,image]) => `
    <article class="category-card" data-category="${name}" tabindex="0" role="button" aria-label="Shop ${name}">
      <img src="${image}" alt="${name}" loading="lazy"><b>${name}</b><small>${sub}</small>
    </article>`).join("");
  $("#categoryGrid").querySelectorAll(".category-card").forEach(card => {
    const choose = () => { activeFilter = card.dataset.category; renderFilters(); renderProducts(); $("#shop").scrollIntoView({behavior:"smooth"}); };
    card.addEventListener("click",choose);
    card.addEventListener("keydown",e => {if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}});
  });
}
function renderFilters(){
  const names = ["All",...categories.map(c=>c[0])];
  $("#filterList").innerHTML = names.map(name => `<button class="filter-chip ${activeFilter===name?"active":""}" data-filter="${name}">${name==="All"?"All Products":name}</button>`).join("");
  $("#filterList").querySelectorAll("button").forEach(button => button.addEventListener("click",()=>{
    activeFilter=button.dataset.filter;renderFilters();renderProducts();
  }));
}
function renderProducts(){
  const term = $("#searchInput").value.trim().toLowerCase();
  const shown = products.filter(p => (activeFilter==="All"||p.category===activeFilter) && (p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term)));
  $("#productCount").textContent = `${shown.length} products`;
  $("#productGrid").innerHTML = shown.length ? shown.map(p=>`
    <article class="product-card" data-id="${p.id}">
      <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info"><span class="product-tag">${p.tag}</span><h3>${p.name}</h3>
        <select class="weight-select" aria-label="Choose weight for ${p.name}">${Object.keys(p.prices).map(w=>`<option value="${w}">${w}</option>`).join("")}</select>
        <div class="price-line"><b class="current-price">${money(p.prices["250g"])}</b>${p.old?`<span class="old-price">${money(p.old)}</span><span class="discount">SPECIAL PRICE</span>`:""}</div>
        <div class="product-actions"><button class="add-btn">Add to Cart</button><button class="buy-btn">Buy Now</button></div>
      </div>
    </article>`).join("") : `<p class="empty-cart">No products found. Try another search.</p>`;
  $("#productGrid").querySelectorAll(".product-card").forEach(card=>{
    const product=products.find(p=>p.id===Number(card.dataset.id));
    const select=card.querySelector("select");
    const updatePrice=()=>card.querySelector(".current-price").textContent=money(product.prices[select.value]);
    select.addEventListener("change",updatePrice);
    card.querySelector(".add-btn").addEventListener("click",()=>addToCart(product,select.value));
    card.querySelector(".buy-btn").addEventListener("click",()=>{addToCart(product,select.value);openCart();});
  });
}
function addToCart(product,weight){
  const found=cart.find(item=>item.id===product.id&&item.weight===weight);
  if(found)found.qty++;else cart.push({id:product.id,weight,qty:1});
  renderCart();showToast(`${product.name} added to your cart`);
}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  const total=cart.reduce((sum,item)=>{const p=products.find(p=>p.id===item.id);return sum+p.prices[item.weight]*item.qty;},0);
  $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);
  $("#cartItems").innerHTML=cart.length?cart.map(item=>{
    const p=products.find(p=>p.id===item.id);
    return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${item.weight} · ${money(p.prices[item.weight])}</small><div class="qty-controls"><button data-action="minus" data-id="${p.id}" data-weight="${item.weight}" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-action="plus" data-id="${p.id}" data-weight="${item.weight}" aria-label="Increase quantity">+</button><button data-action="remove" data-id="${p.id}" data-weight="${item.weight}" aria-label="Remove item">×</button></div></div><span class="cart-item-price">${money(p.prices[item.weight]*item.qty)}</span></div>`;
  }).join(""):`<p class="empty-cart">Your cart is waiting for something good.</p>`;
  $("#cartItems").querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
    const item=cart.find(i=>i.id===Number(button.dataset.id)&&i.weight===button.dataset.weight);
    if(!item)return;
    if(button.dataset.action==="plus")item.qty++;
    if(button.dataset.action==="minus")item.qty--;
    if(button.dataset.action==="remove"||item.qty<=0)cart=cart.filter(i=>i!==item);
    renderCart();
  }));
}
function openCart(){$("#cartDrawer").classList.add("open");$("#cartOverlay").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#cartOverlay").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2200);}
function orderOnWhatsApp(){
  if(!cart.length){showToast("Your cart is empty");return;}
  const lines=cart.map(item=>{const p=products.find(p=>p.id===item.id);return `• ${p.name} (${item.weight}) x ${item.qty} — ${money(p.prices[item.weight]*item.qty)}`;});
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).prices[item.weight]*item.qty,0);
  const message=`Hello Dry Fruits House! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\nPlease confirm availability, delivery charges and payment details.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
$("#searchInput").addEventListener("input",renderProducts);
$("#cartButton").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
$("#cartOverlay").addEventListener("click",closeCart);
$("#checkoutButton").addEventListener("click",orderOnWhatsApp);
$("#contactWhatsapp").href=`https://wa.me/${WHATSAPP_NUMBER}`;
$("#menuToggle").addEventListener("click",()=>{
  const nav=$("#mainNav"),open=nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded",String(open));
  $("#menuToggle").textContent=open?"×":"☰";
});
$("#mainNav").querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");$("#menuToggle").textContent="☰";}));
$("#year").textContent=new Date().getFullYear();
renderCategories();renderFilters();renderProducts();renderCart();

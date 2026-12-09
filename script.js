let items = [
  ["Notebook",80,"https://unsplash.com"],
  ["Pens",50,"https://unsplash.com"],
  ["Pencils",30,"https://unsplash.com"],
  ["Erasers",20,"https://unsplash.com"],
  ["Highlighters",60,"https://unsplash.com"],
  ["Geometry Box",120,"https://unsplash.com"],
  ["Ruler",25,"https://unsplash.com"]
], cart = [];

function go(id) { document.querySelectorAll(".page").forEach(p => p.hidden = true); document.getElementById(id).hidden = false; }

grid.innerHTML = items.map((p, i) => `<div class="box" style="text-align:center"><img src="${p[2]}"><h3>${p[0]}</h3><p>₹${p[1]}</p><button class="btn" onclick="add(${i})">Buy Now</button></div>`).join("");

function add(i) {
  cart.push(items[i]); cnt.innerText = cart.length;
  clist.innerHTML = cart.map(c => `<p>• ${c[0]} — ₹${c[1]}</p>`).join("");
  tot.innerText = cart.reduce((s, c) => s + c[1], 0); go("cart");
}

function order() {
  if (!cart.length) return alert("Cart empty!");
  olist.innerHTML = `<b>Order #PP12345 — On the Way</b><br>● Placed ── ● Shipped ── ○ Delivery<hr>${clist.innerHTML}<h4>Total: ₹${tot.innerText}</h4>`;
  cart = []; cnt.innerText = 0; clist.innerHTML = "Empty"; tot.innerText = 0; alert("Order Placed!"); go("orders");
}

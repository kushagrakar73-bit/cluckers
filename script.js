/* Cluckers Fried Chicken – shared script (menu data, filters, order builder, contact form) */
var PHONE_DISPLAY = "0712 662 5566";
var PHONE_TEL = "+917126625566";
var CATEGORIES = ["Fried Chicken", "Starters", "Burgers", "Wraps & Bites", "Combos"];
var CAT_IMG = {"Fried Chicken":"images/hero.jpg","Starters":"images/strips.jpg","Burgers":"images/burger.jpg","Wraps & Bites":"images/wrap.jpg","Combos":"images/combo.jpg"};
var MENU = [
  {name:"Chicken Crunchy (1 pc)",price:95,category:"Fried Chicken"},
  {name:"Chicken Crunchy (2 pcs)",price:175,category:"Fried Chicken"},
  {name:"Chicken Crunchy (4 pcs)",price:325,category:"Fried Chicken"},
  {name:"Chicken Crunchy (6 pcs)",price:495,category:"Fried Chicken"},
  {name:"Chicken Crunchy (8 pcs)",price:635,category:"Fried Chicken"},
  {name:"Chicken Crunchy (12 pcs)",price:935,category:"Fried Chicken"},
  {name:"Hotmix",price:225,category:"Fried Chicken"},
  {name:"Chicken Popcorn",price:190,category:"Starters"},
  {name:"Boneless Strips",price:145,category:"Starters"},
  {name:"Chicken Nuggets (6 pcs)",price:120,category:"Starters"},
  {name:"Crispy Prawns (8 pcs)",price:250,category:"Starters"},
  {name:"Paneer Royal",price:140,category:"Starters",veg:true},
  {name:"Mayonnaise Dip",price:25,category:"Starters",veg:true},
  {name:"Spicy Mayonnaise Dip",price:25,category:"Starters",veg:true},
  {name:"Chicken Delight Burger (small)",price:80,category:"Burgers"},
  {name:"Kabab Burger (single)",price:130,category:"Burgers"},
  {name:"Chicken Jalapeno Burger (single)",price:140,category:"Burgers"},
  {name:"Prawns Burger (single)",price:150,category:"Burgers"},
  {name:"Fish Fillet Burger (single)",price:150,category:"Burgers"},
  {name:"Chicken Royal Burger (single)",price:180,category:"Burgers"},
  {name:"Dual Crunchy Burger",price:180,category:"Burgers"},
  {name:"Paneer Wrap",price:110,category:"Wraps & Bites",veg:true},
  {name:"Veg Mixed Wrap",price:110,category:"Wraps & Bites",veg:true},
  {name:"Chicken Kabab Wrap",price:135,category:"Wraps & Bites"},
  {name:"Prawns Wrap",price:140,category:"Wraps & Bites"},
  {name:"Chicken Hot Dog",price:140,category:"Wraps & Bites"},
  {name:"Crispy Chicken Sandwich",price:135,category:"Wraps & Bites"},
  {name:"Paneer Royale Meal",price:225,category:"Combos",veg:true},
  {name:"Chicken Patty Burger + Fries + Pepsi 250ml",price:235,category:"Combos"},
  {name:"Lite Combo (Popcorn + Delight Burger + Pepsi + Spicy Mayo)",price:315,category:"Combos"}
];

/* ---------- order (saved in the browser so it follows you across pages) ---------- */
var order = {};
try { order = JSON.parse(localStorage.getItem("cluckers-order")) || {}; } catch (e) { order = {}; }
function saveOrder(){ try { localStorage.setItem("cluckers-order", JSON.stringify(order)); } catch (e) {} }
function priceOf(n){ for (var i=0;i<MENU.length;i++) if (MENU[i].name===n) return MENU[i].price; return 0; }
function count(){ var c=0; for (var k in order) c+=order[k]; return c; }
function total(){ var t=0; for (var k in order) t+=priceOf(k)*order[k]; return t; }
function change(name,d){ var n=Math.max(0,(order[name]||0)+d); if(n===0) delete order[name]; else order[name]=n; saveOrder(); renderMenu(); renderOrder(); }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }

/* ---------- menu page ---------- */
var cat = "All", vegOnly = false, q = "";
function renderMenu(){
  var list = document.getElementById("items"); if (!list) return;
  var cats = document.querySelectorAll(".cat");
  for (var i=0;i<cats.length;i++) cats[i].classList.toggle("on", cats[i].dataset.cat===cat);
  document.getElementById("all").classList.toggle("on", cat==="All");
  var items = MENU.filter(function(i){ return (cat==="All"||i.category===cat) && (!vegOnly||i.veg) && i.name.toLowerCase().indexOf(q.toLowerCase())>-1; });
  list.innerHTML = items.length ? items.map(function(i){
    var n = order[i.name]||0, nm = esc(i.name);
    var ctrl = n===0 ? '<button class="qbtn" data-add="'+nm+'" aria-label="Add '+nm+'">+</button>'
      : '<div class="stepper"><button data-rem="'+nm+'" aria-label="Remove '+nm+'">−</button><b>'+n+'</b><button data-add="'+nm+'" aria-label="Add '+nm+'">+</button></div>';
    return '<li class="item"><div><span class="dot'+(i.veg?' v':'')+'" aria-label="'+(i.veg?'Veg':'Non-veg')+'"></span><b>'+nm+'</b><small>'+i.category+'</small></div><div class="right"><span class="display price">₹'+i.price+'</span>'+ctrl+'</div></li>';
  }).join("") : '<li class="empty">No dishes match.</li>';
}
function setupMenu(){
  var list = document.getElementById("items"); if (!list) return;
  var catBox = document.getElementById("cats");
  catBox.innerHTML = CATEGORIES.map(function(c){ return '<button class="cat" data-cat="'+c+'"><img src="'+CAT_IMG[c]+'" alt="" loading="lazy"><span class="display">'+c+'</span></button>'; }).join("");
  catBox.addEventListener("click", function(e){ var b=e.target.closest(".cat"); if(!b) return; cat = cat===b.dataset.cat ? "All" : b.dataset.cat; renderMenu(); });
  document.getElementById("all").onclick = function(){ cat="All"; renderMenu(); };
  document.getElementById("veg").onchange = function(e){ vegOnly=e.target.checked; renderMenu(); };
  document.getElementById("q").oninput = function(e){ q=e.target.value; renderMenu(); };
  list.addEventListener("click", function(e){ var a=e.target.closest("[data-add]"), r=e.target.closest("[data-rem]"); if(a) change(a.dataset.add,1); if(r) change(r.dataset.rem,-1); });
  var hash = decodeURIComponent(location.hash.slice(1)); if (CATEGORIES.indexOf(hash)>-1) cat = hash;
  renderMenu();
}

/* ---------- order panel (all pages) ---------- */
function renderOrder(){
  var fab = document.getElementById("fab"); if (!fab) return;
  var c = count();
  fab.style.display = c>0 ? "inline-flex" : "none";
  fab.textContent = "🛍 " + c + " item" + (c===1?"":"s") + " · ₹" + total();
  var ul = document.getElementById("olist");
  ul.innerHTML = MENU.filter(function(i){return order[i.name];}).map(function(i){ return '<li><span>'+order[i.name]+' × '+esc(i.name)+'</span><b>₹'+(order[i.name]*i.price)+'</b></li>'; }).join("") || '<li class="empty">Your order is empty.</li>';
  document.getElementById("otot").textContent = "₹" + total();
  if (c===0) closeOrder();
}
function closeOrder(){ var o=document.getElementById("overlay"); if(o) o.classList.remove("open"); }
function setupOrder(){
  var body = document.body;
  body.insertAdjacentHTML("beforeend",
    '<button id="fab" class="btn btn-p fab"></button>' +
    '<div id="overlay" class="overlay"><div class="dialog" role="dialog" aria-label="Your order"><div class="top"><h3 class="display">Your order</h3><button class="x" id="ox" aria-label="Close">✕</button></div>' +
    '<ul id="olist" class="olist"></ul><div class="total"><span>Total</span><span id="otot"></span></div>' +
    '<a class="btn btn-p" href="tel:'+PHONE_TEL+'">📞 Call '+PHONE_DISPLAY+' to place it</a>' +
    '<button class="btn btn-o" id="oclear">Clear order</button><p class="note">Read this list to us on the phone. Prices in ₹, taxes extra.</p></div></div>');
  document.getElementById("fab").onclick = function(){ document.getElementById("overlay").classList.add("open"); };
  document.getElementById("ox").onclick = closeOrder;
  document.getElementById("overlay").onclick = function(e){ if(e.target.id==="overlay") closeOrder(); };
  document.getElementById("oclear").onclick = function(){ order={}; saveOrder(); renderMenu(); renderOrder(); };
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeOrder(); });
  renderOrder();
}

/* ---------- contact / feedback form ---------- */
function setupForm(){
  var f = document.getElementById("contact-form"); if (!f) return;
  f.addEventListener("submit", function(e){
    e.preventDefault();
    var ok = true;
    function check(id, test, msg){ var el=document.getElementById(id), er=document.getElementById(id+"-err"); var bad=!test(el.value.trim()); er.textContent = bad?msg:""; if(bad) ok=false; }
    check("name", function(v){return v.length>=2;}, "Please enter your name.");
    check("phone", function(v){return /^[0-9+\s-]{10,15}$/.test(v);}, "Enter a valid 10-digit phone number.");
    check("email", function(v){return v==="" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}, "Enter a valid email or leave it blank.");
    check("message", function(v){return v.length>=5;}, "Please write a short message.");
    if (!ok) return;
    var entry = {name:f.name.value, phone:f.phone.value, email:f.email.value, type:f.type.value, rating:f.rating.value, message:f.message.value, at:new Date().toISOString()};
    try { var all = JSON.parse(localStorage.getItem("cluckers-feedback")||"[]"); all.push(entry); localStorage.setItem("cluckers-feedback", JSON.stringify(all)); } catch(err) {}
    var box = document.getElementById("ok");
    box.textContent = "Thanks, " + entry.name + "! Your " + entry.type.toLowerCase() + " has been recorded. For anything urgent please call " + PHONE_DISPLAY + ".";
    box.style.display = "block"; f.reset();
  });
}

/* ---------- mobile nav + year ---------- */
document.addEventListener("DOMContentLoaded", function(){
  var t = document.querySelector(".menu-toggle"), l = document.querySelector(".links");
  if (t) t.onclick = function(){ l.classList.toggle("open"); t.setAttribute("aria-expanded", l.classList.contains("open")); };
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  setupMenu(); setupOrder(); setupForm();
});

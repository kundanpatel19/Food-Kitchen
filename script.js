
let foods=[
{name:"Burger",price:150,category:"Burgers",img:"burger.webp"},
{name:"Cheese Burger",price:180,category:"Burgers",img:"chij burger copy.jpeg"},
{name:"Veg Burger",price:120,category:"Burgers",img:"image.png"},
{name:"Pizza",price:300,category:"Pizza",img:"fimage2.jpeg"},
{name:"Fries",price:100,category:"Snacks",img:"image copy 3.png"},
{name:"Peri Peri Fries",price:140,category:"Snacks",img:"image copy 2.png"},
{name:"Sandwich",price:120,category:"Snacks",img:"image copy 4.png"},
{name:"Grilled Sandwich",price:150,category:"Snacks",img:"image copy 5.png"},
{name:"Biryani",price:250,category:"Meals",img:"image copy 6.png"},
{name:"Paneer Biryani",price:270,category:"Meals",img:"image copy 7.png"},
{name:"Noodles",price:180,category:"Meals",img:"image copy 8.png"},
{name:"Fried Rice",price:200,category:"Meals",img:"image copy 9.png"},
{name:"Pasta",price:220,category:"Meals",img:"image copy 10.png"},
{name:"Cake",price:200,category:"Desserts",img:"image copy 11.png"},
{name:"Ice Cream",price:120,category:"Desserts",img:"image copy 12.png"},
{name:"Cold Coffee",price:130,category:"Drinks",img:"image copy 13.png"},
{name:"Milkshake",price:160,category:"Drinks",img:"image copy 14.png"},
{name:"Mojito",price:140,category:"Drinks",img:"image copy 15.png"}
];

/* ================= GLOBAL ================= */
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let user = localStorage.getItem('user');
let currentFilter = "All";

/* ================= PAGE SWITCH ================= */
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');

  if(id === 'restaurantPage'){
    renderRestaurants();
  }
}

/* ================= RENDER FOODS ================= */
function renderFoods(){
  let list=document.getElementById('foodList');
  let search=document.getElementById('search').value.toLowerCase();

  list.innerHTML='';

  foods
  .filter(f => 
    (currentFilter === "All" || f.category === currentFilter) &&
    f.name.toLowerCase().includes(search)
  )
  .forEach((f,i)=>{
    let div=document.createElement('div');
    div.className='card';

    div.innerHTML=`
    <img src="${f.img}">
    <div class='card-content'>
    <h3>${f.name}</h3>
    <p>₹${f.price}</p>
    <button onclick='addToCart(${i})'>Add</button>
    </div>
    `;

    list.appendChild(div);
  });
}

/* ================= FILTER BUTTONS ================= */
window.onload = () => {
  document.querySelectorAll('.filters button').forEach(btn=>{
    btn.onclick = () => {
      document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');

      currentFilter = btn.innerText;
      renderFoods();
    };
  });
};

/* ================= ADD TO CART ================= */
function addToCart(i){
  let item = foods[i];
  let found = cart.find(c => c.name === item.name);

  if(found){
    found.qty++;
  }else{
    cart.push({...item, qty:1});
  }

  saveCart();
  showToast("Added to cart 🛒");
}

/* ================= SAVE CART ================= */
function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
}

/* ================= UPDATE CART ================= */
function updateCart(){
  let list=document.getElementById('cartItems');
  list.innerHTML='';

  let total=0;

  cart.forEach((c,index)=>{
    let div=document.createElement('div');
    div.className='cart-item';

    div.innerHTML=`
    <span>${c.name}</span>
    <div>
      <button onclick="changeQty(${index},-1)">-</button>
      ${c.qty}
      <button onclick="changeQty(${index},1)">+</button>
    </div>
    <span>₹${c.price * c.qty}</span>
    `;

    list.appendChild(div);
    total += c.price * c.qty;
  });

  document.getElementById('total').innerText = total;
}

/* ================= CHANGE QTY ================= */
function changeQty(i,delta){
  cart[i].qty += delta;

  if(cart[i].qty <= 0){
    cart.splice(i,1);
  }

  saveCart();
}

/* ================= CLEAR CART ================= */
function clearCart(){
  cart=[];
  saveCart();
}

/* ================= CHECKOUT ================= */
function checkout(){
  if(cart.length===0){
    alert("Cart is empty!");
    return;
  }
  document.getElementById('modal').classList.remove('hidden');
}

/* ================= PLACE ORDER ================= */
function placeOrder(){
  let address=document.getElementById('address').value;

  if(!address){
    alert("Enter address!");
    return;
  }

  alert("Order placed successfully 🎉");
  cart=[];
  saveCart();
  document.getElementById('modal').classList.add('hidden');
}

/* ================= LOGIN ================= */
function toggleAuth(){
  if(user){
    localStorage.removeItem('user');
    user=null;
  }else{
    let name=prompt("Enter your name");
    if(name){
      localStorage.setItem('user',name);
      user=name;
    }
  }
  updateAuth();
}

/* ================= UPDATE AUTH ================= */
function updateAuth(){
  document.getElementById('authBtn').innerText =
  user ? `Logout (${user})` : "Login";
}

/* ================= THEME ================= */
function toggleTheme(){
  document.body.classList.toggle('light');
}

/* ================= RESTAURANTS ================= */
let restaurants = [
{name:"Patel Da Dhaba", cuisine:"Pagrawad kalan", img:"image copy 16.png"},
{name:"Chandravanshi Restaurant", cuisine:"Polay Kalan", img:"image copy 17.png"},
{name:"Hari Om", cuisine:"Pagrawad kalan", img:"image copy 18.png"},
{name:"Mahakal Restaurant", cuisine:"Badodiya", img:"image copy 19.png"},
{name:"Subh Cafe", cuisine:"Polay Kalan", img:"image copy 20.png"}
];

/* ================= RENDER RESTAURANTS ================= */
function renderRestaurants(){
  let list = document.getElementById('restaurantList');
  list.innerHTML = '';

  restaurants.forEach(r=>{
    let div = document.createElement('div');
    div.className = 'restaurant-card';

    div.innerHTML = `
    <img src="${r.img}">
    <div class="restaurant-card-content">
    <h3>${r.name}</h3>
    <p>${r.cuisine}</p>
    </div>
    `;

    list.appendChild(div);
  });
}

function sendMessage(e){
  e.preventDefault();

  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;

  alert(`Thank you ${name}! We will contact you soon 📩`);

  document.querySelector('#contactPage form').reset();
}

/* ================= TOAST ================= */
function showToast(msg){
  let toast=document.createElement('div');
  toast.innerText=msg;

  toast.style.position='fixed';
  toast.style.bottom='20px';
  toast.style.left='20px';
  toast.style.background='#000';
  toast.style.color='#fff';
  toast.style.padding='10px';
  toast.style.borderRadius='5px';

  document.body.appendChild(toast);

  setTimeout(()=>toast.remove(),2000);
}

/* ================= INIT ================= */
renderFoods();
updateCart();
updateAuth();
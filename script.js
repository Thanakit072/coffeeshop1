let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ============================= */
/* ระบบสินค้า */
/* ============================= */

let defaultProducts = [
    {
        name: "อเมริกาโน่",
        price: 60,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnajDqYiOzjcytnRDAVYMZ5QszNVkrnFnDzA&s"
    },
    {
        name: "ลาเต้",
        price: 70,
        image: "https://s359.kapook.com/pagebuilder/95bcea87-d77c-4236-9cb2-39229c61b15c.jpg"
    },
    {
        name: "คาปูชิโน่",
        price: 75,
        image: "https://mooyoo.co.th/wp-content/uploads/2022/07/new2-product-drinks-1-9.png"
    }
];

let storedProducts = JSON.parse(localStorage.getItem("products"));
let products = (storedProducts && storedProducts[0]?.image) ? storedProducts : defaultProducts;

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadProducts() {
    let container = document.getElementById("productContainer");
    if(!container) return;

    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
        <div class="card">
            <img src="${product.image}" style="width:100%; height:180px; object-fit:cover; border-radius:10px;">
            <h3>${product.name}</h3>
            <p>${product.price} บาท</p>
            <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                เพิ่มลงตะกร้า
            </button>
        </div>`;
    });
}

function addToCart(name, price, image) {
    cart.push({name, price, image});
    saveCart();
    displayCart();
    alert("เพิ่มสินค้าแล้ว");
}

function displayCart() {
    let cartList = document.getElementById("cartItems");
    let totalPrice = document.getElementById("totalPrice");
    if(!cartList) return;

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        cartList.innerHTML += `
            <li style="margin-bottom:10px;">
                <img src="${item.image}" style="width:50px;height:50px;object-fit:cover;border-radius:8px;">
                ${item.name} - ${item.price} บาท
            </li>`;
    });

    totalPrice.textContent = total;
}

function goToCheckout() {
    if(cart.length === 0){
        alert("ยังไม่มีสินค้าในตะกร้า");
        return;
    }
    window.location.href = "checkout.html";
}

function loadCheckout() {
    let list = document.getElementById("checkoutList");
    let totalText = document.getElementById("checkoutTotal");
    if(!list) return;

    list.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        list.innerHTML += `
            <li style="margin-bottom:15px;">
                <img src="${item.image}" style="width:60px;height:60px;object-fit:cover;border-radius:10px;">
                ${item.name} - ${item.price} บาท
            </li>`;
    });

    totalText.textContent = total;
}

function payNow() {
    alert("ชำระเงินสำเร็จ ☕");
    cart = [];
    saveCart();
    window.location.href = "index.html";
}

/* ============================= */
/* ระบบสมัครสมาชิก */
/* ============================= */

function register(event){
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    localStorage.setItem("user", JSON.stringify({username, password}));

    alert("สมัครสมาชิกสำเร็จ");
    window.location.href = "login.html";
}

/* ============================= */
/* ระบบ Login */
/* ============================= */

function login(event){
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if(storedUser && 
       username === storedUser.username && 
       password === storedUser.password){

        alert("เข้าสู่ระบบสำเร็จ");
        window.location.href = "index.html";
    } else {
        alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
}

window.onload = function(){
    loadProducts();
    displayCart();
    loadCheckout();
};
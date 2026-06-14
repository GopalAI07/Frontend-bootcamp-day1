localStorage.setItem("model","honda")
localStorage.setItem("price",100000)

const getdata=[localStorage.getItem("model"),localStorage.getItem("price")]
console.log("data",getdata)

localStorage.removeItem("price")
console.log("data",getdata)

localStorage.clear()
console.log("data",getdata)


sessionStorage.setItem("cartItems", "5");


const items = sessionStorage.getItem("cartItems");
console.log(items);

sessionStorage.removeItem("cartItems");

sessionStorage.clear();

let user={name:"raj",age:15,country:"USA"}
localStorage.setItem("user",JSON.stringify(user))

const userdata=JSON.parse(localStorage.getItem("user"))
console.log(userdata.name)

//Toggle Dark Mode
const body=document.body
const togglebtn=document.getElementById("theme")


const savedTheme=localStorage.getItem("theme") || "light"
body.className=savedTheme;
updateButtonText();

togglebtn.addEventListener("click",function() {
    if (body.className ==="light"){
        body.className="dark"
        localStorage.setItem("theme","dark")
    }
    else{
        body.className="light"
        localStorage.setItem("theme","light")
    }
    
    updateButtonText()
});

function updateButtonText() {
        togglebtn.textContent =
          body.className === "light"
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
      }

//Shopping Cart
let cart=JSON.parse(localStorage.getItem("cart")) || []

function addToCart(name,price){
    const item={name,price,id:Date.now()}
    cart.push(item)
    saveCart()
    displayCart()

}


function removeFromCart(id){
    cart=cart.filter((item)=> item.id !== id)
    saveCart()
    displayCart()
}

function clearCart(){
    cart=[]
    saveCart()
    displayCart()
}

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart))

}

function displayCart(){
    const cartItems=document.getElementById("cartItems")
    const totalE1=document.getElementById("total")

    if(cart.length === 0){
        cartItems.innerHTML = "<p>Cart is empty</p>"
        totalEl.textContent = "Total: $0"
        return
    }

    cartItems.innerHTML = cart
          .map(
            (item) => `
        <div class="cart-item">
          <span>${item.name} - $${item.price}</span>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      `
          )
          .join("")
    
   const total = cart.reduce((sum, item) => sum + item.price);
   totalEl.textContent = `Total: $${total}`;
}

displayCart()
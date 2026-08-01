console.log("Yassoum Store");


let cart = 0;

const cartNumber = document.getElementById("cart");
const buyButtons = document.querySelectorAll(".buy");

buyButtons.forEach(button => {

  button.addEventListener("click", () => {

    cart++;

    cartNumber.textContent = cart;

    alert("Produit ajouté au panier 🛒");

  });

});



// Dark Mode

const darkButton = document.getElementById("dark");

darkButton.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

});



// Favoris

const favButtons = document.querySelectorAll(".fav");


favButtons.forEach(button=>{

  button.addEventListener("click",()=>{

    button.classList.toggle("active");

    if(button.classList.contains("active")){
      button.textContent="❤️";
    }
    else{
      button.textContent="🤍";
    }

  });

});

let products = JSON.parse(localStorage.getItem("products")) || [];

// Selectors
let row = document.querySelector(".row");
let showProducts = () => {
  products.forEach((el, index) => {
    el.image = "https://m.media-amazon.com/images/I/61Da45h7jCL._AC_SX342_SY445_QL70_ML2_.jpg";
    let item = `
    <div class = "col-md-3 mb-3">
      <div class = "card rounded-5">
      <img class = "card-img-top rounded-5" src="${el.image}" alt="">
      <div class = "card-body">
        <h3 class = "card-title">${el.name}</h3>
        <p class = "card-text">${el.price}EGP</p>
      </div>
      <div class = "card-footer d-grid rounded-5">
      <button class = "btn btn-primary">Buy</button>
      </div>
      </div>
    </div>
    `;
    row.innerHTML += item;
  });
};

showProducts();

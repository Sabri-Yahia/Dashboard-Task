let products = JSON.parse(localStorage.getItem("products")) || [];

// selectors
let table = document.querySelector("table tbody");
let indexProduct = null;
// Modal 1
let modal = document.querySelector("#modal");
let productName = document.querySelector("#productName");
let productPrice = document.querySelector("#productPrice");
let productQty = document.querySelector("#productQty");
// Modal 2
let modal2 = document.querySelector("#modal2");
let productName2 = document.querySelector("#productName2");
let productPrice2 = document.querySelector("#productPrice2");
let productQty2 = document.querySelector("#productQty2");

// Show
let showProducts = () => {
  table.innerHTML = "";
  products.forEach((el, index) => {
    let row = `
    <tr>
      <td>${index + 1}</td>
      <td>${el.name}</td>
      <td>${el.price} EGP</td>
      <td>${el.qty}</td>
      <td>
        <div>
        <button onclick = "deleteProduct(${index})" class = "btn btn-danger">Delete</button>
        <button onclick = "openModal2(${index})" class = "btn btn-warning">Edit</button>
        </div>
      </td>
    </tr>
  `;
    table.innerHTML += row;
  });
  localStorage.setItem("products", JSON.stringify(products));
};

// Add
let openModal = () => {
  modal.classList.replace("d-none", "d-flex");
};

let closeModal = () => {
  modal.classList.replace("d-flex", "d-none");
};

let saveNewProduct = () => {
  let newProduct = {
    name: productName.value,
    price: +productPrice.value,
    qty: +productQty.value,
  };
  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  showProducts();
  productName.value = "";
  productPrice.value = "";
  productQty.value = "";
  closeModal();
  swal.fire({
    icon: "success",
    text: "New Product Added Successfully",
  });
};

// Delete
let deleteProduct = (index) => {
  swal
    .fire({
      icon: "question",
      title: "Delete This Product ?",
      text: "this product will deleted for ever",
      confirmButtonText: "Yes , Delete it",
      showDenyButton: true,
      denyButtonText: "No , Not Now",
    })
    .then((res) => {
      if (res.isConfirmed) {
        products.splice(index, 1);
        showProducts();
      }
    });
};

// Edit
let openModal2 = (index) => {
  indexProduct = index;
  modal2.classList.replace("d-none", "d-flex");
  productName2.value = products[index].name;
  productPrice2.value = products[index].price;
  productQty2.value = products[index].qty;
};

let closeModal2 = () => {
  modal2.classList.replace("d-flex", "d-none");
};
let editProduct = () => {
  let newProduct = {
    name: productName2.value,
    price: +productPrice2.value,
    qty: +productQty2.value,
  };
  products[indexProduct] = newProduct;
  localStorage.setItem("products", JSON.stringify(products));
  showProducts();
  closeModal2();
  swal.fire({
    icon: "success",
    text: "Product Edited Successfully",
  });
};

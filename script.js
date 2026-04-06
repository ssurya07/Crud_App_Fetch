const API = "https://69cdf3ba33a09f831b7cb176.mockapi.io/Prodect"; // 🔴 replace your API

// READ
function getProducts() {
  fetch(API)
    .then(res => res.json())
    .then(data => display(data))
    .catch(err => console.log(err));
}

// CREATE
function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;

  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, price })
  })
  .then(() => {
    getProducts();
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
  });
}

// UPDATE
function editProduct(id) {
  const name = prompt("Enter new name:");
  const price = prompt("Enter new price:");

  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, price })
  })
  .then(() => getProducts());
}

// DELETE
function deleteProduct(id) {
  fetch(`${API}/${id}`, {
    method: "DELETE"
  })
  .then(() => getProducts());
}

// DISPLAY
function display(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(item => {
    list.innerHTML += `
      <li>
        ${item.name} - ₹${item.price}
        <button onclick="editProduct(${item.id})">Edit</button>
        <button onclick="deleteProduct(${item.id})">Delete</button>
      </li>
    `;
  });
}

// INITIAL LOAD
getProducts();
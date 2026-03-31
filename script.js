let colorIndex = 0;
let loadedItems = 0;

const colors = [
  "linear-gradient(to right, #14080a, #130a0e)",
  "linear-gradient(to right, #59cdd6,#59cdd6)",
  "linear-gradient(to right, #0000ff, #300ec7)",
  "linear-gradient(to right, #ff00ff, #f266f7)",
  "linear-gradient(to right, #800080, #9a25b4)",
  "linear-gradient(to right, #008000, #066314)",
  "linear-gradient(to right, #ffc0cb, #efa7dd)",
  "linear-gradient(to right, white,black)",
  "linear-gradient(to right, #c98888, #ff6347)"
];

function changeColor() {
  document.body.style.background = colors[colorIndex];
  colorIndex = (colorIndex + 1) % colors.length;
}

function getData() {
  fetch('https://jsonplaceholder.typicode.com/todos')
    .then(res => res.json())
    .then(data => {
      const dataElement = document.getElementById("data");
      const itemsToAdd = 5;
      for (let i = loadedItems; i < loadedItems + itemsToAdd && i < data.length; i++) {
        const li = document.createElement('li');
        li.textContent = data[i].title;
        dataElement.appendChild(li);
      }
      loadedItems += itemsToAdd;
    });
}

function validate() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "") {
    alert("Please enter your name!");
    return false;
  }

  if (email === "") {
    alert("Please enter your email!");
    return false;
  }

  if (message === "") {
    alert("Please enter your message!");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}
let addNote = document.querySelector("#addBtn");
let crossBtn = document.querySelector("#crossBtn");
let saveNote = document.querySelector("#saveNote");

addNote.addEventListener("click", () => {
  let form = document.querySelector(".form");
  form.style.display = "block";
  let saveTilte = document.querySelector("#title");
  let saveDiscription = document.querySelector("#discriptionBox");
  saveTilte.value = "";
  saveDiscription.value = "";
});

crossBtn.addEventListener("click", () => {
  let form = document.querySelector(".form");
  form.style.display = "none";
});

saveNote.addEventListener("click", () => {
  let form = document.querySelector(".form");
  form.style.display = "none";

  let div = document.createElement("div");
  div.classList.add("newOne");
  let saveTilte = document.querySelector("#title");
  let saveDiscription = document.querySelector("#discriptionBox");
  div.innerHTML = `
    <h3>${saveTilte.value}</h3>
    <p>${saveDiscription.value}</p>
    <button>Delete</button>
    `;
  div.querySelector("button").addEventListener("click", () => {
    div.remove();
  });
  document.querySelector(".newNotes").appendChild(div);
});

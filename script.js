var popupOverlay = document.querySelector(".popup-overlay");
var popupBox = document.querySelector(".popup-box");
var addPopupButton = document.getElementById("add-popup-button");
var closePopupButton = document.getElementById("close-popup");

addPopupButton.addEventListener("click", function() {
    popupOverlay.style.display = "block";
    popupBox.style.display = "block";
});

closePopupButton.addEventListener("click", function() {
    popupOverlay.style.display = "none";
    popupBox.style.display = "none";
});

var addBookButton = document.getElementById("add-book");
var container = document.querySelector(".container");

addBookButton.addEventListener("click", function() {
    var title = document.getElementById("Book-Title-input").value;
    var author = document.getElementById("Book-Author-input").value;
    var description = document.getElementById("Book-Short-Description").value;

    if (title === "" || author === "") {
        alert("Please fill in the title and author");
        return;
    }

    var newBook = document.createElement("div");
    newBook.className = "book-container";
    newBook.innerHTML = `
        <h2>${title}</h2>
        <h5>${author}</h5>
        <p>${description}</p>
        <button>Delete</button>
    `;

    container.appendChild(newBook);

    // clear inputs and close popup
    document.getElementById("Book-Title-input").value = "";
    document.getElementById("Book-Author-input").value = "";
    document.getElementById("Book-Short-Description").value = "";
    popupOverlay.style.display = "none";
    popupBox.style.display = "none";
});
container.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON" && e.target.textContent === "Delete") {
        e.target.parentElement.remove();
    }
});
function saveBooks() {
    var books = [];
    document.querySelectorAll(".book-container").forEach(function(card) {
        books.push({
            title: card.querySelector("h2").textContent,
            author: card.querySelector("h5").textContent,
            description: card.querySelector("p").textContent
        });
    });
    localStorage.setItem("books", JSON.stringify(books));
}
function createBookCard(title, author, description) {
    var newBook = document.createElement("div");
    newBook.className = "book-container";
    newBook.innerHTML = `
        <h2>${title}</h2>
        <h5>${author}</h5>
        <p>${description}</p>
        <button>Delete</button>
    `;
    container.appendChild(newBook);
}
addBookButton.addEventListener("click", function() {
    var title = document.getElementById("Book-Title-input").value;
    var author = document.getElementById("Book-Author-input").value;
    var description = document.getElementById("Book-Short-Description").value;

    if (title === "" || author === "") {
        alert("Please fill in the title and author");
        return;
    }

    createBookCard(title, author, description);
    saveBooks();

    document.getElementById("Book-Title-input").value = "";
    document.getElementById("Book-Author-input").value = "";
    document.getElementById("Book-Short-Description").value = "";
    popupOverlay.style.display = "none";
    popupBox.style.display = "none";
});
container.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON" && e.target.textContent === "Delete") {
        e.target.parentElement.remove();
        saveBooks();
    }
});
window.addEventListener("DOMContentLoaded", function() {
    var saved = JSON.parse(localStorage.getItem("books")) || [];
    saved.forEach(function(book) {
        createBookCard(book.title, book.author, book.description);
    });
});
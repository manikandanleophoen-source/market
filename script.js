const books = [
];

const container = document.getElementById("booksContainer");

books.forEach(book => {

  container.innerHTML += `

    <div class="book-card">

      <img src="${book.image[0]}" alt="${book.name}">

      <div class="book-name">
        ${book.name}
      </div>

      <div class="book-price">
        ${book.price}
      </div>

    </div>

  `;

});
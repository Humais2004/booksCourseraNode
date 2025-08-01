// getBooks.js
const axios = require("axios");

async function getAllBooks() {
  try {
    const response = await axios.get("http://localhost:5000/");
    console.log("Books list:");
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching books:", error.message);
  }
}

getAllBooks();

module.exports = getAllBooks;

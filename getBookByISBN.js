// getBookByISBN.js
const axios = require("axios");

// Replace with the ISBN you want to search for
const isbnToSearch = "1";

async function getBookDetailsByISBN(isbn) {
  try {
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    console.log(`Details for book with ISBN ${isbn}:`);
    console.log(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log(`Book with ISBN ${isbn} not found.`);
    } else {
      console.error("Error fetching book details:", error.message);
    }
  }
}

getBookDetailsByISBN(isbnToSearch);

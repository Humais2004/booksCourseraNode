// getBooksByAuthor.js
const axios = require("axios");

// Replace with the author name you want to search for
const authorToSearch = "Chinua Achebe";

async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(
      `http://localhost:5000/author/${encodeURIComponent(author)}`
    );
    console.log(`Books by author "${author}":`);
    console.log(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log(`No books found for author "${author}".`);
    } else {
      console.error("Error fetching books by author:", error.message);
    }
  }
}

getBooksByAuthor(authorToSearch);

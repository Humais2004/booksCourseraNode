// getBooksByTitle.js
const axios = require("axios");

// Replace with the book title you want to search for
const titleToSearch = "Things Fall Apart";

async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
    console.log(`Books with title "${title}":`);
    console.log(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log(`No books found with the title "${title}".`);
    } else {
      console.error("Error fetching books by title:", error.message);
    }
  }
}

getBooksByTitle(titleToSearch);

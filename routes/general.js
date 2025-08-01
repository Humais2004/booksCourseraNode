const express = require("express");
let books = require("./bookdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  // Check if username and password are provided
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  // Check if username already exists
  const userExists = users.some((user) => user.username === username);

  if (userExists) {
    return res.status(409).json({ message: "Username already exists" });
  }

  // If all good, add user to users array
  users.push({ username, password });
  console.log("Users array:", users);

  return res.status(201).json({ message: "User registered successfully" });
});

// Get the book list available in the shop
public_users.get("/", function (req, res) {
  // Return the entire books object as JSON string
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;

  // Check if book exists
  if (books[isbn]) {
    return res.status(200).json(books[isbn]);
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

// Get book details based on author
public_users.get("/author/:author", function (req, res) {
  const author = req.params.author.toLowerCase();

  // Get all books keys
  const bookKeys = Object.keys(books);

  // Filter books that match the author (case-insensitive)
  const matchingBooks = bookKeys
    .filter((key) => books[key].author.toLowerCase() === author)
    .map((key) => books[key]);

  if (matchingBooks.length > 0) {
    return res.status(200).json(matchingBooks);
  } else {
    return res
      .status(404)
      .json({ message: "No books found for the given author" });
  }
});

// Get all books based on title
public_users.get("/title/:title", function (req, res) {
  const title = req.params.title.toLowerCase();

  // Get all book keys
  const bookKeys = Object.keys(books);

  // Filter books matching the title (case-insensitive)
  const matchingBooks = bookKeys
    .filter((key) => books[key].title.toLowerCase() === title)
    .map((key) => books[key]);

  if (matchingBooks.length > 0) {
    return res.status(200).json(matchingBooks);
  } else {
    return res
      .status(404)
      .json({ message: "No books found with the given title" });
  }
});

//  Get book review
public_users.get("/review/:isbn", function (req, res) {
  const isbn = req.params.isbn;

  // Check if the book exists
  if (books[isbn]) {
    // Return the reviews object for that book
    return res.status(200).json(books[isbn].reviews);
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;

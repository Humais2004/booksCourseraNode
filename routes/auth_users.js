const express = require("express");
const jwt = require("jsonwebtoken");
let books = require("./bookdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => {
  //returns boolean
  //write code to check is the username is valid
};

const authenticatedUser = (username, password) => {
  //returns boolean
  //write code to check if username and password match the one we have in records.
};

//only registered users can login
regd_users.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validate username and password presence
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }
  console.log("Users array:", users);

  // Check if user exists and password matches
  const user = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  // Create JWT payload
  const payload = {
    username: username,
  };

  // Sign the JWT token with secret and expiry (e.g., 1 hour)
  const accessToken = jwt.sign(payload, "access", { expiresIn: "1h" });

  // Save the token in session
  req.session.authorization = {
    accessToken,
  };

  return res
    .status(200)
    .json({ message: "User logged in successfully", accessToken });
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review; // review sent as query param
  const username = req.session.authorization.username; // username stored in session

  if (!review) {
    return res.status(400).json({ message: "Review text is required" });
  }

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  // Access the reviews object for the book (initialize if not present)
  if (!books[isbn].reviews) {
    books[isbn].reviews = {};
  }

  // Add or modify the review for this user
  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: "Review added/updated successfully",
    reviews: books[isbn].reviews,
  });
});
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!books[isbn].reviews || !books[isbn].reviews[username]) {
    return res.status(404).json({ message: "Review by user not found" });
  }

  // Delete the user's review
  delete books[isbn].reviews[username];

  return res.status(200).json({
    message: "Review deleted successfully",
    reviews: books[isbn].reviews,
  });
});

module.exports.users = users; // Export users array so others can access it
module.exports.authenticated = regd_users;
module.exports.isValid = isValid;

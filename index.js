const express = require("express");
const jwt = require("jsonwebtoken");
const session = require("express-session");
const customer_routes = require("./routes/auth_users.js").authenticated;
const genl_routes = require("./routes/general.js").general;

const app = express();

app.use(express.json());

app.use(
  "/customer",
  session({
    secret: "fingerprint_customer",
    resave: true,
    saveUninitialized: true,
  })
);

app.use("/customer/auth/*", function auth(req, res, next) {
  // Check if user session exists and is valid
  if (
    req.session &&
    req.session.authorization &&
    req.session.authorization.accessToken
  ) {
    // If session exists, allow the request to proceed
    next();
  } else {
    // If no valid session, deny access
    return res.status(401).json({ message: "User not authenticated" });
  }
});

const PORT = 5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT, () => console.log("Server is running"));

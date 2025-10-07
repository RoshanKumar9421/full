const express = require('express');
const app = express();

// Lazy DB connection
let db;
app.use(async (req, res, next) => {
  if (!db) db = await connectToDB();
  next();
});

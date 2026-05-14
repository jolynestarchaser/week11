const cors = require("cors");
const express = require("express");
const app = express();
const port = 3000;
const genMate = [
  {
    name: "Joe",
    id: 1,
  },
  {
    name: "Bank",
    id: 2,
  },
  {
    name: "Fong",
    id: 3,
  },
  {
    name: "Prem",
    id: 4,
  },
  {
    name: "Ong",
    id: 5,
  },
  {
    name: "Winner",
    id: 6,
  },
];
app.use(cors());
app.get("/", (req, res) => {
  res.send("Welcome to genmate C");
});
app.get("/users", (req, res) => {
  res.send(genMate);
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

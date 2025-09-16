const express = require("express");
const app = express();
const PORT = 3000;

// lista statică (EntitatePrincipală)
const products = [
  { id: 1, name: "Laptop", price: 3000 },
  { id: 2, name: "Telefon", price: 1500 },
  { id: 3, name: "Căști", price: 300 },
  { id: 4, name: "Monitor", price: 800 },
  { id: 5, name: "Mouse", price: 150 },
  { id: 6, name: "Tastatură", price: 200 },
  { id: 7, name: "Imprimantă", price: 900 },
  { id: 8, name: "Tabletă", price: 1200 },
  { id: 9, name: "Webcam", price: 400 },
  { id: 10, name: "SSD", price: 600 },
];

// Endpoint nivel 5
app.get("/list", (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

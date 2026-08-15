const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Wireless Bluetooth Headphones",
            price: 1499,
            image: "https://via.placeholder.com/300x220?text=Headphones"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 1999,
            image: "https://via.placeholder.com/300x220?text=Smart+Watch"
        },
        {
            id: 3,
            name: "Laptop Backpack",
            price: 899,
            image: "https://via.placeholder.com/300x220?text=Backpack"
        },
        {
            id: 4,
            name: "Running Shoes",
            price: 1299,
            image: "https://via.placeholder.com/300x220?text=Shoes"
        },
        {
            id: 5,
            name: "Wireless Keyboard",
            price: 999,
            image: "https://via.placeholder.com/300x220?text=Keyboard"
        },
        {
            id: 6,
            name: "USB-C Fast Charger",
            price: 699,
            image: "https://via.placeholder.com/300x220?text=Charger"
        }
    ]);
});

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Amazon website running on port ${PORT}`);
});

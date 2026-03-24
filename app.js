const express = require('express');
const app = express();
const port = 3000

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10 },
    { id: 2, title: "1984", author: "George Orwell", price: 15 },
    { id: 3, title: "To Kill a Mockingbird", author: "HarperLee", price: 12 },
    { id: 4, title: "Moby Dick", author: "Herman Melville", price: 20 },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 8 }
];

app.get('/', (req, res) => {
    res.send("მოგესალმებით წიგნების მაღაზიაში!");
})

app.get('/api/books/:id', (req, res) => {
    const id = Number(req.params.id);
    if ( id <= 5 ){
        const book = books.find(book => book.id === id);
        res.json(book);
    } else {
        res.json({ "message": "წიგნი ვერ მოიძებნა" });
    }
})

app.get('/api/books', (req, res) => {
    const price = Number(req.query.maxPrice);
    const bookFilter = books.filter(book => book.price <= price);
    res.json(bookFilter);
})


app.listen(port, () => {
    console.log("Server is running on port 3000");
})
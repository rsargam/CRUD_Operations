const express = require('express');

const app = express();
app.use(express.json());

let bookstore = [
    { id: 1, name: "harry potter", author: "Rohan" },
    { id: 2, name: "hari", author: "Mohan" },
    { id: 3, name: "hurry", author: "Sohan" },
    { id: 4, name: "harnam", author: "Johan" },
    { id: 5, name: "harsan", author: "Sirohan" }
];

// ---------- READ ----------
app.get("/about", (req, res) => {
    res.send({ name: "aaryan", age: 20 });
});

app.get("/contact", (req, res) => {
    res.send("contact here");
});

app.get("/details", (req, res) => {
    res.send("every detail is covered here");
});

app.get("/book", (req, res) => {
    res.send(bookstore);
});

// ---------- CREATE ----------
app.post("/book", (req, res) => {
    const { name, author } = req.body;

    if (!name || !author) {
        return res.status(400).send("Name and author are required");
    }

    const newBook = {
        id: bookstore.length > 0 ? bookstore[bookstore.length - 1].id + 1 : 1,
        name,
        author
    };

    bookstore.push(newBook);
    res.status(201).send(newBook);
});

// ---------- UPDATE ----------
app.patch("/book/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = bookstore.find(info => info.id === bookId);

    if (!book) {
        return res.status(404).send("Book not found");
    }

    const { name, author } = req.body;
    if (name) book.name = name;
    if (author) book.author = author;

    res.send(book);
});

// ---------- DELETE ----------
app.delete("/book/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const index = bookstore.findIndex(info => info.id === bookId);

    if (index === -1) {
        return res.status(404).send("Book not found");
    }

    const deletedBook = bookstore.splice(index, 1);
    res.send({ message: "Book deleted successfully", deletedBook });
});

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});

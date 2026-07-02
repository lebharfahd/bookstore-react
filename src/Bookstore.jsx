// FILE: Bookstore.jsx
import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import Tooltip from "@mui/material/Tooltip";

const FIREBASE_URL = "https://bookstore-1c858-default-rtdb.firebaseio.com/books";

function Bookstore() {
  const [books, setBooks] = useState([]);
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
    isbn: "",
    price: ""
  });

  // Fetch all books
  const fetchBooks = async () => {
    const res = await fetch(`${FIREBASE_URL}.json`);
    const data = await res.json();

    if (!data) {
      setBooks([]);
      return;
    }

    const loaded = Object.entries(data).map(([id, value]) => ({
      id,
      ...value
    }));

    setBooks(loaded);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const inputChanged = (event) => {
    setBook({ ...book, [event.target.name]: event.target.value });
  };

  // Add new book
  const addBook = async () => {
    const res = await fetch(`${FIREBASE_URL}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book)
    });

    if (res.ok) {
      setBook({ title: "", author: "", year: "", isbn: "", price: "" });
      fetchBooks();
    }
  };

  // Delete one book
  const deleteBook = async (id) => {
    await fetch(`${FIREBASE_URL}/${id}.json`, {
      method: "DELETE"
    });
    fetchBooks();
  };

  // Clear all books
  const clearBooks = async () => {
    await fetch(`${FIREBASE_URL}.json`, {
      method: "DELETE"
    });
    fetchBooks();
  };

  const columns = [
    { field: "title", headerName: "Title", width: 220 },
    { field: "author", headerName: "Author", width: 180 },
    { field: "year", headerName: "Year", width: 100 },
    { field: "isbn", headerName: "ISBN", width: 160 },
    { field: "price", headerName: "Price", width: 100 },
    {
      field: "delete",
      headerName: "Delete",
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title="Delete book">
          <IconButton
            color="error"
            onClick={() => deleteBook(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Bookstore</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <TextField label="Title" name="title" value={book.title} onChange={inputChanged} size="small" />
        <TextField label="Author" name="author" value={book.author} onChange={inputChanged} size="small" />
        <TextField label="Year" name="year" value={book.year} onChange={inputChanged} size="small" />
        <TextField label="ISBN" name="isbn" value={book.isbn} onChange={inputChanged} size="small" />
        <TextField label="Price" name="price" value={book.price} onChange={inputChanged} size="small" />

        <Button variant="contained" color="primary" startIcon={<SaveIcon />} onClick={addBook}>
          Add book
        </Button>

        <Button variant="contained" color="secondary" onClick={clearBooks}>
          Clear all
        </Button>
      </div>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid rows={books} columns={columns} pageSize={5} rowsPerPageOptions={[5, 10]} />
      </div>
    </div>
  );
}

export default Bookstore;

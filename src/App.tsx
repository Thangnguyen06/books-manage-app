import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addBook, deleteBook, editBook } from "./features/booksSlice";

function App() {
  const books = useSelector((state) => state.books);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(editBook({ id: editingId, title, author, year: Number(year) }));
      setEditingId(null);
    } else {
      dispatch(addBook({ title, author, year: Number(year) }));
    }
    setTitle("");
    setAuthor("");
    setYear("");
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setYear(book.year);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Management</h1>

      <form onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Book" : "Add Book"}</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>

      <h3>List of Books</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.year}</td>
              <td>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button onClick={() => dispatch(deleteBook(b.id))}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

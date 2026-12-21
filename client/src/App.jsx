import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function getNotes() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load notes");
      const data = await response.json();
      setNotes(data);
      setMessage("");
    } catch (error) {
      setMessage("Unable to connect to server. Check that backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getNotes();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setMessage("Please enter both title and description.");
      return;
    }

    const noteData = { title, description };
    const url = editId ? `${API}/${editId}` : API;
    const method = editId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(noteData)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Something went wrong");

      setTitle("");
      setDescription("");
      setEditId(null);
      setMessage("");
      getNotes();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editNote(note) {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note._id);
    setMessage("");
  }

  async function deleteNote(id) {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete note");
      getNotes();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setTitle("");
    setDescription("");
    setEditId(null);
    setMessage("");
  }

  return (
    <div className="page">
      <header className="header">
        <div className="logo">✎</div>
        <div>
          <h1>QuickNotes</h1>
          <p>Your simple space for thoughts and ideas</p>
        </div>
      </header>

      <main>
        <section className="form-card">
          <h2>{editId ? "Edit your note" : "Create a new note"}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength="100"
            />
            <textarea
              placeholder="Write something..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              maxLength="2000"
            />
            <div className="form-buttons">
              <button type="submit">{editId ? "Update Note" : "Add Note"}</button>
              {editId && <button type="button" className="cancel" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>
          {message && <p className="message">{message}</p>}
        </section>

        <section className="notes-section">
          <div className="notes-heading">
            <h2>My Notes</h2>
            <span>{notes.length} {notes.length === 1 ? "note" : "notes"}</span>
          </div>

          {loading ? <p className="empty">Loading notes...</p> :
            notes.length === 0 ? <p className="empty">No notes yet. Create your first note!</p> :
            <div className="notes-grid">
              {notes.map((note) => (
                <article className="note-card" key={note._id}>
                  <h3>{note.title}</h3>
                  <p>{note.description}</p>
                  <small>{new Date(note.createdAt).toLocaleDateString()}</small>
                  <div className="note-actions">
                    <button onClick={() => editNote(note)}>Edit</button>
                    <button className="delete" onClick={() => deleteNote(note._id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          }
        </section>
      </main>
      <footer>QuickNotes · Built with the MERN stack</footer>
    </div>
  );
}

export default App;

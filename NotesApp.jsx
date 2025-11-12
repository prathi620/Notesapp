import React, { useState, useEffect } from "react";
import NoteCard from "./NoteCard.jsx";
import Modal from "./Modal.jsx";

const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [modalNote, setModalNote] = useState(null);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title && !content) return;
    const newNote = {
      id: Date.now(),
      title,
      content,
      pinned: false,
      archived: false,
      trashed: false,
      tags: [],
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  const updateNote = (updatedNote) => {
    setNotes(notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
  };

  const deleteNote = (id) => {
    setNotes(notes.map((n) => n.id === id ? { ...n, trashed: true } : n));
  };

  const restoreNote = (id) => {
    setNotes(notes.map((n) => n.id === id ? { ...n, trashed: false } : n));
  };

  const filteredNotes = notes.filter(
    (n) =>
      !n.trashed &&
      (n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase()))
  );

  const trashedNotes = notes.filter(n => n.trashed);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-5">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Note
        </button>
      </div>

      <h2 className="text-xl font-bold mb-2">Notes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            updateNote={updateNote}
            deleteNote={deleteNote}
            setModalNote={setModalNote}
          />
        ))}
      </div>

      {trashedNotes.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-2">Trash</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trashedNotes.map(n => (
              <div key={n.id} className="bg-red-100 p-4 rounded shadow">
                <h3 className="font-bold">{n.title}</h3>
                <p>{n.content}</p>
                <button onClick={() => restoreNote(n.id)} className="text-green-500 mt-2">Restore</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {modalNote && <Modal note={modalNote} onClose={() => setModalNote(null)} />}
    </div>
  );
};

export default NotesApp;

import React from "react";

const NoteCard = ({ note, updateNote, deleteNote, setModalNote }) => {
  const togglePin = () => updateNote({ ...note, pinned: !note.pinned });
  const toggleArchive = () => updateNote({ ...note, archived: !note.archived });
  const openModal = () => setModalNote(note);

  return (
    <div className={`bg-white p-4 rounded shadow ${note.pinned ? "border-2 border-yellow-400" : ""}`}>
      <div className="flex justify-between items-start mb-2">
        <h2 className="font-bold text-lg">{note.title}</h2>
        <div className="flex space-x-2">
          <button onClick={togglePin} className="text-yellow-500">📌</button>
          <button onClick={toggleArchive} className="text-gray-500">🗄️</button>
          <button onClick={() => deleteNote(note.id)} className="text-red-500">🗑️</button>
        </div>
      </div>
      <p>{note.content.slice(0, 50)}...</p>
      <button onClick={openModal} className="text-blue-500 mt-2">View</button>
      <div className="mt-2 text-sm text-gray-400">
        Tags: {note.tags.join(", ")}
      </div>
    </div>
  );
};

export default NoteCard;

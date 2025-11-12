import React from "react";

const Modal = ({ note, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-red-500 text-xl">×</button>
        <h2 className="font-bold text-2xl mb-2">{note.title}</h2>
        <p>{note.content}</p>
        <div className="mt-2 text-sm text-gray-400">Tags: {note.tags.join(", ")}</div>
      </div>
    </div>
  );
};

export default Modal;

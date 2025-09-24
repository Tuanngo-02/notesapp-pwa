import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  // Load notes từ localStorage khi app khởi chạy
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Cập nhật localStorage khi notes thay đổi
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Hàm thêm note
  const addNote = () => {
    if (input.trim() === "") return;
    setNotes([...notes, { id: Date.now(), text: input }]);
    setInput("");
  };

  // Hàm xóa note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div style={{ width: "90%", margin: "40px auto", textAlign: "center" }}>
      <h1>Ứng dụng ghi chú (PWA)</h1>

      {/* Ô nhập */}
      <div style={{ marginBottom: "20px" }}>
        <textarea
          rows="3"
          style={{ width: "60%", padding: "10px" }}
          placeholder="Viết ghi chú..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <br />
        <button
          onClick={addNote}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Thêm
        </button>
      </div>

      {/* Danh sách notes */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {notes.map((note) => (
          <div
            key={note.id}
            style={{
              width: "250px",
              minHeight: "100px",
              border: "2px solid #000",
              padding: "10px",
              position: "relative",
              textAlign: "left",
            }}
          >
            <p>{note.text}</p>
            <button
              onClick={() => deleteNote(note.id)}
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                background: "red",
                color: "white",
                border: "none",
                cursor: "pointer",
                padding: "5px",
              }}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

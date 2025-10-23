import React, { useState } from "react";

export default function JournalForm({ onSubmit }) {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) onSubmit(text);
        setText("");
      }}
    >
      <textarea
        placeholder="How are you feeling today?"
        rows="4"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Analyze</button>
    </form>
  );
}

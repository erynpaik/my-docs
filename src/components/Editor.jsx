// src/components/Editor.jsx
import React, { useEffect } from "react";

export default function Editor({ editorRef, onInput, bgColor }) {
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
  }, [editorRef]);

  return (
    <div id="editor-container" style={{ flex: 1, padding: "1rem", overflow: "auto" }}>
      <div
        id="editor"
        ref={editorRef}
        contentEditable
        onInput={onInput}
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          minHeight: "calc(100vh - 140px)",
          background: "white", 
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: "0 0 0 1px #ddd",
          outline: "none",
        }}
      />
    </div>
  );
}

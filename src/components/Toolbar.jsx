// src/components/Toolbar.jsx
import React, { useRef } from "react";

function exec(command, value = null) {
  document.execCommand(command, false, value);
}

export default function Toolbar({
  onSave,
  onDownload,
  shareUrl,
  onImageUpload,
  pageColor,
  setPageColor,
  editorRef,
}) {
  const imageInputRef = useRef(null);

  const handleFontChange = (e) => {
    exec("fontName", e.target.value);
    editorRef.current && editorRef.current.focus();
  };

  // 1–7 system (browser maps these to actual sizes)
  const handleFontSizeChange = (e) => {
    const size = e.target.value;
    exec("fontSize", size);
    editorRef.current && editorRef.current.focus();
  };

  const handleTextColorChange = (e) => {
    const color = e.target.value;
    exec("foreColor", color);
    editorRef.current && editorRef.current.focus();
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Share link copied ✅");
    } catch {
      alert("Copy this link:\n" + shareUrl);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onImageUpload(file);
    event.target.value = "";
  };

  const bgOptions = [
    { color: "#ffffff", label: "White" },
    { color: "#f5f5f5", label: "Gray" },
    { color: "#ffe4f4", label: "Light pink" },
    { color: "#f0e6ff", label: "Lavender" },
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 16px",
        borderBottom: "1px solid #e4e4e4",
        backgroundColor: "#fff0f7",
        position: "sticky",
        top: 0,
        zIndex: 10,
        fontSize: "14px",
      }}
    >
      {/* Left: file actions */}
      <button onClick={onSave}>Save</button>
      <button onClick={onDownload}>Download</button>
      <button onClick={handleCopyShareLink}>Copy share link</button>

      <input
        type="text"
        value={shareUrl}
        readOnly
        style={{
          flex: 1,
          minWidth: "220px",
          padding: "4px 8px",
          borderRadius: 4,
          border: "1px solid #ccc",
          fontSize: "13px",
        }}
      />

      {/* Font family */}
      <span style={{ marginLeft: 8 }}>Font</span>
      <select
        onChange={handleFontChange}
        defaultValue="Arial"
        style={{
          padding: "4px 8px",
          borderRadius: 4,
          border: "1px solid #ccc",
          background: "white",
        }}
      >
        <option value="Arial">Arial</option>
        <option value="Georgia">Georgia</option>
        <option value="'Times New Roman'">Times New Roman</option>
        <option value="'Courier New'">Courier New</option>
        <option value="'Comic Sans MS'">Comic Sans</option>
      </select>

      {/* Font size (1–7 system) */}
      <span>Size</span>
      <select
        onChange={handleFontSizeChange}
        defaultValue="3"
        style={{
          padding: "4px 8px",
          borderRadius: 4,
          border: "1px solid #ccc",
          background: "white",
          width: "60px",
        }}
      >
        <option value="2">Small</option>
        <option value="3">Normal</option>
        <option value="4">Medium</option>
        <option value="5">Large</option>
        <option value="6">XL</option>
        <option value="7">XXL</option>
      </select>

      {/* Text color */}
      <span>Text color</span>
      <input
        type="color"
        defaultValue="#000000"
        onChange={handleTextColorChange}
        style={{
          width: 30,
          height: 24,
          padding: 0,
          border: "none",
          background: "transparent",
          cursor: "pointer",
        }}
      />

      {/* Image upload */}
      <span>Image</span>
      <button onClick={() => imageInputRef.current?.click()}>Upload</button>
      <input
        type="file"
        accept="image/*"
        ref={imageInputRef}
        style={{ display: "none" }}
        onChange={handleImageChange}
      />

      {/* Page background color */}
      <span style={{ marginLeft: 8 }}>Page color</span>
      {bgOptions.map((opt) => (
        <span
          key={opt.color}
          onClick={() => setPageColor(opt.color)}
          title={opt.label}
          style={{
            width: 18,
            height: 18,
            borderRadius: "999px",
            border:
              pageColor === opt.color ? "2px solid #111" : "1px solid #bbb",
            background: opt.color,
            cursor: "pointer",
            display: "inline-block",
          }}
        />
      ))}
    </div>
  );
}

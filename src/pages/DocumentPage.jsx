// src/pages/DocumentPage.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import Editor from "../components/Editor";
import Toolbar from "../components/Toolbar";

const DEFAULT_CONTENT = "<h1>New Document 💕</h1><p>Start typing...</p>";

export default function DocumentPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [pageColor, setPageColor] = useState("#fff0f7"); // light pink bg
  const editorRef = useRef(null);
  const saveTimeoutRef = useRef(null);

  // Load document from Firestore
  useEffect(() => {
    async function loadDoc() {
      setLoading(true);
      const docRef = doc(db, "documents", id);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        const data = snap.data();
        if (editorRef.current) {
          editorRef.current.innerHTML = data.content || DEFAULT_CONTENT;
        }
        setPageColor(data.pageColor || "#fff0f7");
      } else {
        if (editorRef.current) {
          editorRef.current.innerHTML = DEFAULT_CONTENT;
        }
      }

      setLoading(false);
    }

    loadDoc();
  }, [id]);

  // Debounced auto-save
  const scheduleSave = useCallback(() => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    const docRef = doc(db, "documents", id);

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      await updateDoc(docRef, {
        content: html,
        pageColor,
        updatedAt: serverTimestamp(),
      });
      console.log("Auto-saved ✅");
    }, 800);
  }, [id, pageColor]);

  // Also save whenever page color changes
  useEffect(() => {
    scheduleSave();
  }, [pageColor, scheduleSave]);

  // Manual save (Save button)
  const handleManualSave = async () => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    const docRef = doc(db, "documents", id);
    await updateDoc(docRef, {
      content: html,
      pageColor,
      updatedAt: serverTimestamp(),
    });
    alert("Saved ✅");
  };

  // Download as HTML file
  const handleDownload = () => {
    if (!editorRef.current) return;
    const content = editorRef.current.innerHTML;

    const fullHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My Document</title>
</head>
<body>
${content}
</body>
</html>`.trim();

    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-document.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const shareUrl = window.location.href;

  // Image upload: Toolbar gives us the File
  const handleImageUpload = (file) => {
    if (!file || !editorRef.current) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      document.execCommand(
        "insertHTML",
        false,
        `<img src="${dataUrl}" alt="Inserted image" /><br />`
      );
    };
    reader.readAsDataURL(file);
  };

  if (loading) {
    return <div style={{ padding: "1rem" }}>Loading document…</div>;
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: pageColor, // whole page background
      }}
    >
      <Toolbar
        onSave={handleManualSave}
        onDownload={handleDownload}
        shareUrl={shareUrl}
        onImageUpload={handleImageUpload}
        pageColor={pageColor}
        setPageColor={setPageColor}
        editorRef={editorRef}
      />
      <Editor editorRef={editorRef} onInput={scheduleSave} />
    </div>
  );
}

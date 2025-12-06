// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import DocumentPage from "./pages/DocumentPage";

function HomeRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    async function createDoc() {
      const docRef = await addDoc(collection(db, "documents"), {
        content: "<h1>New Document 💕</h1><p>Start typing...</p>",
        bgColor: "#f5f5f5",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      navigate(`/doc/${docRef.id}`);
    }
    createDoc();
  }, [navigate]);

  return <div style={{ padding: "1rem" }}>Creating document…</div>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/doc/:id" element={<DocumentPage />} />
    </Routes>
  );
}


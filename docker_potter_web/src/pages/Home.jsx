import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Home(){
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRandom = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://potterapi-fedeperin.vercel.app/en/books/random");
      setBook(res.data);
    } catch (err) {
      console.error(err);
      alert("Erro ao buscar livro externo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRandom(); }, []);

  if (loading) return <div>Carregando...</div>;
  if (!book) return <div>Nenhum livro encontrado.</div>;

  return (
    <div>
      <h2>Livro {book.number} - {book.originalTitle}</h2>
      <img
        src={book.cover}
        alt={book.originalTitle}
        style={{ cursor: "pointer", width: 240 }}
        onClick={() => navigate("/details", { state: { book } })}
      />
      <div style={{ marginTop: 10 }}>
        <button onClick={fetchRandom}>Novo livro</button>
        <button onClick={() => navigate("/favorites")} style={{ marginLeft: 10 }}>Favoritos</button>
      </div>
    </div>
  );
}

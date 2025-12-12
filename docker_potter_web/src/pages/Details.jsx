import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { postFavorite } from "../services/api";

export default function Details(){
  const { state } = useLocation();
  const navigate = useNavigate();
  const book = state?.book;

  if (!book) return <div>No book data. Volte para a home.</div>;

  const handleAddFavorite = async () => {
    try {
      await postFavorite({
        number: book.number,
        originalTitle: book.originalTitle,
        releaseDate: book.releaseDate,
        pages: book.pages,
        description: book.description,
        cover: book.cover
      });
      alert("Livro adicionado aos favoritos!");
    } catch (err) {
      console.error(err);
      alert("Erro ao adicionar favorito.");
    }
  };

  return (
    <div>
      <h2>Livro {book.number} - {book.originalTitle}</h2>
      <img src={book.cover} alt={book.originalTitle} style={{ width: 240 }} />
      <p><strong>Data de publicação:</strong> {book.releaseDate}</p>
      <p><strong>Páginas:</strong> {book.pages}</p>
      <p><strong>Descrição:</strong> {book.description}</p>

      <div>
        <button onClick={() => navigate(-1)}>Voltar</button>
        <button onClick={handleAddFavorite} style={{ marginLeft: 10 }}>Adicionar aos Favoritos</button>
      </div>
    </div>
  );
}

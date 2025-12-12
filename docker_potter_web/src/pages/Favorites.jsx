import React, { useEffect, useState } from "react";
import { getFavorites } from "../services/api";

export default function Favorites(){
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await getFavorites();
        setFavorites(res.data);
      } catch (err) {
        console.error(err);
        alert("Erro ao carregar favoritos");
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Favoritos</h2>
      {favorites.length === 0 && <p>Nenhum favorito salvo.</p>}
      <ul>
        {favorites.map(f => (
          <li key={f.id}>
            <strong>{f.number} - {f.originalTitle}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

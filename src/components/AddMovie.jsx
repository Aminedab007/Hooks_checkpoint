import React, { useState } from "react";

export function AddMovie({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");
  const [poster, setPoster] = useState("");
  const [error, setError] = useState("");

  // ✅ Gestion du clic sur le bouton d’ajout
  const handleSubmit = (e) => {
    e.preventDefault();

    // --- VALIDATIONS ---
    if (!title.trim()) return setError("⚠️ Le titre est obligatoire !");
    if (!description.trim())
      return setError("⚠️ La description est obligatoire !");
    if (rating === "" || rating < 0 || rating > 10)
      return setError("⚠️ La note doit être comprise entre 0 et 10 !");
    if (poster && !poster.startsWith("http"))
      return setError("⚠️ L'URL de l'affiche doit être valide (commencer par http).");

    // --- AJOUT DU FILM ---
    onAddMovie({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      rating: parseFloat(rating),
      poster: poster.trim() || "https://via.placeholder.com/300x400?text=New+Movie",
    });

    // --- RÉINITIALISATION DU FORMULAIRE ---
    setTitle("");
    setDescription("");
    setRating("");
    setPoster("");
    setError("");
  };

  return (
    <div className="add-movie-box p-4 my-4 rounded shadow-sm">
      <h5 className="mb-3 text-center" style={{ color: "#3b006d", fontWeight: "700" }}>
        🎬 Ajouter un Nouveau Film
      </h5>

      <form onSubmit={handleSubmit}>
        {/* Message d'erreur */}
        {error && (
          <div className="alert alert-danger py-2 mb-3 text-center">{error}</div>
        )}

        {/* Champ Titre */}
        <div className="mb-3">
          <label htmlFor="titre" className="form-label fw-semibold">
            Titre du film
          </label>
          <input
            type="text"
            id="titre"
            className="form-control shadow-sm"
            placeholder="Ex: Inception"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Champ Description */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label fw-semibold">
            Description du film
          </label>
          <textarea
            id="description"
            className="form-control shadow-sm"
            rows="3"
            placeholder="Votre description du film..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Champ Note */}
        <div className="mb-3">
          <label htmlFor="rating" className="form-label fw-semibold">
            Note du film (0 à 10)
          </label>
          <input
            type="number"
            id="rating"
            className="form-control shadow-sm"
            min="0"
            max="10"
            step="0.5"
            placeholder="Ex: 8.5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </div>

        {/* Champ Image URL */}
        <div className="mb-3">
          <label htmlFor="poster" className="form-label fw-semibold">
            URL de l'affiche (facultatif)
          </label>
          <input
            type="text"
            id="poster"
            className="form-control shadow-sm"
            placeholder="https://exemple.com/image.jpg"
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
          />
        </div>

        {/* Bouton d’ajout */}
        <div className="text-center">
          <button type="submit" className="btn btn-add-movie px-4 py-2">
            ➕ Ajouter le film
          </button>
        </div>
      </form>
    </div>
  );
}

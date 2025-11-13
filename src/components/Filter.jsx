import React, { useEffect } from "react";

export function Filter({ movies, title, setTitle, rate, setRate, setFilteredMovies }) {
  useEffect(() => {
    const filtered = movies
      .filter((m) => m.title.toLowerCase().includes(title.toLowerCase()))
      .filter((m) => m.rating >= rate);
    setFilteredMovies(filtered);
  }, [title, rate]);

  return (
    <div
      className="filter-box shadow-sm p-4 mb-5 rounded"
    >
      <h5 className="mb-3" style={{ fontWeight: "600", color: "#3b006d" }}>
        🔍 Search & Filter
      </h5>

      <div className="row g-3 align-items-center justify-content-center">
        {/* Champ texte */}
        <div className="col-md-5">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search by title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Slider */}
        <div className="col-md-5">
          <label className="mb-1" style={{ fontWeight: "500", color: "#3b006d" }}>
            Rating : <span style={{ color: "#6f00ff" }}>{rate}</span> / 10
          </label>
          <input
            type="range"
            className="form-range"
            min="0"
            max="10"
            step="0.5"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

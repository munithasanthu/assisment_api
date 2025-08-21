import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [search, setSearch] = useState(""); // search text
  const [query, setQuery] = useState("");   // final query to trigger fetch

  useEffect(() => {
    const url = query
      ? `http://localhost:5000/api/recipes/search?title=${query}&page=${page}&limit=${limit}`
      : `http://localhost:5000/api/recipes?page=${page}&limit=${limit}`;

    axios
      .get(url)
      .then((res) => setRecipes(res.data))
      .catch((err) => console.error(err));
  }, [page, limit, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);       // reset to first page
    setQuery(search); // trigger new search
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipe List</h1>

      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />
        <button type="submit" style={{ marginLeft: "10px", padding: "8px" }}>
          Search
        </button>
      </form>

      {/* Recipe List */}
      {recipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        recipes.map((recipe, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              margin: "10px 0",
            }}
          >
            <h2>{recipe.title}</h2>
            <p>
              <strong>Cuisine:</strong> {recipe.cuisine}
            </p>
            <p>
              <strong>Rating:</strong> {recipe.rating ?? "N/A"}
            </p>
            <p>
              <strong>Total Time:</strong> {recipe.total_time ?? "N/A"} minutes
            </p>
            <p>{recipe.description}</p>
          </div>
        ))
      )}

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}

export default App;

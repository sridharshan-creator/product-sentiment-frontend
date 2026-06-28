import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [product, setProduct] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSearch = () => {
    if (product.trim() === "") {
      alert("Please enter a product name");
      return;
    }

    setLoading(true);

    // Show loading screen for 2 seconds
    setTimeout(() => {
      navigate(`/dashboard?product=${encodeURIComponent(product)}`);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  if (loading) {
    return (
      <div className="loadingScreen">
        <div className="spinner"></div>

        <h2>Analyzing "{product}"...</h2>

        <p>Please wait while we generate insights.</p>
      </div>
    );
  }

  return (
    <>
      <input
        className="searchInput"
        type="text"
        placeholder="Search a product..."
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button
        className="searchButton"
        onClick={handleSearch}
      >
        🔍 Analyze Reviews
      </button>
    </>
  );
}

export default SearchBar;
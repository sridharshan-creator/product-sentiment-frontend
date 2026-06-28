import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import "../App.css";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="hero">

        {/* LEFT CONTENT */}
        <div className="heroContent">

          <h1>
            AI Powered <br />
            Product Sentiment Analysis
          </h1>

          <p>
            Analyze customer reviews, detect emotions, and understand product feedback instantly using advanced AI-driven sentiment intelligence.
          </p>

          {/* SEARCH */}
          <div className="searchBox">
            <SearchBar />
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="heroImage">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="AI Analysis"
          />
        </div>

      </div>
      <h2 className="sectionTitle">
  Why Sentiment AI Analysis?
</h2>

      {/* FEATURES */}
      <div className="featureGrid">

  <div className="featureCard glass">
    <h3>⚡ Fast Analysis</h3>
    <p>Analyze thousands of reviews instantly with AI speed.</p>
  </div>

  <div className="featureCard glass">
    <h3>🧠 AI Powered</h3>
    <p>Smart sentiment detection using advanced models.</p>
  </div>

  <div className="featureCard glass">
    <h3>📊 Smart Dashboard</h3>
    <p>Beautiful visual analytics for better understanding.</p>
  </div>

  <div className="featureCard glass">
    <h3>🎯 Accurate Insights</h3>
    <p>High precision results for real-world data.</p>
  </div>

</div>

      {/* STATS SECTION */}
      <div className="stats">

        <div className="statCard glass">
          <h2>10K+</h2>
          <p>Reviews Analyzed</p>
        </div>

        <div className="statCard glass">
          <h2>98%</h2>
          <p>Accuracy</p>
        </div>

        <div className="statCard glass">
          <h2>1K+</h2>
          <p>Products Tested</p>
        </div>

        <div className="statCard glass">
          <h2>24/7</h2>
          <p>AI Availability</p>
        </div>

      </div>
    </>
  );
}

export default Home;
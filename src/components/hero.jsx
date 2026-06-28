import heroImage from "../assets/hero.png";
import SearchBar from "./SearchBar";
import "../App.css";

function Hero() {
  return (
    <section className="hero">

      {/* LEFT SIDE */}
      <div className="heroContent">

        <h1>
          Discover Product <br />
          Sentiment Instantly
        </h1>

        <p>
          Analyze customer reviews using AI-powered sentiment analysis.
          Explore product ratings, review trends, and visual insights
          before making smarter purchasing decisions.
        </p>

        <SearchBar />
        <div className="statsSection">

  <div className="homeStatCard">
    <div className="statIcon">📊</div>
    <h2>500K+</h2>
    <p>Reviews</p>
  </div>

  <div className="homeStatCard">
    <div className="statIcon">⚡</div>
    <h2>2 Sec</h2>
    <p>Instant Analysis</p>
  </div>

  <div className="homeStatCard">
    <div className="statIcon">📱</div>
    <h2>100+</h2>
    <p>Products</p>
  </div>

  <div className="homeStatCard">
    <div className="statIcon">🤖</div>
    <h2>AI</h2>
    <p>Smart Insights</p>
  </div>

</div>

      </div>

      {/* RIGHT SIDE */}
      <div className="heroImage">
        <img src={heroImage} alt="Sentiment Analysis" />
      </div>

    </section>
  );
}

export default Hero;
import Navbar from "../components/Navbar";
import { useSearchParams } from "react-router-dom";
import SentimentChart from "../components/SentimentChart";
import "../App.css";

function Dashboard() {
  const [searchParams] = useSearchParams();
  const product = searchParams.get("product") || "Product";
  const loading = searchParams.get("loading") === "true";

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loadingScreen">
          <div className="spinner"></div>
          <h2>Analyzing {product} reviews...</h2>
          <p>Fetching sentiment data and building insights</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="dashboardContainer">

        {/* TITLE */}
        <h1 className="dashboardTitle">{product} Analysis</h1>

        {/* PRODUCT HEADER */}
        <div className="productHeader glass">

          <div className="productLeft">
            <div className="productImage">📱</div>

            <div>
              <h1>{product}</h1>
              <p>Overall Product Sentiment Analysis</p>

              <div className="rating">⭐⭐⭐⭐⭐ <span>4.5 / 5</span></div>
            </div>
          </div>

          <div className="productRight">
            <h3>Rating Distribution</h3>
            <p className="reviewCount">1350 Total Reviews</p>

            <div className="barRow"><span>5★</span><div className="bar"><div className="fill five"></div></div><span>850</span></div>
            <div className="barRow"><span>4★</span><div className="bar"><div className="fill four"></div></div><span>300</span></div>
            <div className="barRow"><span>3★</span><div className="bar"><div className="fill three"></div></div><span>120</span></div>
            <div className="barRow"><span>2★</span><div className="bar"><div className="fill two"></div></div><span>50</span></div>
            <div className="barRow"><span>1★</span><div className="bar"><div className="fill one"></div></div><span>30</span></div>

          </div>
        </div>

        {/* ANALYTICS */}
        <div className="analyticsGrid">

          {/* CHART */}
          <div className="chartSection">

            <h2>Sentiment Analysis</h2>

            <div className="chartCard glass">
              <SentimentChart />
            </div>

          </div>

          {/* SUMMARY */}
          <div className="summarySection">

            <h2>🤖 AI Summary</h2>

            <div className="summaryCard glass">
              Customers are generally satisfied with <b>{product}</b>.
              Performance and display are highly rated.
              Some users mention minor issues in camera and heating.
            </div>

          </div>

        </div>

        {/* STATS */}
        <div className="stats">

          <div className="statCard glass"><h2>😊</h2><h3>Positive</h3><p>82%</p></div>
          <div className="statCard glass"><h2>😐</h2><h3>Neutral</h3><p>12%</p></div>
          <div className="statCard glass"><h2>😞</h2><h3>Negative</h3><p>6%</p></div>
          <div className="statCard glass"><h2>⭐</h2><h3>Total</h3><p>1350</p></div>

        </div>

        {/* REVIEWS */}
        <div className="reviewsSection">

          <h2>💬 Recent Reviews</h2>

          <div className="reviewCard glass">
            <p>Excellent battery backup and smooth performance.</p>
            <div className="starsBelow">⭐⭐⭐⭐⭐</div>
          </div>

          <div className="reviewCard glass">
            <p>Display quality is amazing and worth the price.</p>
            <div className="starsBelow">⭐⭐⭐⭐☆</div>
          </div>

          <div className="reviewCard glass">
            <p>Camera performance could be better in low light.</p>
            <div className="starsBelow">⭐⭐☆☆☆</div>
          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;
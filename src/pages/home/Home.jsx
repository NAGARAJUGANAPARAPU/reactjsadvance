import React, { useContext, useEffect } from "react";
import "./Home.css";
import { CoinContext } from "../../context/CoinContext";
import { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const { allcoin, currency } = useContext(CoinContext);

  const [displayCoin, setDisplayCoin] = useState([]);

  const [input, setInput] = useState("");

  const inputHandler = (event) => {
    setInput(event.target.value);
    if (event.target.value === "") {
      setDisplayCoin(allcoin);
    }
  };

  const searchHandler = async (event) => {
    event.preventDefault();
    const coin = await allcoin.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );
    setDisplayCoin(coin);
  };
  useEffect(() => {
    setDisplayCoin(allcoin);
  }, [allcoin]);
  return (
    <div className="home">
      <div className="hero">
        <h1>
          Largest
          <br />
          crypto Market Place
        </h1>
        <p>
          welcome to the world's largest cryptocurrency marketplace.sign up to
          explore more about cryptos
        </p>

        <form onSubmit={searchHandler} className="search-form">
          <input
            onChange={inputHandler}
            list="coinlist"
            className="input-1"
            type="text"
            placeholder=" search crypto..."
            required
            value={input}
          />

          <datalist id="coinlist">
            {allcoin.map((item, index) => (
              <option key={index} value={item.name} />
            ))}
          </datalist>
          <button className="btn-1" type="submit">
            Search
          </button>
        </form>
      </div>
      <div className="table-coins">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H change</p>
          <p className="marketcap">Market Cap</p>
        </div>
        {displayCoin.slice(0, 10).map((item, index) => (
          <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
            <p>{item.market_cap_rank}</p>

            <div className="coin-name">
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
            </div>

            <p>
              {currency.symbol}
              {item.current_price.toLocaleString()}
            </p>
            <p
              style={{
                color: item.price_change_percentage_24h > 0 ? "green" : "red",
                textAlign: "center",
              }}
            >
              {item.price_change_percentage_24h.toFixed(2)}%
            </p>
            <p className="marketcap">
              {currency.symbol}
              {item.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;

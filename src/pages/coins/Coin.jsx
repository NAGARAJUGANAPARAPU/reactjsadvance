// import { useContext, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { CoinContext } from "../../context/CoinContext";

// import LineChart from "../../LineChart/LineChart";

// const Coin = () => {
//   const { coinId } = useParams();
//   const [coinData, setCoinData] = useState();
//   const [histaricalData, setHistaricalData] = useState();
//   const { currency } = useContext(CoinContext);

//   const fetchCoinData = async () => {
//     const options = {
//       method: "GET",
//       headers: { accept: "application/json" },
//     };

//     fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
//       .then((res) => res.json())
//       .then((res) => setCoinData(res))
//       .catch((err) => console.error(err));
//   };
//   const fetchHistoricalData = async () => {
//     const options = {
//       method: "GET",
//       headers: {
//         accept: "application/json",
//       },
//     };

//     fetch(
//       `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10`,
//       options
//     )
//       .then((res) => res.json())
//       .then((res) => setHistaricalData(res))
//       .catch((err) => console.error(err));
//   };
//   useEffect(() => {
//     fetchCoinData();
//     fetchHistoricalData();
//   }, [currency]);

//   if ((coinData, histaricalData)) {
//     return (
//       <div className="coin">
//         <div className="coin-name">
//           <img src={coinData.image.large} alt="img" />
//           <p>
//             <b>
//               {coinData.name} {coinData.symbol.toUpperCase()}
//             </b>
//           </p>
//         </div>
//         <div className="coin-chat">
//           <LineChart histaricalData={histaricalData} />
//         </div>
//       </div>
//     );
//   } else {
//     return (
//       <div className="spinner ">
//         <div className="spin"></div>
//       </div>
//     );
//   }
// };

// export default Coin;

import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CoinContext } from "../../context/CoinContext";
import LineChart from "../../LineChart/LineChart";
import "./Coin.css";

const Coin = () => {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);
  const { currency } = useContext(CoinContext);

  useEffect(() => {
    const fetchCoinData = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}`
        );
        const data = await res.json();
        setCoinData(data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchHistoricalData = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10`
        );
        const data = await res.json();
        setHistoricalData(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCoinData();
    fetchHistoricalData();
  }, [currency, coinId]);

  if (coinData && historicalData) {
    return (
      <div className="coin">
        <div className="coin-name">
          {coinData.image?.large && (
            <img src={coinData.image.large} alt="coin" />
          )}
          <p>
            <b>
              {coinData.name} ({coinData.symbol?.toUpperCase()})
            </b>
          </p>
        </div>
        <div className="coin-chart">
          <LineChart prices={historicalData.prices} />
        </div>
        <div className="coin-details">
          <p>
            <b>Current Price:</b>{" "}
             {currency.symbol} {coinData.market_data?.current_price[currency.name]}{" "}
           
          </p>
          <p>
            <b>Market Cap:</b>  {currency.symbol} {coinData.market_data?.market_cap[currency.name]}{" "}
          
          </p>
          <p>
            <b>24h High:</b> {currency.symbol}{coinData.market_data?.high_24h[currency.name]}{" "}
           
          </p>
          <p>
            <b>24h Low:</b>  {currency.symbol} {coinData.market_data?.low_24h[currency.name]}{" "}
          
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="spinner">
      <div className="spin"></div>
    </div>
  );
};

export default Coin;

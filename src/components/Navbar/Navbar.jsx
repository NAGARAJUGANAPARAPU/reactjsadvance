import React, { useContext } from "react";
import "./Navbar.css";
import logo from "../../Assets/raju.jpg";
import arrow_icon from "../../Assets/up-arrow.png";
import { Link } from "react-router-dom";
import { CoinContext } from "../../context/CoinContext";
import { useParams } from "react-router-dom";

const Navbar = () => {
  const { coinId } = useParams();


  
  const { setCurrency } = useContext(CoinContext);
  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        {
          setCurrency({ name: "usd", symbol: "$" });
        }
        break;
      case "eur":
        {
          setCurrency({ name: "eur", symbol: "€" });
        }
        break;
      case "inr": {
        setCurrency({ name: "inr", symbol: "€" });
      }
      default:
        setCurrency({ name: "usd", symbol: "₹" });
        break;
    }
  };

  return (
    <div className="navbar">
      <img src={logo} alt="" style={{ width: "50px", borderRadius: "30px" }} />
      <Link to="/">
        <h1>Crypto Coin</h1>
      </Link>
      <ul>
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="/feature">
          <li>Feature</li>
        </Link>
        <Link to="/blog">
          <li>Blog</li>
        </Link>
        <Link to="/pricing">
          <li>Pricing</li>
        </Link>
      </ul>
      <div className="navbar-right">
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>
        <Link to="/sign-up">
          <button>
            sign up
            <img src={arrow_icon} style={{ width: "20px" }} />
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;

import { LOGO_URL } from "../common/constants";
import { Link } from "react-router-dom";
import useOffline from "../common/useOffline";
import { useContext } from "react";
import UserContext from "./../common/UserContext";
import { useSelector } from "react-redux";
const Header = () => {
  const dataofLogged = useContext(UserContext);
  // Subscribing to the cart using selectore
  const store = useSelector((store) => store.cart.item);

  return (
    <div className="header">
      <div className="logo-container">
        <img src={LOGO_URL} className="logo" />
      </div>
      <div className="nav-items">
        <div>{useOffline() ? "True" : "False"}</div>
        <h3>{dataofLogged.loggedIn}</h3>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            <Link to="/cart/1">Cart</Link>
          </li>
          <li>
            <Link to="/item">Items({store.length})</Link>
          </li>
          <li>
            <Link to="/formik">Formik</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;

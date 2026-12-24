import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionW.css";

function BUYactionW({ uid }) {
  const { closeBuyWindow } = useContext(GeneralContext);

  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0.01);

  const handleClose = (e) => {
    if (e.target == e.currentTarget || e.target.className.includes("btn-grey")) {
      closeBuyWindow();
    }
  };

  const handleBuy = async () => {
    console.log("data saved");
    closeBuyWindow();
  };

  return (
    <div className="buy-window-backdrop" onClick={(e) => handleClose(e)}>
      <div className="buy-window-card">
        {/* Kite-style Buy Header */}
        <div className="buy-window-header">
          <div>
            <div className="buy-window-title">BUY {uid || "ORDER"}</div>
            <div className="buy-window-subtitle">NSE · CNC</div>
          </div>
          <span className="buy-window-badge">LIMIT</span>
        </div>

        {/* Inputs */}
        <div className="inputs">
          <fieldset>
            <legend>Qty</legend>
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              step="0.05"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </fieldset>
        </div>

        {/* Footer / Actions */}
        <div className="buttons">
          <Link to="" role="button" className="btn btn-blue" onClick={handleBuy}>
            Buy
          </Link>
          <Link to="" className="btn btn-grey">
            Close
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BUYactionW;

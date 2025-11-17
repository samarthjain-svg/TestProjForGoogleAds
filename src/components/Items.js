import React from "react";
import { useSelector } from "react-redux";

function Items() {
  const store = useSelector((store) => store.cart.item);
  console.log(store);
  return (
    <div>
      {store.map((item, index) => {
        return <p key={index}>{item.name}</p>;
      })}
    </div>
  );
}

export default Items;

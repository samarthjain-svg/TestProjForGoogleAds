import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import restrautList from "./../common/mockData";
import RestaurantMenu from "./RestaurantMenu";

const Cart = () => {
  const { id } = useParams();
  console.log(id);
  const [data, setData] = useState([]);
  const [menu, setmenu] = useState(0);
  useEffect(() => {
    fetchDataOnId();
  }, []);
  async function fetchDataOnId() {
    // const dataget = await fetch("");
    // const data = await dataget.json();
    // return setData(data);
    const dataget = restrautList.filter((res) => res.data.id === id);
    return setData(dataget);
  }
  if (data.length == 0) {
    return <>Loading</>;
  }
  return (
    <div>
      <h1>Cart {id} </h1>
      {console.log(data[0].data.cuisines)}
      <h2>{data[0].data.name}</h2>
      {Object.entries(data[0].data.cuisines).map(([key, value], index) => (
        <RestaurantMenu
          key={index}
          cuisine={key}
          data={value}
          menu={menu}
          setData={() => setmenu(index)}
        />
      ))}
    </div>
  );
};
export default Cart;

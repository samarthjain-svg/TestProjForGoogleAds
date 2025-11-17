import { useContext, useEffect, useState } from "react";
import { CLOUD_URL } from "./../common/constants";
import restrautList from "./../common/mockData";
import { Link } from "react-router-dom";
import UserContext from "../common/UserContext";
import { useDispatch } from "react-redux";
import { addItem } from "../common/ReduxSlice";
const RestaurantCard = ({
  name,
  cuisine,
  cloudinaryImageId,
  lastMileTravelString,
  resdata,
}) => {
  //  const {resData} = props;
  //  const { name,cuisines,cloudinaryImageId,lastMileTravelString} = resData?.data
  // console.log(resdata);
  // const [restrautList,setrestrautList] = useState([]);
  //console.log(useState());
  const dispatch = useDispatch();
  const handleClick = (name, cuisine) => {
    const data = { name, cuisine };
    dispatch(addItem(data));
  };
  const loggedIn = useContext(UserContext);
  return (
    <div className="card">
      {/* <label>Promoted</label> */}
      {/* <img src= { CLOUD_URL +
            cloudinaryImageId} /> */}
      {loggedIn.loggedIn}
      <h2>{name}</h2>
      <button onClick={() => handleClick(name, cuisine)}>Add</button>
      <h3>{cuisine.join(", ")}</h3>
      <h4>{lastMileTravelString} minutes</h4>
    </div>
  );
};

export const promotedlabel = (RestaurantCard) => {
  return (props) => {
    return (
      <>
        <h1>Label</h1>
        <RestaurantCard {...props} />
      </>
    );
  };
};

const Promodata = promotedlabel(RestaurantCard);

const RestaurantContainer = () => {
  const [text, setText] = useState("");
  const [restrautLists, setrestrautLists] = useState(restrautList);
  const [filteredList, setFiltered] = useState([]);
  useEffect(() => {
    console.log("UseEffect Called");
    fetchData();
  }, []);
  function fetchData() {
    setrestrautLists(restrautLists);
    setFiltered(restrautLists);
  }
  const { setUserName, loggedIn } = useContext(UserContext);
  return (
    <div className="res-card" style={{ color: "lightblue" }}>
      <div className="search">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        ></input>
        <button
          onClick={() => {
            console.log(text);
            const filteredLists = restrautLists.filter((res) =>
              res.data.name.toLowerCase().includes(text.toLowerCase())
            );
            setFiltered(filteredLists);
          }}
        >
          search
        </button>
        <input
          className="border"
          value={loggedIn}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>
      {filteredList.map((res) => {
        return (
          <Link to={"/cart/" + res.data.id} key={res.data.id}>
            {res.data.promoted ? (
              <Promodata resdata={res} {...res.data} />
            ) : (
              <RestaurantCard resdata={res} {...res.data} />
            )}
          </Link>
        );
      })}
      <button
        onClick={() => {
          // apply filter make only  two here
          const filteredListss = restrautLists.slice(0, 2);
          setFiltered(filteredListss);
        }}
      >
        Hello
      </button>
      {/* <RestaurantCard  resData = {restrautList[0]}
        /> */}
    </div>
  );
};

export default RestaurantContainer;

// import { useState } from "react";
// import { CLOUD_URL } from "./../common/constants";
// import restrautList from "./../common/mockData";

// // ---------- Restaurant Card Component ----------
// const RestaurantCard = ({ name, cuisines, cloudinaryImageId, lastMileTravelString }) => {
//   return (

//     <div className="card">
//       {console.log("Restaurant Card")}
//       <h2>{name}</h2>
//       <h3>{cuisines.join(", ")}</h3>
//       <h4>{lastMileTravelString} minutes</h4>
//     </div>
//   );
// };

// // ---------- Restaurant Container Component ----------
// const RestaurantContainer = () => {
//   const [restaurants, setRestaurants] = useState(restrautList);
//   const [isFiltered, setIsFiltered] = useState(false);
//   const handleFilter = () => {
//     if (!isFiltered) {
//       const filtered = restrautList.slice(0, 2);
//       setRestaurants(filtered);
//     } else {
//       setRestaurants(restrautList);
//     }
//     setIsFiltered(!isFiltered);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 style={{ color: "lightblue" }}>Restaurant List</h1>

//       <button
//         onClick={handleFilter}
//         style={{
//           marginBottom: "20px",
//           padding: "10px 20px",
//           backgroundColor: "lightblue",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         {isFiltered ? "Show All" : "Show Top 2"}
//       </button>
// {console.log("Restauraint Container")}
//       <div className="res-container" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
//         {restaurants.map((res) => (
//           <RestaurantCard
//             key={res.data.id}
//             {...res.data}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RestaurantContainer;

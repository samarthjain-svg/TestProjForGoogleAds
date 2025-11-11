function RestaurantMenu({ cuisine, data, menu, setData }) {
  console.log(data);
  console.log(menu);
  return (
    <>
      <button
        onClick={() => {
          setData();
        }}
      >
        onclick
      </button>
      {
        <li>
          {cuisine}
          {data}
        </li>
      }
    </>
  );
}

export default RestaurantMenu;

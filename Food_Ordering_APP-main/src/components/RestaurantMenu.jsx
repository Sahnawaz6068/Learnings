import React, { useEffect, useState } from "react";
import Shimmer2 from "./Shimmer2";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
// import useRestaurantMenu from "../utils/useRestaurantMenu";

function RestaurantMenu() {
  const [menuItems, setMenuItems] = useState(null);
  const { resId } = useParams();
 const json=useRestaurantMenu(resId);

  const fetchData = async () => {
    try {
      console.log("JSON:", json);

      const finalData =
        json.cards[4].groupedCard.cardGroupMap.REGULAR.cards;

      const allItems = [];

      finalData.forEach((category) => {
        if (category.card?.card?.itemCards) {
          category.card.card.itemCards.forEach((item) => {
            allItems.push(item.card.info);
          });
        }
      });

      setMenuItems(allItems);
    } catch (err) {
      console.error("Error fetching menu:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [json]);

  if (menuItems === null) return <Shimmer2 />;

  return (
    <div className="w-full h-[600px] flex justify-center items-center  bg-gray-50">
      <div className="w-[90%] max-w-6xl h-full overflow-y-auto p-4 bg-white-50 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Restaurant Menu</h1>
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="border p-4 my-2 rounded  hover:bg-black hover:text-white transition flex"
          >
            <div className="w-[80%] pr-4">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-500 hover:text-gray-100">{item.description}</p>
              <p className="text-md font-medium text-green-700">
                ₹{item.price ? item.price / 100 : "N/A"}
              </p>
            </div>
            <div className="w-44 h-32 overflow-hidden  rounded-md">
              <div className="px-2 bg-red-500">Add +</div>
              <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item.imageId}`} alt="" />
            </div>
          </div>
        ))}
      </div>
      <div>
        <img src="" alt="" />
      </div>
    </div>
  );
}

export default RestaurantMenu;

import { useEffect, useState } from "react";

const useRestaurantMenu = (resId) => {
  const [json, setJson] = useState();  // state

  useEffect(() => {
    fetchData();  
  }, [resId]);  

  async function fetchData() {
    try {
      const response = await fetch(
        `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=25.6039168&lng=85.1360248&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`
      );
      const data = await response.json();
      const data2=data.data;
      setJson(data2);
    } catch (error) {
      console.error("Error fetching restaurant menu:", error);
    }
  }
  console.log("haha");
  console.log(json)
  return json;
};

export default useRestaurantMenu;

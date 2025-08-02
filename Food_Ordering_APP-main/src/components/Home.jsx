import React, { useEffect, useState } from "react";
import ResCard, { WithPromotedLabel } from "./ResCard";
import Shimmer from "./shimmer";
import { Link } from "react-router-dom";

import useOnlineStatus from "../utils/useOnlineStatus";
import PingPongGame from "./PingPongGame";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]); // For resetting
  const [searchText, setSearchText] = useState("");
  const onlineStatus = useOnlineStatus();

  // Fetch Data
  useEffect(() => {
    fetchData();
  }, []);
  //1 project se sarabsic and thora thora system design [ata lag gay ]
  //28 1 more

  async function fetchData() {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.6039168&lng=85.1360248&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await response.json();

      const cards = json?.data?.cards || [];

      const restaurantCard = cards.find(
        (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
      );

      const fetchedRestaurants =
        restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
        [];
      // both resturent variable set with all data
      setRestaurants(fetchedRestaurants);
      setAllRestaurants(fetchedRestaurants);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  console.log(allRestaurants);
  // Filter Top Rated
  function filterTopRated() {
    const filtered = restaurants.filter((res) => res.info.avgRating > 4.2);
    setRestaurants(filtered);
  }

  // Search Function(SEarch from the all resturant)
  function searchRestaurants() {
    const filtered = allRestaurants.filter((res) =>
      res.info.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setRestaurants(filtered);
  }
  //note point jaha bhi change ho raha hai wo change ho raha hai setRestaurant me
  //setAllResturent me koi change nahi hai reset me use karne ke liye -->Reset data me allRestaurants ka data fill kar denge jo API se fetch kiye hai
  // Reset
  function resetRestaurants() {
    setRestaurants(allRestaurants);
    setSearchText("");
  }

  // Loading State --->allRestureant.length=0 or something 1,2,3,4 so--> (0 means false other means true.)
  if (!allRestaurants.length) {
    return <Shimmer />;
  }

  if (onlineStatus === false) {
    return <PingPongGame />;
  }

  return (
    <>
      {/*Tips  code slow  make sure all the corner casees ask why are you writting that line */}
      <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search restaurants..."
          className="p-2 border border-gray-300 rounded-md w-60"
        />
        <button
          onClick={searchRestaurants}
          className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
        >
          Search
        </button>
        
        <button
          onClick={filterTopRated}
          className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          Top Rated
        </button>

        <button
          onClick={resetRestaurants}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Reset
        </button>
      </div>
      
      {/* Restaurants List */}
      <div className="h-full w-full flex flex-wrap justify-center items-center  overflow-y-auto p-4 scrollbar-hide">
        {restaurants.map((res) => (
          <Link to={"/restaurant/" + res.info.id} key={res.info.id}>
          
          <ResCard
              name={res.info.name}
              imageId={res.info.cloudinaryImageId}
              cuisines={res.info.cuisines}
              avgRating={res.info.avgRating}
            />
        </Link>


          //<ResCard key={index} name={res.info.name} imageId={res.info.cloudinaryImageId} cuisines={res.info.cuisines} avgRating={res.info.avgRating}/>
        ))}
      </div>
    </>
  );
}

export default Home;

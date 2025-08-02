import React, { useState } from "react";
import { Link } from "react-router-dom";
import NavButton from "./NavButton";

function SideBar() {
  const [open, setOpen] = useState(true);
  console.log(open);
  return (
    <div className="flex h-screen  ">
      <div
        className={`transition-all duration-700 overflow-hidden 
  ${open ? "w-64 sm:w-96" : "w-14"} 
  hidden sm:block bg-white shadow-lg`}
      >
        <div className="h-14 w-14">
          <button onClick={() => setOpen(!open)}>
            {open ? (
              <img
                src="https://img.icons8.com/?size=100&id=xAaObeSpTZ1s&format=png&color=000000"
                alt=""
              />
            ) : (
              <img
                src="https://img.icons8.com/?size=100&id=zHGe1m3ybK6s&format=png&color=000000"
                alt=""
              />
            )}
          </button>
        </div>
        <div className={`${open ? "block" : "hidden"} flex`}>
          <div className="px-2 py-2 bg-blue-950 rounded-md m-4 text-white font-semibold self-center">
            Webinar.gg
          </div>
          <img
            className="w-14 h-14 rounded-full m-4 ml-14"
            src="https://cdni.iconscout.com/illustration/premium/thumb/female-user-image-illustration-download-in-svg-png-gif-file-formats--person-girl-business-pack-illustrations-6515859.png?f=webp"
            alt="img hai"
          />
        </div>
        {/* Navigation bar */}
        <div className={`${open ? "block" : "hidden"}`}>
          <NavButton Function={"Home"} Img={""} />
          <NavButton Function={"Webinar"} Img={""} />
          <NavButton Function={"Billing"} Img={""} />
          <NavButton Function={"UserManagement"} Img={""} />
          <NavButton Function={"Setting"} Img={""} />
        </div>
      </div>
      {/* ..................................................................... */}
      <div className="w-full grid grid-cols-5  gap-4 p-4  ">
        {/* UserCard Section */}
        <div className=" col-span-6 flex justify-center lg:col-span-2  ">
          <div className="h-64 w-52 rounded-md bg-gray-100 p-4 mt-14 shadow-xl">
            <img
              className="h-24 w-24 rounded-md bg-amber-50 mx-auto"
              src="https://cdni.iconscout.com/illustration/premium/thumb/female-user-image-illustration-download-in-svg-png-gif-file-formats--person-girl-business-pack-illustrations-6515859.png?f=webp"
              alt="User"
            />
            <h1 className="text-center font-bold mt-2">Sahnawaz Hussain</h1>
            <h1 className="text-center mt-1">Sahnawaz@gmial.com</h1>
            <h1 className="text-center mt-1">+91 9999999999</h1>
            <h1 className="text-center mt-1">Bihar, Patna</h1>
          </div>
        </div>

        <div className="lg:col-span-2 col-span-6  bg-gray-50 text-white flex items-center justify-center">
          <div className="bg-amber-600 w-5/6 h-3/6 flex">
            
            
          </div>
        </div>

        <div className="lg:col-span-1 col-span-6 bg-yellow-50 flex items-center justify-center">
          Extra Panel
        </div>
      </div>
    </div>
  );
}

export default SideBar;

import React, { useContext } from "react";
import { assets } from "../assets/assets.js";
import { AppContext } from "../context/appContext.jsx";
const Header = () => {

  const {userData}  = useContext(AppContext);
  return (
    <div className="flex flex-col items-center justify-center py-10 h-screen text-center">
      <img
        src={assets.header_img}
        alt="Header"
        className="w-36 sm:w-42 rounded-full mb-6"
      />
      <h1 className="flex items-center gap-2 text-xl mb-2 sm:text-3xl font-medium">
        Hey { userData ? userData.name : "Developer"}!{" "}
        <img
          src={assets.hand_wave}
          alt="hand wave "
          className="w-8 aspect-square"
        />
      </h1>
      <h2 className="text-3xl sm:text-5xl font-semibold mb-4">
        Welcome to our app
      </h2>
      <p className="mb-8 max-w-md px-4 text-gray-600 sm:text-lg">
        Let's start with a quick product tour and we will have you up and
        running in no time!
      </p>

      <button className="border border-gray-500 px-8 py-2 rounded-full hover:bg-gray-100 transition-all">
        Get Started
      </button>
    </div>
  );
};

export default Header;

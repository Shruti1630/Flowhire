import React from "react";
// Using a different image for variety - change this to any image you want
import testimonyImage from "../../../assets/images/slide3.png"; // Changed from foundedImg.png
import { BsPlayFill, BsStarFill } from "react-icons/bs";

const Testimony = ({ item }) => {
  return (
    <div className="relative inline-block cursor-pointer w-full lg:mx-4 p-4 pt-0">
      <div className="w-full flex items-start lg:items-center flex-col lg:flex-row gap-7 justify-start">
        <div className="w-full lg:w-[40%] relative">
          <img src={testimonyImage} alt={item.title} className="w-full rounded-md" />
          <span className="absolute top-0 w-full h-full flex items-center justify-center text-white">
            <span className="bg-black/50 rounded-full flex items-center w-[60px] h-[60px] justify-center cursor-pointer hover:bg-primary transition-all">
              <BsPlayFill size={59} />
            </span>
          </span>
        </div>
        <div className="flex flex-col items-start justify-start gap-5 w-full lg:w-[60%]">
          {/* Changed the line beside image to show rating stars */}
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              <BsStarFill />
              <BsStarFill />
              <BsStarFill />
              <BsStarFill />
              <BsStarFill />
            </div>
            <span className="text-sm font-medium text-gray-500">5.0</span>
          </div>
          <h2 className="sm:text-xl text-base tracking-wide font-semibold text-gray-500">
            {item.title}
          </h2>
          <p className="lg:text-3xl text-xl w-full lg:max-w-[670px] whitespace-normal text-navbg">
            <i>"{item.details}"</i>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Testimony;
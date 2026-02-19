import React from "react";
import logo from "../assets/logo.png"

export default function Footer() {
  return (
    <>
      <div className="bg-white relative z-30 p-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src={logo} className="w-15" alt="logo-img" />
            <p className="w-50 text-2xl">Recipe</p>
          </div>
          <div>
            <p className="text-2xl text-blue-600">Route</p>
          </div>
        </div>
        <hr className="text-gray-400" />
        <div>
            <p className="mb-0 text-gray-500 text-center">© 2025 Nagy Osama™. All Rights Reserved.</p>
        </div>
      </div>
    </>
  );
}

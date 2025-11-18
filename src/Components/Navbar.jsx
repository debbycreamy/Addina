import React from "react";
import assets from "../assets/icon1.svg";
import icon2 from "../assets/icon2.svg";

function Navbar() {
  return (
    <nav className=" w-screen fixed top-0 left-0 z-50   ">
      <div className=" first-nav flex bg-[#b18b5e]  text-white text-center py-2 text-sm px-12">
        <div>
          <p> +380961381876</p>
        </div>

        <div className="mx-auto">
          <p> TAKE CARE OF YOUR Health 25% OFF USE CODE “ DOFIX03 ”</p>
        </div>

        <ul className="ml-auto  flex space-x-4">
          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>English</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Spanish
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                French
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                German
              </li>
              <hr className="text-gray-300" />
            </ul>
          </li>

          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>USD</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                EUR
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                CHF
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                GBP
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                AUD
              </li>
            </ul>
          </li>

          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>Setting</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                My Profile
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                whishlist
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Cart
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Logout
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <div className=" second-nav bg-white text-black px-12 max-w-[1440px] mx-auto   py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/furniture/logo/logo.svg"
            alt="icon logo"
            className="h-8"
          />
        </div>

        <ul className="hidden md:flex items-center space-x-8">
          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>Home</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 bg-white text-left text-black shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Pharmacy Store
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Furniture Store
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Grocery Store
              </li>
              <hr className="text-gray-300" />
            </ul>
          </li>

          <li>
            <a href="#" className="hover:text-green-400 no-underline">
              About
            </a>
          </li>

          {/* Shop Dropdown */}
          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>Shop</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2  hover:bg-[#b18b5e] cursor-pointer">
                Products
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Products Details
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                wishlist
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Cart
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Checkout
              </li>
              <hr className="text-gray-300" />
            </ul>
          </li>

          {/* Page Dropdown */}
          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>Page</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                About us
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Find a store
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Portfolio
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Portfolio Details
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                FAQ
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Coming Soon
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                404
              </li>
              <hr className="text-gray-300" />
            </ul>
          </li>

          <li className="relative group">
            <button className="flex items-center space-x-1 hover:text-green-400 no-underline focus:outline-none">
              <span>Blog</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <ul className="absolute left-0 top-full mt-2 w-40 text-left bg-white text-black  shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Blog Default
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Blog Grid
              </li>
              <hr className="text-gray-300" />
              <li className="px-4 py-2 hover:bg-[#b18b5e] cursor-pointer">
                Blog Details
              </li>
              <hr className="text-gray-300" />
            </ul>
          </li>

          <li>
            <a href="#" className="hover:text-green-400 no-underline">
              Contact
            </a>
          </li>
        </ul>

        <div className="hidden md:flex gap-4 items-center">
          <img src={assets} alt="cart icon" className="w-6 h-6" />
          <img src={icon2} alt="user icon" className="w-6 h-6" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

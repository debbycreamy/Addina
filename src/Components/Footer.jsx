import React from 'react'
import { RiFacebookFill,} from "react-icons/ri";
import { FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdOutlineLocationOn } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div className=" bg-gray-800 text-white py-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-screen  pt-20 p-4 pl-18">
        <div>
          <div className="flex items-center space-x-4">
            <img
              src="https://gramentheme.com/html/addina/assets/imgs/furniture/logo/logo.svg"
              alt="icon logo"
              className="h-8"
            />
          </div>
          <p className="text-sm my-8">
            It helps designers plan out where the content will sit, the content
            to be written and approved.
          </p>
          <div className="flex space-x-4 mt-4 text-xl">
            <RiFacebookFill className="rounded-full p-2 hover:bg-[#b18b5e] text-3xl bg-white text-black transition duration-300" />
            <FaTwitter className="rounded-full p-2 hover:bg-[#b18b5e] text-3xl bg-white text-black transition duration-300" />
            <FaLinkedinIn className="rounded-full p-2 hover:bg-[#b18b5e] text-3xl bg-white text-black transition duration-300" />
            <FaInstagram className="rounded-full p-2 hover:bg-[#b18b5e] text-3xl bg-white text-black transition duration-300" />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Services</h2>
          <p className="text-sm">
            Log in <br /> <br />
            Whishlist <br /> <br />
            Return Policy <br /> <br />
            Privacy Policy <br /> <br />
            Shopping FAQs <br />
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Company</h2>
          <p className="text-sm">
            Home <br /> <br />
            About us <br /> <br />
            Pages <br /> <br />
            Blog <br /> <br />
            Contact us
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Contact </h2>
          <p className="text-sm">
            4517 Washington Ave. Manchester, Kentucky 39495
          </p>
          <br />
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MdOutlineLocationOn className="rounded-full p-2 hover:bg-gray-700 text-3xl bg-[#b18b5e] text-white transition duration-300" />
              <span>711-2880 Nulla St.</span>
            </div>

            <div className="flex items-start gap-2">
              <FaPhoneAlt className="rounded-full p-2 hover:bg-gray-700 text-3xl bg-[#b18b5e] text-white transition duration-300 " />
              <span>
                +964 742 44 763 <br />
                Mon - Sat: 9 AM - 5 PM
              </span>
            </div>
          </div>
        </div>
      </div>
      <hr />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-screen  pt-6 p-4 pl-18 text-center md:text-left">
        <div>
          <p className="text-sm">© 2024 Addina. All rights reserved.</p>
        </div>
        <div className='flex  gap-1'>
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/icons/payoneer.png"
            alt="payoneer"
          />
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/icons/maser.png"
            alt="mastercard"
          />
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/icons/paypal.png"
            alt="paypal"
          />
        </div>
        <div>
          <p>Terms & Condition Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}



export default Footer
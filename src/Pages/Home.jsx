import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import  { useEffect } from "react"; 


const Home = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const skills = [
    { name: "Furniture", level: 70 },
    { name: "Handmade", level: 54 },
    { name: "Craft", level: 80 },
  ];

  return (
    <>
      <div
        className="relative w-screen h-[200px] md:h-[300px] mt-24
      bg-[url('https://gramentheme.com/html/addina/assets/imgs/bg/breadcrumb-bg.jpg')] 
      bg-no-repeat bg-cover bg-position-[center_24px]"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white  ">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-lg md:text-xl text-gray-200 flex gap-6">
            Home <li>About Us</li>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-screen  pt-20 p-4 pl-18">
        <div className=" p-6">
          <p className="text-md text-[#b18b5e]">WE DESIGN FURNITURE</p>
          <h2 className="text-xl font-bold mb-4">Our Core Divisions</h2>
          <p className="text-gray-700">
            Ut leo. Vivamus aliquet elit ac nisl. Aenean leo ligula, porttitor
            eu, consequat vitae, eleifend ac enim. Sed cursus turpis vitae
            tortor. Vestibulum ante ipsum primis in faucibus orci luctus et
            ultrices posuere cubilia Curae; Fusce id
          </p>

          <div className="space-y-6 mb-4 pt-16">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className="bg-[#b18b5e] h-3 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <img
              src="https://gramentheme.com/html/addina/assets/imgs/furniture/about/about-image2.jpg"
              alt="yellow chair and table"
            />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/furniture/about/about-image1.jpg"
            alt="pink couch and lamp"
          />
        </div>
      </div>

      <div className="w-full h-screen flex items-center justify-center">
        <a className="relative" href="https://www.youtube.com/watch?v=YkfPITD2C8Y" target="_blank" rel="noopener noreferrer">
          <img
            src="https://gramentheme.com/html/addina/assets/imgs/furniture/about/about-video-image.jpg"
            alt="video placeholder"
            className="cursor-pointer"
          />
          <div
            className=" absolute inset-0  flex items-center justify-center pointer-events-none"
            data-aos="zoom-in" 
            data-aos-duration="2000" 
            data-aos-delay="300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 text-white border absolute border-b-yellow-950 rounded-2xl "
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </a>
      </div>
    </>
  );
};

export default Home;

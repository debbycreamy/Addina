import React from 'react'


const Cards = ({ title, text, image, buttonLabel, bgcolor , extraContent }) => {
  return (
    <div
      style={{ backgroundColor: bgcolor }}
      className="bg-white shadow-md  rounded-lg p-12  flex flex-col items-center"
    >
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="text-gray-600">{text}</p>

      {buttonLabel && (
        <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg">
          {buttonLabel}
        </button>
      )}

      {image && <img src={image} alt={title} className="" />}
      {extraContent && <div className="mt-4">{extraContent}</div>}
    </div>
  );
};

export default Cards
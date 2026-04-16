import React from "react";

const Cards = () => {
  return (
    <div className="px-10 py-10 bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-md shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
          <img
            src="/images/card.jpg"
            alt="Card"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 transition-colors duration-300 hover:text-blue-600">
              Title
            </h2>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-3 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
              Category
            </button>
            <p className="text-base text-gray-700 leading-relaxed transition-colors duration-300 hover:text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;

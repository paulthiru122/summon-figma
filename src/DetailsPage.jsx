import React from "react";

const DetailsPage = () => {
  return (
    <div className="bg-[#0C1014] h-full px-[100px] ">
      <header className="flex py-4 justify-between items-center">
        <div className="flex justify-between">
          <img
            src="https://bags.fm/assets/images/bags-icon.png"
            alt=""
            className="h-[32px] w-[32px] "
          />
        </div>
        <div className="bg-[#04CF37] flex rounded-xl p-1 cursor-pointer ">
          <span>+</span>
          <span>new coin</span>
        </div>
      </header>

      {/* //here starts the form  */}

      <div className="mx-auto">
        <div className="bg-[#14181B] rounded-full p-6 mx-auto w-[200px] h-[200px] ">
          <img src="https://bags.fm/assets/images/upload-image.webp" alt="" />
        </div>
        <div className="flex flex-col  justify-center  items-center">
            
        <input
          type="text"
          className="bg-[#14181B]  p-3 rounded-full w-150  placeholder-gray-300   mt-8"
          placeholder="Name"
          />
        <input
          type="text"
          className="bg-[#14181B]  p-3 rounded-full w-150  placeholder-gray-300   mt-8"
          placeholder="Ticker"
          />
        <textarea
          type="text"
          className="bg-[#14181B]  p-4 rounded-full w-150 flex items-center   placeholder-gray-300   mt-8"
          placeholder="Description"
          />
          </div>
      </div>
    </div>
  );
};

export default DetailsPage;

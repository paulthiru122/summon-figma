import React from "react";
import challenge from "./assets/rocket/challenge-img.svg";
import logo from "./assets/logo.svg";
import challenge2 from './assets/rocket/challenge2.svg'

const Header = () => {
  return (
    <div>
      <div className="  bg-[#1E1E1E] text-white min-h-screen ">
        <div className="flex justify-between  navbar  ">
          <img src={logo} alt="logo" />
          <button className=" nav-button  bg-white text-black rounded-xl cursor-pointer  ">
            Get Started{" "}
          </button>
        </div>
        <section className="lg:flex bannermain-div">
          <div className="main-div">
            <h1 className="font-bold  ">
              Launch with Confidence on Summon Studio
            </h1>
            <p className="mt-[24px] text-[20px] text-red-500">
              A launchpad for ambitious projects in the Internet Capital Markets
              on Sui. Earn lifetime trading fees as your token gains traction -
              and generate the capital you need to build, directly from market
              activity
            </p>
            <button className="btn-heading">Launch with Summon Studio</button>
          </div>

          <img src={challenge} alt="" className="img-right img-laptop" />
          <img src={challenge2} alt=""  className="img-responsive"/>
        </section>{" "}
      </div>{" "}
    </div>
  );
};

export default Header;

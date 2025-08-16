import "./App.css";
import logo from "./assets/logo.svg";
import robo from "./assets/robo.svg";
import robo_bg from "./assets/robo_bg.svg";
import bg_gray from "./assets/bg-gray.svg";
import stoke from "./assets/stoke.png";
import gold from "./assets/gold.png";
import one from "./assets/one.png";
import rocket from "./assets/rocket/rocket.svg";
import dffdff from "./assets/bottom-arrow.svg";
import phone from "./assets/rocket/smphone.png";
import smallrocket from "./assets/rocket/smallrocket.png";
import green from "./assets/rocket/blur-green.png";
import bg from "./assets/rocket/bg-blur.png";
import challenge from "./assets/rocket/challenge-img.svg";
import two from "./assets/rocket/two.png";
import three from "./assets/rocket/three.png";
function App() {
  return (
    <div className="  bg-[#1E1E1E] text-white ">
      <div className="flex justify-between mr-[200px] navbar  ">
        <img src={logo} alt="logo" />
        <button className="h-[44px] nav-button w-[120px] bg-white text-black rounded-xl ">
          Get Started{" "}
        </button>
      </div>
      <section className="flex bannermain-div">
        <div className="main-div">
          <h1 className="font-bold ">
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

        <img src={challenge} alt="" className="img-right" />
      </section>

      <section className="flex main5 relative">
        <div className="shadow-left"></div>

        <img src={stoke} alt="" />

        <div className="builder-div  flex flex-col justify-center items-center ">
          <h2>Designed for Builders - Not Just Memes</h2>
          <p className="p-less ">
            Summon Studio is a no-code token launch platform built for real
            projects. Tokens launched here include built-in trading fees,
            letting you earn automatically from every buy and sell. No presales,
            no VC - just simple infrastructure for generating capital while you
            build
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-center">Why Launch on Summon Studio?</h2>

        <div className="flex gap-6">
          <div className="main-box ">
            {/* <div className="div-img">fdf</div> */}

            <img src={gold} alt="" className="div-img " />
            <img
              src={gold}
              alt=""
              className="absolute top-4  "
              style={{ left: "40%" }}
            />

            <h3>Lifetime Fee Earnings</h3>
            <p>Earn 1.25% on every trade - automatically and forever</p>
          </div>

          <div className="main-box ">
            <div className="main-box-img-div">
              <div className=" div-img8"></div>
              <img src={phone} alt="" className="absolute" />
            </div>

            <h3>Fund Your Project as You Grow</h3>
            <p>Your token earns capital through trading activity</p>
          </div>

          <div className="main-box ">
            <div className="main-box-img-div">
              <div className=" div-img9"></div>
              <img src={smallrocket} alt="" className="absolute" />
            </div>

            <h3>Instant, No-Code Launch</h3>
            <p>Launch in minutes. Just name, ticker and image</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-center">How it works</h2>

        <div className="flex">
          <div className="main-box ">
            <div className="main-box-img-div">
              <div className=" div-img2"></div>
              <img src={one} alt="" className="absolute" />
            </div>

            <h3>Upload your icon image and optionally verify X</h3>
          </div>
          <div className="main-box ">
            <div className="main-box-img-div">
              <div className=" div-img2"></div>
              <img src={two} alt="" className="absolute" />
            </div>

            <h3>Review & sign - your token goes live</h3>
          </div>
          <div className="main-box ">
            <div className="main-box-img-div">
              <div className=" div-img2"></div>
              <img src={three} alt="" className="absolute" />
            </div>

            <h3>Fill in your project name and ticker</h3>
          </div>
        </div>
      </section>
      <div>
        <div className="absolute  rocket">
          <img src={rocket} alt="" className="img-rocket none" />
        </div>
        <section className="flex   justify-between  main2">
          <div className="fir-div">
            <h2>Ready to Launch and Earn While You Build?</h2>
            <p>
              Summon Studio gives you the tools to launch quickly and earn from
              every trade - letting your project grow without outside funding
            </p>
            <button className="btn-heading flex justify-center items-center  ">
              Launch on summon Studio
            </button>
            <div className="blue-div"></div>
          </div>
        </section>
      </div>
      <section className="faq-section">
        <h2>FAQ</h2>
        <div className="main3">
          <div className="flex justify-between   " style={{ marginBottom: 12 }}>
            <p className="">Is this a presale or token sale?</p>
            <img src={dffdff} alt="" />
          </div>
          <span>No. You earn from trading volume - not selling supply.</span>
        </div>

        <div className="main4">
          <div className="flex justify-between   ">
            <p className="">Is this a presale or token sale?</p>
            <img src={dffdff} alt="" />
          </div>
        </div>

        <div className="main4">
          <div className="flex justify-between   ">
            <p className="">Do I need technical knowledge?</p>
            <img src={dffdff} alt="" />
          </div>
        </div>
        <div className="main4">
          <div className="flex justify-between   ">
            <p className="">Can anyone trade my token after launch?</p>
            <img src={dffdff} alt="" />
          </div>
        </div>

        <div className="main4">
          <div className="flex justify-between   ">
            <p className="">Is the trading fee permanent?</p>
            <img src={dffdff} alt="" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;

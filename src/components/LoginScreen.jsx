import React, { useState } from "react";
import Register from "./Register";
import startBtn from "../assets/start_btn.png";
import bgImage from "../assets/Start-bg.png";
import logo from "../assets/kanoo.png";
export default function LoginScreen({ onBack }) {
  const [email, setEmail] = useState("");
  const [registerPage, setRegisterPage] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with:", email);
  };

  if (registerPage) {
    return <Register onBack={() => setRegisterPage(false)} />;
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-6"
      style={{
        background: "linear-gradient(135deg, #a8d8ea 0%, #7ec8e3 40%, #b0e0f0 100%)",
      }}
    >
 

   <img
              src={bgImage}
              alt="bg"
              className="absolute inset-0 w-full h-full"
            />
      {/* Overlay Gradient */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(112, 230, 251, 0.82) 100%)",
        }}
      />
  <img
            src={logo}
            alt="logo"
            className="absolute top-[3%] lg:top-[8%] left-1/2 -translate-x-1/2 w-[18%] md:w-[20%] lg:w-[18%] object-contain"
          />

      {/* Main Card - Reduced base width and padding for mobile */}
   <div
  className="relative w-[75%] max-w-[220px] lg:max-w-[380px] xl:max-w-[420px] mx-auto rounded-sm px-3 lg:px-10 xl:px-12 py-4 lg:py-8 xl:py-10 flex flex-col items-center transition-all"
  style={{
    background: "#0d0d5e",
    border: "1.5px solid rgba(100,100,200,0.3)",
    boxShadow: "0 8px 40px rgba(0,0,30,0.35)",
  }}
>
  {/* Close Button */}
  <button
    onClick={onBack}
    className="absolute top-1 right-1 lg:top-3 lg:right-3 xl:top-4 xl:right-4 w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center text-[10px] lg:text-[16px] xl:text-[18px] text-gray-400 hover:text-white transition-colors"
  >
    ✕
  </button>

  {/* Title */}
  <h2 className="text-white text-[12px] lg:text-[18px] xl:text-[22px] font-bold text-center mb-1.5 lg:mb-3 xl:mb-4">
    Please Login Account
  </h2>

  {/* Divider */}
  <div
    className="w-full h-px mb-3 lg:mb-5 xl:mb-6"
    style={{
      background: "linear-gradient(90deg, transparent, rgba(150,160,255,0.35), transparent)",
    }}
  />

  {/* Form */}
  <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
    
    {/* Label */}
    <label className="text-[#c5c8f0] text-[9px] lg:text-[13px] xl:text-[15px] text-center mb-2 lg:mb-2.5 xl:mb-3">
      Please enter your email id
    </label>

    {/* Input */}
    <input
      type="email"
      placeholder="Enter here"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
      className="w-[80%] px-2 lg:px-4 h-[24px] lg:h-[40px] xl:h-[48px] rounded-[3px] lg:rounded-md text-black bg-white mb-4 lg:mb-6 xl:mb-8 text-[9px] lg:text-[14px] xl:text-[16px] focus:outline-none transition-all"
      style={{ boxShadow: "0 0 0 0px transparent" }}
      onFocus={(e) => (e.target.style.boxShadow = "0 0 0 2px rgba(255,193,7,0.5)")}
      onBlur={(e) => (e.target.style.boxShadow = "0 0 0 0px transparent")}
    />

    {/* START GAME Button */}
    <button
      type="submit"
      className="w-[45%] lg:w-[65%] xl:w-[75%] mb-4 lg:mb-6 xl:mb-8 hover:scale-105 active:scale-95 transition-transform duration-150"
      style={{ background: "none", border: "none", cursor: "pointer" }}
    >
      <img
        src={startBtn}
        alt="Start Game"
        className="w-full h-auto drop-shadow-[0_4px_12px_rgba(245,167,0,0.5)]"
      />
    </button>
  </form>

  {/* Register Row */}
  <div className="flex items-center gap-1 text-[8.5px] lg:text-[12px] xl:text-[14px] text-[#9da0c8]">
    Don't have an account?
    <button
      onClick={() => setRegisterPage(true)}
      className="text-[#FFC107] font-bold hover:text-yellow-300 transition-colors text-[8.5px] lg:text-[12px] xl:text-[14px]"
    >
      Register
    </button>
  </div>
</div>
    </div>
  );
}
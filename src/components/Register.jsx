import React, { useState, useEffect } from 'react';
import bgImage from "../assets/regOg.png";
import slidePhto from "../assets/reg/1.png";
// TODO: Import your other images here when you have them!
  import slidePhto2 from "../assets/Group 351 (1).png";
  import slidePhto3 from "../assets/Group 349 (2).png"; ; 
  import slidePhto4 from "../assets/Jetour.png";

import nextBtnSvg from "../assets/nextBlue_btn.svg"; 
import topLogo from "../assets/kanoo.png";
import footerLogo from "../assets/kanooFooter.png";
import verifyBtnSvg from "../assets/verifyBtn.svg";
import { useRef } from "react";
function Register() {
  const [showOtpModal, setShowOtpModal] = useState(false); 
  const [currentSlide, setCurrentSlide] = useState(0);
const cityRef = useRef(null);
  // 1. Define your slides array here. Replace the duplicates with your new imports later.
  const slideImages = [slidePhto, slidePhto2, slidePhto3, slidePhto4]; 

  // 2. Auto-play the slideshow every 3 seconds (3000ms)
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide === slideImages.length - 1 ? 0 : prevSlide + 1));
    }, 3000);
    return () => clearInterval(slideInterval); // Cleanup timer
  }, [slideImages.length]);


  const handleFocus = () => {
  setTimeout(() => {
    cityRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 300); // wait for keyboard
};
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden flex items-center justify-center bg-[#0B054EE5] font-sans py-4 lg:py-10 px-2 lg:px-4">

      {/* Background */}
      <img
        src={bgImage}
        alt="bg"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      
      {/* Top Logo */}
      <div className="absolute top-4 lg:top-6 w-full flex justify-center z-20">
        <img 
          src={topLogo} 
          alt="Kanoo Daily Rental" 
          className="h-[18px] lg:h-[40px] w-auto object-contain transition-all" 
        />
      </div>

      {/* Main Wrapper */}
      <div className="relative z-20 flex flex-row items-stretch justify-center w-full max-w-[85%] sm:max-w-[560px] lg:max-w-[75%] xl:max-w-[80%] mx-auto gap-4 lg:gap-6 mt-8 lg:mt-0">

        {/* Left Side Image Slider - Removed Border */}
        <div className="flex relative w-[35%] lg:w-[40%] max-w-[320px] rounded-[6px] lg:rounded-[10px] overflow-hidden  border-none outline-none ring-0 bg-transparent">
          
          {/* Loop through images for a smooth fade effect */}
          {slideImages.map((imgSrc, index) => (
            <img
              key={index}
              src={imgSrc}
              alt={`Jetour Car ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover border-none outline-none transition-opacity duration-700 ease-in-out ${
                currentSlide === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Slider Dots */}
          <div className="absolute bottom-1.5 lg:bottom-4 w-full flex justify-center gap-1 lg:gap-2 z-10">
            {slideImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-1 h-1 lg:w-2 lg:h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? "bg-white" 
                    : "bg-transparent border border-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side Form Container */}
        <div
          className="flex-1 flex flex-col justify-center h-full px-3 py-4 lg:px-8 lg:py-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)] rounded-[6px] lg:rounded-[12px]"
          style={{ background: "rgba(11, 5, 78, 0.95)" }}
        >
          {/* Title */}
          <h1
            className="text-[12px] lg:text-[24px] font-bold mb-1.5 lg:mb-3 inline-block tracking-wide text-white transition-all"
          >
            User Details
          </h1>

          {/* Horizontal divider line */}
          <div
            className="w-full h-[1px] mb-2.5 lg:mb-5"
            style={{ background: "rgba(112, 230, 251, 0.2)" }}
          />

          {/* Form */}
          <form className="grid grid-cols-2 gap-x-2 lg:gap-x-4 gap-y-2.5 lg:gap-y-2">
            
            {/* First Name */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">First Name</label>
              <input
                placeholder="Enter here"
                className="h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md px-1.5 lg:px-3 text-[8.5px] lg:text-[14px] outline-none text-black bg-white placeholder-gray-400 focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]" 
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">Last Name</label>
              <input
                placeholder="Enter here"
                className="h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md px-1.5 lg:px-3 text-[8.5px] lg:text-[14px] outline-none text-black bg-white placeholder-gray-400 focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">Email</label>
              <input
                type="email"
                placeholder="Enter here"
                className="h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md px-1.5 lg:px-3 text-[8.5px] lg:text-[14px] outline-none text-black bg-white placeholder-gray-400 focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">Phone Number</label>
              <div className="flex h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md overflow-hidden focus-within:ring-1 lg:focus-within:ring-2 focus-within:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]">
                <div className="px-1.5 lg:px-3 flex items-center text-[8.5px] lg:text-[14px] text-gray-500 shrink-0 bg-[#E6E6E6] border-r border-gray-300 font-medium">
                  (+000)
                </div>
                <input
                  type="tel"
                  placeholder="00-0000"
                  className="flex-1 px-1.5 lg:px-3 w-full outline-none text-[8.5px] lg:text-[14px] text-black bg-white placeholder-gray-400"
                />
              </div>
            </div>

            {/* Country */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">Country</label>
              <select
                className="h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md px-1.5 lg:px-3 text-[8.5px] lg:text-[14px] outline-none text-gray-400 bg-white appearance-none focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]"
                style={{
                  backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 0.25rem center",
                  backgroundSize: "0.5em",
                }}
              >
                <option value="">Country</option>
                <option value="US">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>

            {/* City */}
            <div className="flex flex-col gap-0.5 lg:gap-1.5">
              <label className="text-white text-[8px] lg:text-[15px] font-semibold tracking-wide transition-all">City</label>
              <input
                placeholder="Enter here"
                className="h-[26px] lg:h-[40px] rounded-[2px] lg:rounded-md px-1.5 lg:px-3 text-[8.5px] lg:text-[14px] outline-none text-black bg-white placeholder-gray-400 focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all w-[95%] lg:w-[95%]"
             
               ref={cityRef}
  onFocus={handleFocus}
             />
            </div>
          </form>

          {/* NEXT Button */}
          <div className="mt-3.5 lg:mt-8 w-full flex justify-center">
            <button 
              type="button"
              onClick={() => setShowOtpModal(true)}
              className="hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none"
            >
              <img
                src={nextBtnSvg}
                alt="Next"
                className="h-[28px] lg:h-[60px] w-auto object-contain transition-all"
              />
            </button>
          </div>
       
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-2 lg:bottom-6 w-full flex justify-center z-20 pointer-events-none">
        <img 
          src={footerLogo} 
          alt="" 
          className="h-[8px] lg:h-[14px] w-auto object-contain opacity-70 transition-all" 
        />
      </div>

      {/* OTP MODAL OVERLAY */}
      {showOtpModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-[2px] px-4"
          style={{ background: "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(112, 230, 251, 0.82) 100%)" }}
        >
          {/* Modal Box */}
          <div 
            className="relative flex flex-col items-center w-full max-w-[240px] lg:max-w-[350px] py-6 lg:py-8 px-5 lg:px-6 rounded-[6px] lg:rounded-lg shadow-[0_15px_50px_rgba(0,0,0,0.6)]"
            style={{
              background: "rgba(17, 12, 85, 0.98)",
              border: "1px solid rgba(112, 230, 251, 0.2)"
            }}
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowOtpModal(false)}
              className="absolute top-2 lg:top-3 right-3 lg:right-4 text-white/50 hover:text-white transition-colors text-[12px] lg:text-[16px]"
            >
              ✕
            </button>

            <h2 className="text-white text-[12px] lg:text-[15px] font-bold tracking-wide mb-1.5 lg:mb-2 transition-all">
              Please Verify Account
            </h2>
            
            <p className="text-center text-[9px] lg:text-[11px] text-white/80 leading-relaxed mb-3 lg:mb-4 transition-all">
              We sent a one-time code to your<br/>email. Enter it below.
            </p>

            {/* OTP Input Squares */}
            <div className="flex gap-2 lg:gap-3 mb-3 lg:mb-4">
              {[1, 2, 3, 4].map((index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  placeholder="0"
                  className="w-[30px] h-[35px] lg:w-[42px] lg:h-[58px] rounded-[3px] lg:rounded bg-white text-center text-[14px] lg:text-lg font-bold text-black outline-none focus:ring-1 lg:focus:ring-2 focus:ring-[#70E6FB] transition-all"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button 
              className="hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none mb-2"
              onClick={() => setShowOtpModal(false)}
            >
              <img 
                src={verifyBtnSvg} 
                alt="Verify" 
                className="h-[35px] lg:h-[60px] w-auto object-contain cursor-pointer transition-all" 
              />            
            </button>

            {/* Resend Link */}
            <p className="text-[9px] lg:text-[11px] text-white/80 transition-all">
              Didn't get it?{" "}
              <span className="text-[#FFD700] font-bold cursor-pointer hover:underline">
                Resend
              </span>
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

export default Register;
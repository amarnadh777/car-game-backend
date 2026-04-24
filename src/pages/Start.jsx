import React, { useState } from "react";

import bgImage from "../assets/Start-bg.png";
import logo from "../assets/kanoo.png";
import title from "../assets/carrace.png";
import howToPlay from "../assets/how_to_play.png";
import startBtn from "../assets/start_btn.png";
import leaderboardBtn from "../assets/leaderboard.png";
import howToPlay1 from "../assets/how_to_play_banner.png";
import howToPlay2 from "../assets/how_to_play2.png";
import backBtn from "../assets/backBtn.png";
import nextBtn from "../assets/nextbtn.png";
import LeaderboardScreen from "../components/LeaderBoard";
import LoginScreen from "../components/LoginScreen";
import ScaleWrapper from "./ScaleWrapper";

// 🖥️ Fullscreen toggle button — always bottom-right
const FullscreenButton = () => {
  const toggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };
  return (
    <button
      onClick={toggle}
      title="Toggle Fullscreen"
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        zIndex: 9999,
        background: "rgba(0,0,0,0.45)",
        border: "1.5px solid rgba(255,255,255,0.25)",
        borderRadius: "10px",
        padding: "10px",
        cursor: "pointer",
        backdropFilter: "blur(8px)",
        transition: "transform 0.15s, background 0.15s",
        lineHeight: 0,
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      onMouseDown={e => e.currentTarget.style.transform = "scale(0.95)"}
      onMouseUp={e => e.currentTarget.style.transform = "scale(1.12)"}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
      </svg>
    </button>
  );
};

export default function StartScreen() {
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [step, setStep] = useState(1);

  const screens = {
    1: howToPlay1,
    2: howToPlay2,
  };

  const positions = {
    1: {
      back: "bottom-[12%] left-[32%] w-[16%] h-[10%]",
      next: "bottom-[12%] right-[28%] w-[20%] h-[10%]",
    },
    2: {
      back: "bottom-[26%] left-[30%] w-[18%] h-[12%]",
      next: "bottom-[26%] right-[30%] w-[20%] h-[12%]",
    },
  };

  if (showLeaderboard) {
    return (
      <>
        <LeaderboardScreen onBack={() => setShowLeaderboard(false)} />
        <FullscreenButton />
      </>
    );
  }

  if (showLogin) {
    return (
      <>
        <div className="w-full h-full">
          <LoginScreen onBack={() => setShowLogin(false)} />
        </div>
        <FullscreenButton />
      </>
    );
  }

  return (
    <>
      <div className="w-full h-full">
        <div className="">

          {/* 🔵 Background */}
          <img
            src={bgImage}
            alt="bg"
            className="absolute inset-0 w-full h-full"
          />

          {/* 🏁 Logo */}
          <img
            src={logo}
            alt="logo"
            className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[18%] md:w-[30%] lg:w-[18%] object-contain"
          />

          {/* 🏎️ Title */}
          <img
            src={title}
            alt="title"
            className="absolute top-[18%] lg:w-[50%] md:w-[50%] left-1/2 -translate-x-1/2 w-[40%]"
          />

          {/* 🚗 Buttons */}
          <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[.5%] w-[70%]">

            {/* HOW TO PLAY */}
            <button className="btn-img w-[25%]" onClick={() => setShowHowToPlay(true)}>
              <img src={howToPlay} alt="how to play" />
            </button>

            {/* START */}
            <button className="btn-img w-[30%]">
              <img src={startBtn} alt="start" />
            </button>

            {/* LEADERBOARD */}
            <button className="btn-img w-[25%]" onClick={() => setShowLeaderboard(true)}>
              <img src={leaderboardBtn} alt="leaderboard" />
            </button>

          </div>

          {/* 🔗 Login */}
          <p className="absolute bottom-[4%] left-1/2 -translate-x-1/2 text-white text-[1vw]">
            I have already played.{" "}
            <span
              className="text-yellow-400 cursor-pointer"
              onClick={() => setShowLogin(true)}
            >
              Login
            </span>
          </p>

        </div>

        {showHowToPlay && (
          <div className="absolute inset-0 z-50 flex items-center justify-center">

            {/* Background */}
            <div
              className="absolute inset-0 backdrop-blur-md"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(112,230,251,0.82) 100%)",
              }}
            />

            {/* Card — fills the full 1920x1080 canvas */}
            <div className="relative w-full h-full">

              {/* Image */}
              <img
                src={screens[step]}
                alt="how to play"
                className="absolute inset-0 w-full h-full object-contain"
              />

              {/* BACK */}
              <button
                onClick={() => {
                  if (step === 1) {
                    setShowHowToPlay(false);
                  } else {
                    setStep(step - 1);
                  }
                }}
                className={`absolute ${positions[step].back}`}
              >
                <img src={backBtn} alt="back" className="w-full" />
              </button>

              {/* NEXT / START */}
              <button
                onClick={() => {
                  if (step === 2) {
                    setShowHowToPlay(false);
                  } else {
                    setStep(step + 1);
                  }
                }}
                className={`absolute ${positions[step].next}`}
              >
                <img
                  src={step === 2 ? startBtn : nextBtn}
                  alt="next"
                  className="w-full"
                />
              </button>

            </div>
          </div>
        )}
      </div>

      {/* 🖥️ Fullscreen Button — fixed bottom-right */}
      <FullscreenButton />
    </>
  );
}
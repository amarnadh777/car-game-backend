import { Unity, useUnityContext } from "react-unity-webgl";
import { useEffect, useState, useRef } from "react";
import loadingAudio from "../assets/loadingSound.mp3";

function useOrientation() {
  const [isPortrait, setIsPortrait] = useState(() => 
    typeof window !== "undefined" ? window.innerHeight > window.innerWidth : false
  );
  const [viewportHeight, setViewportHeight] = useState(() => 
    typeof window !== "undefined" ? window.innerHeight : 0
  );

  useEffect(() => {
    // Debounce the resize event to improve performance on mobile devices 
    // where the address bar changes height frequently.
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsPortrait(window.innerHeight > window.innerWidth);
        setViewportHeight(window.innerHeight);
      }, 150);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return { isPortrait, viewportHeight };
}

function UnityGame() {
  const ua = navigator.userAgent;

  // Device detection
  const isAndroid = /Android/i.test(ua);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
  const isIPhone = /iPhone/i.test(ua);

  const buildPath = isMobile ? "/Build/android" : "/Build/windows";
  const streamingPath = isMobile ? "/Build/StreamingAssets_Mobile" : "/Build/StreamingAssets_PC";
  const { isPortrait, viewportHeight } = useOrientation();
  const [preview, setPreview] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(true);
  const [isFitScreen, setIsFitScreen] = useState(false);
  const [aspectCallCount, setAspectCallCount] = useState(0);
  const [audioBlocked, setAudioBlocked] = useState(false); 
  const [canGoFullscreen, setCanGoFullscreen] = useState(false);
const [isFullscreen, setIsFullscreen] = useState(false);

  const audioRef = useRef(null);

  // 🎨 Generate image
  const generateCard = async (gameData) => {
    setIsGeneratingCard(true);
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = 800;
      canvas.height = 800;

      // 🔥 1. LOAD YOUR CUSTOM FONT FILE HERE
      const customFont = new FontFace("MyRacerFont", "url(/MPLUS1p-Regular.ttf)");
      const customFontBold = new FontFace("MyRacerFontBold", "url(/MPLUS1p-ExtraBold.ttf)");
      try {
        const loadedFont = await customFont.load();
        const loadedFontBold = await customFontBold.load();
        document.fonts.add(loadedFont);
        document.fonts.add(loadedFontBold);
      } catch (error) {
        console.error("Font failed to load:", error);
      }

      // 2. Load Images - IMPORTANT: Attach onload BEFORE setting .src!
      const bg = new Image();
      const car = new Image();
      const logo = new Image();
      const championLogo = new Image(); 

      const imageLoadPromise = Promise.all([
        new Promise((resolve, reject) => {
          bg.onload = resolve;
          bg.onerror = () => reject(new Error("Failed to load /winner.png"));
        }),
        new Promise((resolve, reject) => {
          car.onload = resolve;
          car.onerror = () => reject(new Error(`Failed to load ${car.src}`));
        }),
        new Promise((resolve, reject) => {
          logo.onload = resolve;
          logo.onerror = () => reject(new Error("Failed to load /kanoologo.png"));
        }),
        new Promise((resolve, reject) => {
          championLogo.onload = resolve;
          championLogo.onerror = () => reject(new Error("Failed to load /championlogo.png"));
        }),
      ]).catch((error) => {
        console.error("Image loading error:", error);
        alert(error.message);
      });

      // Now set the sources!
      bg.src = "/winner.png";
      car.src = gameData?.car ? `/${gameData.car}.png` : "/car.png";
      logo.src = "/kanoologo.png";
      championLogo.src = "/champianlogo.png";

      // 3. Wait for images to finish loading
      await imageLoadPromise;

      // 4. Draw Background, Car, and Logos
      ctx.drawImage(bg, 0, 0, 800, 800);
      ctx.drawImage(car, -50, 20, 900, 500);
      ctx.drawImage(logo, 20, 20, 155, 28);

      const playerRank = parseInt(gameData?.rank || 18, 10);
      if (!isNaN(playerRank) && playerRank >= 1 && playerRank <= 3) {
        ctx.drawImage(championLogo, 323, 20, 195.19, 75.41);
      }

      // --- TEXT DRAWING LOGIC ---
      ctx.fillStyle = "white";

      ctx.textAlign = "center";
      ctx.font = "34px 'MyRacerFontBold', Arial";
      ctx.fillText(gameData?.name || "Moises Hurley", 400, 500);

      ctx.textAlign = "left";
      ctx.font = "bold 60px 'MyRacerFontBold', Arial";
      ctx.fillText(`${gameData?.speed || 144}`, 150, 600);

      let formattedTime = "00:48";
      if (gameData?.time !== undefined) {
        const numTime = Number(gameData.time);
        if (!isNaN(numTime)) {
          const m = Math.floor(numTime / 60);
          const s = Math.floor(numTime % 60);
          formattedTime = `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
        } else {
          formattedTime = String(gameData.time);
        }
      }

      ctx.font = "60px 'MyRacerFontBold', Arial";
      ctx.fillText(formattedTime, 495, 600);

      ctx.font = "60px 'MyRacerFontBold', Arial";
      ctx.fillText(`${gameData?.rank || 18}`, 480, 710);

      ctx.textAlign = "center";
      ctx.font = "18px 'MyRacerFont', Arial";

      let dateText = "30 January 2026";
      let timeText = "01:00 pm";
      if (gameData?.date) {
        const d = new Date(gameData.date);
        if (!isNaN(d.getTime())) {
          dateText = d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
          timeText = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }).toLowerCase();
        }
      }

      ctx.fillText(dateText, 310, 780);
      ctx.fillText(timeText, 530, 780);

      // Generate the final image URL
      const dataUrl = canvas.toDataURL("image/png");
      await handleShare(dataUrl);
    } catch (err) {
      console.error("Error generating or sharing card:", err);
    } finally {
      setIsGeneratingCard(false);
    }
  };

  const handleShare = async (image) => {
    try {
      const response = await fetch(image);
      const blob = await response.blob();
      const file = new File([blob], "score.png", { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "My Race Score!",
          text: "Check out my score on the Car Racing Game 🚗🔥",
          files: [file],
        });
      } else {
        setPreview(image);
        setShowShareModal(true);
      }
    } catch (err) {
      console.error("Error sharing:", err);
      setPreview(image);
      setShowShareModal(true);
    }
  };

  useEffect(() => {
    window.onRaceResultFromUnity = (data) => {
      console.log("🏁 Race Result:", data);
      const parsed = JSON.parse(data);
      generateCard(parsed);
    };

    return () => {
      delete window.onRaceResultFromUnity;
    };
  }, []);


  useEffect(() => {
    window.onLockAspectFromUnity = function (shouldLock, canGoFullscreenParam) {
      console.log("Aspect lock from Unity (Raw):", shouldLock);
      setAspectCallCount((prevCount) => prevCount + 1);

      
      // 1. Check if Unity sent a "true" value
      const rawShouldLockTrue = (
        shouldLock === true || 
        shouldLock === 1 || 
        shouldLock === "true" || 
        shouldLock === "True"
      );

      // 2. THE REVERSAL: If Unity sent true, treat it as false. If false, treat as true.
      const isAspectLocked = !rawShouldLockTrue; 
      
      console.log("Reversed Logic (isAspectLocked):", isAspectLocked);

      // 3. Handle Aspect Ratio based on the REVERSED logic
      if (!isMobile) {
        if (isAspectLocked) {
          setIsFitScreen(true);
        } else {
          setIsFitScreen(false);
        }
      }

      // 4. Set Fullscreen allowed based on REVERSED logic
      const isFullscreenAllowed = isAspectLocked;
      
      setCanGoFullscreen(isFullscreenAllowed);
      if (isFullscreenAllowed) {
        setShowFullscreenPrompt(true);
      }
    };

    return () => {
      delete window.onLockAspectFromUnity;
    };
  }, []);


  useEffect(() => {
    const handleFullscreenChange = () => {
      // document.fullscreenElement is not null when in fullscreen
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const {
    unityProvider,
    loadingProgression,
    isLoaded,
    requestFullscreen,
    sendMessage,
  } = useUnityContext({
    loaderUrl: `${buildPath}/NewStadiumHighPolyTest.loader.js`,
    dataUrl: `${buildPath}/NewStadiumHighPolyTest.data.unityweb`,
    frameworkUrl: `${buildPath}/NewStadiumHighPolyTest.framework.js.unityweb`,
    codeUrl: `${buildPath}/NewStadiumHighPolyTest.wasm.unityweb`,
    streamingAssetsUrl: streamingPath,
  });

  const loadingPercentage = Math.round(loadingProgression * 100);

  useEffect(() => {
    if (!isLoaded) {
      audioRef.current = new Audio(loadingAudio);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.6;

      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Autoplay blocked by browser. Waiting for user interaction.", err);
          setAudioBlocked(true); 
        });
      }
    } else {
      // Send message to Unity informing if device is mobile
      sendMessage("InputBridge", "SetInputIsTouch", isMobile ? 1 : 0);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [isLoaded, isMobile, sendMessage]);

  // Handle clicking anywhere to enable audio
  const handleEnableAudio = () => {
    if (audioBlocked && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setAudioBlocked(false); // Hide the text once playing successfully
        }).catch(err => console.log("Still blocked:", err));
      }
    }
  };

  // --- DEVICE SPECIFIC ASPECT RATIO LOGIC ---
  const getGameSize = () => {
    if (typeof window === "undefined") return { width: 0, height: 0 };
    
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
  
    const targetWidth = screenHeight * (16 / 9);
    const targetHeight = screenWidth * (9 / 16);
  
    if (targetWidth <= screenWidth) {
      return {
        width: targetWidth,
        height: screenHeight,
      };
    } else {
      return {
        width: screenWidth,
        height: targetHeight,
      };
    }
  };
  
  const gameSize = getGameSize();

// If in fullscreen OR Unity says fit screen, use 100%
  const containerStyle = (isFitScreen || isFullscreen)
    ? {
        width: "100%",
        height: "100%",
      }
    : {
       width: "100%",
        height: "100%",
      };
  // ------------------------------------------

  return (
    <div
      style={{
        width: "100vw",
        height: `${viewportHeight}px`,
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 👇 NEW ROTATION OVERLAY FIX 👇 */}
      {/* This blocks the screen securely without destroying the Unity instance! */}
      {isMobile && isPortrait && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 9999, // Guaranteed to be above everything else
            background: "#111",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <h2>🔄 Rotate Your Phone</h2>
          <p>Please rotate your device to landscape mode to play the game.</p>
        </div>
      )}
      {/* 👆 END ROTATION OVERLAY 👆 */}


      {/* Game Container */}
      <div
        style={{
          position: "relative",
          ...containerStyle,   
          backgroundColor: "#111",
          overflow: "hidden",
        }}
      >




        {isGeneratingCard && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 100,
              background: "rgba(0,0,0,0.8)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderBottom: "2px solid white",
                borderRadius: "50%",
                marginBottom: "16px",
                animation: "spin 1s linear infinite",
              }}
            />
            <style>{"@keyframes spin { 100% { transform: rotate(360deg); } }"}</style>
          </div>
        )}

        {/* Unity Canvas */}
        <Unity
          unityProvider={unityProvider}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
    
          }}
        />

        {/* Fullscreen Option Button & Popup */}
{isLoaded && !isIPhone && !isFullscreen && ((isMobile && aspectCallCount > 2) || (!isMobile && (canGoFullscreen || aspectCallCount > 2))) && (          <>
            {(showFullscreenPrompt || isMobile) ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 1000,
                  background: "rgba(0,0,0,0.85)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                }}
              >
                <div style={{
                  background: "#1a1a1a",
                  padding: "30px",
                  borderRadius: "16px",
                  border: "1px solid #333",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                  maxWidth: "90%",
                  width: "400px"
                }}>
                  <h2 style={{ color: "#fff", marginBottom: "12px", fontSize: "24px" }}>📺 Go Fullscreen</h2>
                  <p style={{ color: "#aaa", marginBottom: "24px", fontSize: "16px", lineHeight: "1.5" }}>
                    For the best gaming experience, please play in fullscreen mode.
                  </p>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                    <button
                      onClick={() => {
                        requestFullscreen(true);
                        setShowFullscreenPrompt(false);
                      }}
                      style={{
                        background: "#FF4500",
                        color: "white",
                        border: "none",
                        padding: "12px 24px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        borderRadius: "8px",
                        cursor: "pointer",
                        flex: 1,
                      }}
                    >
                      Enter Fullscreen
                    </button>
                    {!isMobile && (
                      <button
                        onClick={() => setShowFullscreenPrompt(false)}
                        style={{
                          background: "transparent",
                          color: "#fff",
                          border: "1px solid #555",
                          padding: "12px 24px",
                          fontSize: "16px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          flex: 1,
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => requestFullscreen(true)}
                style={{
                  position: "absolute",
                  bottom: "16px",
                  right: "16px",
                  zIndex: 100,
                  background: "rgba(0, 0, 0, 0.6)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                  transition: "all 0.2s ease"
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>

      {/* FULLSCREEN Loading Screen */}
      {!isLoaded && (
        <div 
          onClick={handleEnableAudio}
          style={{ 
            position: "absolute", 
            inset: 0, 
            zIndex: 1000, 
            cursor: audioBlocked ? "pointer" : "default"
          }}
        >
          {/* Background Video */}
          <video
            style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }}
            src="/loading2.mp4"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            disableRemotePlayback
          />

          {/* Minimal Progress UI */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "0",
              right: "0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none"
            }}
          >


            <h1
              style={{
                color: "white",
                fontSize: 20,
                fontWeight: "bold",
                marginBottom: 12,
                textShadow: "0px 2px 4px rgba(0,0,0,0.8)",
              }}
            >
              Loading Game... {loadingPercentage}%
            </h1>

            <div
              style={{
                width: 288,
                height: 8,
                background: "rgba(255,255,255,0.3)",
                borderRadius: 999,
                overflow: "hidden",
                boxShadow: "0px 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${loadingPercentage}%`,
                  background: "white",
                  transition: "width 0.3s",
                }}
              />
            </div>

            

            {audioBlocked && (
              <p style={{
                color: "rgba(255,255,255,0.8)",
                marginTop: "16px",
                fontSize: "14px",
                fontWeight: "bold",
                textShadow: "0px 2px 4px rgba(0,0,0,0.8)",
                animation: "pulse 2s infinite"
              }}>
                🔊 Tap anywhere for sound
              </p>
            )}
            <style>
              {`@keyframes pulse { 
                  0%, 100% { opacity: 1; } 
                  50% { opacity: 0.5; } 
                }`}
            </style>
          </div>
        </div>
      )}
    </div>
  );
}

export default UnityGame;
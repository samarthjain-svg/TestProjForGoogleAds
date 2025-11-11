import React, { useEffect, useRef } from "react";

function GoogleAds() {
  const adRef = useRef(null);

  useEffect(() => {
    // Load AdSense script if not already loaded
    if (!window.adsbygoogle) {
      const script = document.createElement("script");
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5939718589309200";
      script.async = true;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    // Wait for script to load and then push ads
    const timer = setTimeout(() => {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        console.log("AdSense loaded in React");
      } catch (error) {
        console.error("AdSense error:", error);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={adRef}
      style={{
        minHeight: "250px",
        width: "100%",
        margin: "20px 0",
        backgroundColor: "#f8f9fa",
        border: "1px solid #dee2e6",
      }}
    >
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          width: "100%",
          minHeight: "250px",
        }}
        data-ad-client="ca-pub-5939718589309200"
        data-ad-slot="1381276727"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}

export default GoogleAds;

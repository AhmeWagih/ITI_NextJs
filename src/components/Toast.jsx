import React, { useEffect, useState } from "react";

const Toast = ({ quotes }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fadeClass, setFadeClass] = useState("show");

  useEffect(() => {
    if (!quotes || quotes.length === 0) return;

    const interval = setInterval(() => {
      setFadeClass("");
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % quotes.length);
        setFadeClass("show");
      }, 300);
    }, 60000); // 60s

    return () => clearInterval(interval);
  }, [quotes]);

  if (!quotes || quotes.length === 0 || !visible) return null;

  const quote = quotes[currentIndex];

  return (
    <div className="position-fixed bottom-0 start-50 translate-middle-x p-3 w-100 d-flex justify-content-center" style={{ zIndex: 1080, maxWidth: "600px", pointerEvents: "none" }}>
      <div
        className={`md-snackbar ${fadeClass}`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        style={{
          transition: "opacity 0.3s ease, transform 0.3s ease",
          opacity: fadeClass === "show" ? 1 : 0,
          transform: fadeClass === "show" ? "translateY(0)" : "translateY(20px)",
          pointerEvents: "auto",
          width: "100%"
        }}
      >
        <div className="d-flex align-items-center w-100">
          <div className="flex-grow-1 pe-3">
            <div className="text-body2 text-white mb-1">
              "{quote.quote}"
            </div>
            <div className="text-white-50" style={{ fontSize: "12px" }}>
              — {quote.author} ({currentIndex + 1}/{quotes.length})
            </div>
          </div>
          <button
            type="button"
            className="md-snackbar-action flex-shrink-0"
            onClick={() => setVisible(false)}
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;

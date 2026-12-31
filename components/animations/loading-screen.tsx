
"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 1300);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1700);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen ${leaving ? "loading-screen-exit" : ""}`}
      role="status"
      aria-label="Loading PAL-DUNAMIS Driving School"
    >
      <div className="loading-content">
        <div className="loading-brand">
          <span className="loading-brand-name">
            PAL-DUNAMIS
          </span>
          <span className="loading-brand-subtitle">
            DRIVING SCHOOL
          </span>
        </div>

        <div className="loading-road">
          <div className="loading-car">
            <svg
              viewBox="0 0 160 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M22 48L31 30C34 24 39 21 46 21H105C111 21 116 24 120 30L132 48L143 52V66H15V53L22 48Z"
                fill="#C82026"
              />

              <path
                d="M42 29H69V45H33L42 29Z"
                fill="#F5F5F5"
              />

              <path
                d="M75 29H105C109 29 112 31 115 36L121 45H75V29Z"
                fill="#F5F5F5"
              />

              <path
                d="M15 52H143"
                stroke="#A71920"
                strokeWidth="3"
              />

              <rect
                x="19"
                y="48"
                width="10"
                height="7"
                rx="2"
                fill="#FDE68A"
              />

              <rect
                x="132"
                y="48"
                width="8"
                height="7"
                rx="2"
                fill="#FCA5A5"
              />

              <circle cx="43" cy="65" r="11" fill="#171717" />
              <circle cx="43" cy="65" r="5" fill="#D4D4D4" />
              <circle cx="115" cy="65" r="11" fill="#171717" />
              <circle cx="115" cy="65" r="5" fill="#D4D4D4" />
            </svg>
          </div>

          <div className="loading-road-line" />
        </div>

        <p className="loading-message">
          Getting you ready for the road...
        </p>
      </div>
    </div>
  );
}

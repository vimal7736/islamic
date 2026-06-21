"use client";

import React, { useState, useEffect, useRef } from "react";
import "./watch.css";
import { useTranslation } from "react-i18next";

export default function DailyRoutineWatch() {
  const { t } = useTranslation();
  const [time, setTime] = useState(new Date());
  const [tasbihCount, setTasbihCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [activeFace, setActiveFace] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const faceTimer = setInterval(() => {
      setActiveFace((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(faceTimer);
  }, [isHovered]);

  // Use a fixed default time for server rendering to prevent hydration errors
  const hours = mounted ? time.getHours() : 12;
  const minutes = mounted ? time.getMinutes() : 0;
  const seconds = mounted ? time.getSeconds() : 0;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

  // Fake countdown to next prayer (Asr)
  const remainingHours = 15 - hours > 0 ? 15 - hours : 0;
  const remainingMinutes = 59 - minutes;
  const remainingSeconds = 59 - seconds;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsHovered(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsHovered(false);
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        // Swiped left (go next)
        setActiveFace((prev) => (prev + 1) % 3);
      } else {
        // Swiped right (go prev)
        setActiveFace((prev) => (prev - 1 + 3) % 3);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="watch-main-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <input type="radio" name="face" id="f0" checked={activeFace === 0} onChange={() => setActiveFace(0)} />
      <input type="radio" name="face" id="f1" checked={activeFace === 1} onChange={() => setActiveFace(1)} />
      <input type="radio" name="face" id="f2" checked={activeFace === 2} onChange={() => setActiveFace(2)} />

      <div className="watch-container">

        <div className="watch-case">
          <div className="display-unit">

            <div className="view-wrapper">
              <div className="view logo-view" style={{ justifyContent: "center", alignItems: "center", gap: "24px" }}>
                <img
                  src="/logo.png"
                  alt="Tane"
                  style={{ width: "120px", height: "auto", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.1)" }}
                  className="shadow-lg"
                />
                <div style={{ padding: "8px 16px", borderRadius: "20px", background: "rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.1)", color: "var(--ring-green)", fontSize: "12px", fontWeight: "bold", textAlign: "center" }} className="amiri-text dark:bg-white/5 dark:border-white/10 dark:text-[#facc15]">
                  {t('hero.badge')}
                </div>
              </div>

              <div className="view face-ultra">
                <div className="comp comp-top-left">
                  <svg
                    style={{ width: "18px", height: "18px", color: "var(--ring-green)" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z"></path>
                  </svg>
                  <span style={{ fontSize: "9px", opacity: 0.6, marginTop: "2px" }} className="amiri-text">
                    {t('watch.fajr')}
                  </span>
                </div>
                <div className="comp comp-top-right">
                  <svg
                    style={{ width: "18px", height: "18px", color: "var(--ring-green)" }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"></path>
                  </svg>
                  <span style={{ fontSize: "9px", color: "var(--ring-green)", marginTop: "2px" }} className="amiri-text">
                    {t('watch.qbl')}
                  </span>
                </div>

                <div className="main-time">
                  <div className="h2" style={{ fontSize: "64px" }}>{displayHours}:{displayMinutes}</div>
                  <span>{ampm}</span>
                </div>

                <div
                  className="comp comp-bottom"
                  style={{ background: "rgba(0,0,0,0.05)", flexDirection: "column", padding: "8px", height: "auto" }}
                >
                  <span style={{ fontSize: "10px", opacity: 0.8, fontWeight: 800, color: "var(--ring-green)" }} className="amiri-text rtl-flip">{t('watch.next')}</span>
                  <span style={{ fontSize: "16px", fontWeight: 800, fontFamily: "monospace" }}>
                    -0{remainingHours}:{remainingMinutes < 10 ? `0${remainingMinutes}` : remainingMinutes}:{remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}
                  </span>
                </div>
              </div>

              <div className="view player-view" style={{ justifyContent: "center" }}>
                <div style={{ fontWeight: 800, fontSize: "18px", color: "var(--ring-green)", marginBottom: "10px" }} className="amiri-text">{t('watch.tasbih')}</div>
                <div className="cover" onClick={() => setTasbihCount(c => c + 1)} style={{ cursor: "pointer", background: "var(--ring-green)", color: "white", boxShadow: "0 10px 25px rgba(26, 77, 46, 0.4)", display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "48px", fontWeight: 800, fontFamily: "monospace" }}>{tasbihCount}</span>
                  <span style={{ fontSize: "10px", opacity: 0.8, marginTop: "-5px" }} className="amiri-text">{t('watch.tap')}</span>
                </div>
                <div style={{ fontSize: "12px", fontWeight: 600, opacity: 0.7 }} className="amiri-text">
                  {t('watch.subhanallah')}
                </div>
                <button
                  onClick={() => setTasbihCount(0)}
                  style={{ marginTop: "20px", padding: "8px 20px", borderRadius: "20px", background: "rgba(0,0,0,0.05)", fontSize: "10px", fontWeight: "bold" }}
                  className="amiri-text"
                >
                  {t('watch.reset')}
                </button>
              </div>
            </div>

            <div className="nav">
              <label htmlFor="f0" className="dot d0"></label>
              <label htmlFor="f1" className="dot d1"></label>
              <label htmlFor="f2" className="dot d2"></label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

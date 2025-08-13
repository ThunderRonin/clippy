import React, { useEffect, useState } from "react";

export default function ClippyCultLanding() {
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText("7eMJmn1bYWSQEwxAX7CyngBzGNGu1cT582asKxxRpump");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // noop
    }
  };

  return (
    <>
      <div className="desktop-icons">
        {[
          { src: "/video.png", label: "Video" },
          { src: "/chart.png", label: "Chart" },
          { src: "/pfp.png", label: "PFP Generator" },
          { src: "/pf.png", label: "Pump Fun" },
          { src: "/x.png", label: "X (Twitter)" },
          { src: "/Apple-Pay.png", label: "Apple Pay" },
        ].map(({ src, label }) => (
          <div key={label} className="desktop-icon" title={label}>
            <img src={src} alt={label} className="icon-image" />
            <span className="icon-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="contract-window">
        <div className="title-bar">
          <div className="title-bar-text">Contract Address</div>
        </div>
        <div className="window-body">
          <div className="contract-content">
            <div className="contract-address">7eMJmn1bYWSQEwxAX7CyngBzGNGu1cT582asKxxRpump</div>
            <button className={`copy-button${copied ? ' copied' : ''}`} onClick={copyAddress}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      <footer className="win98-taskbar">
        <div className="taskbar-content">
          <div className="start-button">
            <div className="start-icon">📎</div>
            <span className="start-text">Clippy</span>
          </div>
          <div className="taskbar-center">
            <div className="brand-info">
              <span className="brand-name">Clippy</span>
            </div>
          </div>
          <div className="taskbar-right">
            <div className="social-links">
              <a href="https://pump.fun/coin/7eMJmn1bYWSQEwxAX7CyngBzGNGu1cT582asKxxRpump" target="_blank" className="social-link">
                <div className="social-icon"><img src="/@public/pf.png" alt="Profile" width="14" height="14" /></div>
              </a>
              <a href="https://x.com/ClippyCult" target="_blank" className="social-link">
                <div className="social-icon"><img src="/@public/x.png" alt="X" width="14" height="14" /></div>
              </a>
              <a href="https://www.youtube.com/watch?v=2_Dtmpe9qaQ" target="_blank" className="social-link">
                <div className="social-icon youtube-icon"><i className="fab fa-youtube" /></div>
              </a>
            </div>
            <div className="system-tray">
              <div className="clock">{time}</div>
            </div>
          </div>
        </div>
      </footer>

      <div className="clippy-animation">
        <img src="/@public/clippy.gif" alt="Clippy" className="clippy-gif" />
      </div>
    </>
  );
}



import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./win98.css"; // new dark Win98 theme

export default function Home() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText("7eMJmn1bYWSQEwxAX7CyngBzGNGu1cT582asKxxRpump");
  };

  return (
    <>
      <style jsx global>{`
        :root{
          --w98-bg: #3c4143;                /* rgb(60,65,67) */
          --w98-chrome: #42474a;            /* rgb(66,71,74) */
          --w98-text-lite: #e8e6e3;         /* rgb(232,230,227) */
          --w98-title-start: #0000cc;       /* rgb(0,0,204) */
          --w98-title-end: #0d6aa6;         /* rgb(13,106,166) */
        }
        html, body, #__next { height: 100%; }
        body{
          cursor: auto;
          background-image: url('/bg.jpg');
          margin: 0;
          height: 100%;
          overflow: hidden;
          background-size: cover;
          background-repeat: no-repeat;
          background-position: 50% 50%;
          background-attachment: fixed;
          color: var(--w98-text-lite);
          font-family: Arial, Tahoma, Verdana, sans-serif;
          font-size: 12px;
        }
        /* Desktop icons: fixed vertical column */
        .desktop-icons{
          position: fixed; top: 20px; left: 20px; z-index: 50;
          display: flex; flex-direction: column; gap: 20px;
        }
        .desktop-icon{ display:flex; flex-direction:column; align-items:center; width:80px; padding:8px; cursor:pointer; border-radius:4px; transition: background-color .2s; }
        .icon-image{ width:32px; height:32px; margin-bottom:4px; object-fit:contain; }
        .icon-label{ color: var(--w98-text-lite); text-shadow: rgba(0,0,0,.8) 1px 1px 2px; font-size:11px; text-align:center; font-family:'MS Sans Serif', Tahoma, Verdana, sans-serif; line-height:13.2px; overflow-wrap:break-word; max-width:70px; }
        /* Contract window */
        .contract-window{ background: var(--w98-bg); border:2px outset var(--w98-chrome); position: fixed; top:20px; right:20px; z-index:50; width:300px; font-family:'MS Sans Serif', Tahoma, Verdana, sans-serif; }
        .title-bar{ background: linear-gradient(90deg, var(--w98-title-start) 0%, var(--w98-title-end) 100%); color: var(--w98-text-lite); padding:2px 4px; font-size:11px; font-weight:700; display:flex; align-items:center; height:18px; justify-content:space-between; -webkit-font-smoothing: none; }
        .title-bar-text{ margin-right:24px; }
        .window-body{ padding:8px; margin:8px; }
        .contract-content{ display:flex; flex-direction:column; gap:8px; }
        .contract-address{ background:#181a1b; border:1px inset var(--w98-chrome); padding:4px; font-size:10px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; word-break: break-all; line-height:12px; }
        .copy-button{ background: var(--w98-bg); border:2px outset var(--w98-chrome); padding:4px 8px; font-size:11px; font-family:'MS Sans Serif', Tahoma, Verdana, sans-serif; cursor:pointer; transition:.1s; box-shadow:#080808 -1px -1px 0 0 inset, #181a1b 1px 1px 0 0 inset, #60686c -2px -2px 0 0 inset, #2a2e2f 2px 2px 0 0 inset; }
        /* Taskbar */
        .win98-taskbar{ background: var(--w98-bg); border-top:2px outset var(--w98-chrome); position:fixed; bottom:0; left:0; right:0; height:40px; z-index:1000; font-family:'MS Sans Serif', Tahoma, Verdana, sans-serif; }
        .taskbar-content{ display:flex; align-items:center; height:40px; padding:0 4px; gap:8px; }
        .start-button{ background: var(--w98-bg); border:2px outset var(--w98-chrome); display:flex; align-items:center; gap:4px; padding:4px 8px; cursor:pointer; font-size:12px; font-weight:700; min-width:80px; }
        .start-icon{ font-size:16px; }
        .start-text{ font-size:11px; }
        .taskbar-center{ flex:1 1 0%; display:flex; justify-content:center; align-items:center; }
        .brand-name{ color: var(--w98-text-lite); font-size:11px; font-weight:700; line-height:11px; }
        .taskbar-right{ display:flex; align-items:center; gap:8px; }
        .social-links{ display:flex; align-items:center; gap:2px; }
        .social-link{ display:flex; align-items:center; justify-content:center; padding:2px; width:28px; height:28px; background: var(--w98-bg); color:#337dff; text-decoration:none; }
        .social-icon{ width:20px; height:20px; display:flex; align-items:center; justify-content:center; }
        .social-icon img{ width:14px; height:14px; object-fit:contain; }
        .system-tray{ display:flex; align-items:center; padding:2px 6px; border:1px inset var(--w98-chrome); min-width:50px; background: var(--w98-bg); }
        .clock{ color: var(--w98-text-lite); font-size:11px; width:100%; text-align:center; }
        /* Clippy gif */
        .clippy-animation{ position: fixed; bottom:60px; right:75px; z-index:100; pointer-events:none; }
        .clippy-gif{ width:150px; height:auto; display:block; }
      `}</style>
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
            <Image src={src} alt={label} width={32} height={32} className="icon-image" />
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
            <button className="copy-button" onClick={copyAddress}>Copy</button>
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
                <div className="social-icon"><Image src="/pf.png" alt="Profile" width={14} height={14} /></div>
              </a>
              <a href="https://x.com/ClippyCult" target="_blank" className="social-link">
                <div className="social-icon"><Image src="/x.png" alt="X" width={14} height={14} /></div>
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
        <Image src="/clippy.gif" alt="Clippy" width={150} height={150} className="clippy-gif" />
      </div>
    </>
  );
}

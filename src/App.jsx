    import React from "react";
    import "./App.css";
    import { X } from 'lucide-react';
    import { SquaresExclude } from 'lucide-react';
    import { Minus} from 'lucide-react';
    import {Grip} from 'lucide-react';
    import { CircleUserRound } from 'lucide-react';
    import { RotateCw } from 'lucide-react';
    import { ArrowRight } from 'lucide-react';
    import { ArrowLeft } from 'lucide-react';
    import { Star } from 'lucide-react';
    import { Pencil } from 'lucide-react';

    const shortcuts = [
      {
        name: "Web Store",
        icon: "/svgs/chrome.svg",
      },
      {
        name: "Add shortcut",
        icon: "/svgs/add.svg",
      },
    ];

    function App() {
      return (
        <div className="main-wrapper">
          <header className="browser-bar">
            <div className="tabs">
              <div className="tab active">New Tab</div>
              <div className="plus">+</div>
            </div>
            <div className="toolbar">
              <span><Minus height={18} width={18} color="#334155"/></span>
              <span><SquaresExclude height={18} width={18} color="#334155"/></span>
              <span><X height={18} width={18} color="#334155"/></span>
            </div>
          </header>
          <div className="address-bar">
      <div className="nav-buttons">
        <span className="nav-icon">    <ArrowLeft height={18} width={18} />
        </span>
        <span className="nav-icon">    <ArrowRight height={18} width={18} />        </span>
        <span className="nav-icon">    <RotateCw  height={18} width={18} />        </span>
      </div>

      <div className="url-bar">
        <img src="/svgs/search_cr23.svg" alt="Search" className="icon" />
        <input type="text" placeholder="https://example.com" />
        <span className="icon right-icon">    <Star height={14} width={14} />
        </span>
      </div>

      <div className="profile-icons">
      <CircleUserRound />
        <span className="more-icon">⋮</span>
      </div>
    </div>    
          <main className="homepage">
            <div className="top-right-links">
              <p href="#">Gmail</p>
              <p href="#">Images</p>
              <div className="apps-icon"><Grip /></div>
            </div>

            <div className="center-content">
              <img src="/svgs/google_logo.svg" alt="Google Logo" className="logo" />

              <form
                className="search-bar"
                action="https://www.google.com/search"
                method="GET"
                target="_blank"
              >
                <img className="icon" src="/svgs/search_cr23.svg" alt="Search" />
                <input
                  type="text"
                  name="q"
                  placeholder="https://example.com"
                />
                <img className="icon" src="/svgs/mic.svg" alt="Mic" />
                <img className="icon" src="/svgs/camera.svg" alt="Camera" />
              </form>

              <div className="shortcuts">
                {shortcuts.map((item, i) => (
                  <div className="shortcut" key={i}>
                    <img src={item.icon} alt={item.name} />
                    <div className="shortcut-label">{item.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="customize-btn"><span>    <Pencil height={14} width={14} />
            </span> Customize Chrome</button>
          </main>
        </div>
      );
    }

    export default App;

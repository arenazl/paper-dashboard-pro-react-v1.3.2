import React, { useState } from "react";
import "./ColorPalette.css";

const ColorPalette = ({ onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("default");

  const themes = [
    {
      id: "default",
      name: "Classic Blue",
      primary: "#51CBCE",
      secondary: "#6BD098",
      sidebar: "#FFFFFF",
      background: "#F4F3EF",
      accent: "#51BCDA"
    },
    {
      id: "dark",
      name: "Dark Mode",
      primary: "#1a1a2e",
      secondary: "#16213e",
      sidebar: "#0f3460",
      background: "#1a1a2e",
      accent: "#e94560"
    },
    {
      id: "ocean",
      name: "Ocean Breeze",
      primary: "#006BA6",
      secondary: "#0496FF",
      sidebar: "#FFFFFF",
      background: "#E8F4FD",
      accent: "#3A86FF"
    },
    {
      id: "sunset",
      name: "Sunset Warm",
      primary: "#FF6B6B",
      secondary: "#FFE66D",
      sidebar: "#FFFFFF",
      background: "#FFF5F5",
      accent: "#FF8E53"
    },
    {
      id: "forest",
      name: "Forest Green",
      primary: "#2D6A4F",
      secondary: "#52B788",
      sidebar: "#FFFFFF",
      background: "#F0F7F4",
      accent: "#74C69D"
    },
    {
      id: "purple",
      name: "Royal Purple",
      primary: "#7209B7",
      secondary: "#B5179E",
      sidebar: "#FFFFFF",
      background: "#FAF5FF",
      accent: "#F72585"
    }
  ];

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme.id);

    // Direct style application for immediate feedback
    document.body.style.backgroundColor = theme.background;
    document.body.style.transition = 'background-color 0.3s ease';

    // Apply to wrapper
    const wrapper = document.querySelector('.wrapper');
    if (wrapper) {
      wrapper.style.backgroundColor = theme.background;
      wrapper.style.transition = 'background-color 0.3s ease';
    }

    // Apply to main panel
    const mainPanel = document.querySelector('.main-panel');
    if (mainPanel) {
      mainPanel.style.backgroundColor = theme.background;
      mainPanel.style.transition = 'background-color 0.3s ease';
    }

    // Apply to sidebar
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.style.backgroundColor = theme.sidebar;
      sidebar.style.transition = 'background-color 0.3s ease';
    }

    // Apply to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      card.style.backgroundColor = theme.id === 'dark' ? theme.secondary : '#ffffff';
      card.style.color = theme.id === 'dark' ? '#ffffff' : '#333333';
      card.style.transition = 'all 0.3s ease';
    });

    // Apply to navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.style.backgroundColor = theme.id === 'dark' ? theme.secondary : '#ffffff';
      navbar.style.transition = 'background-color 0.3s ease';
    }

    console.log('Theme applied:', theme.name, theme.background);

    // Call parent callback if provided
    if (onThemeChange) {
      onThemeChange(theme);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div
        className={`color-palette-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="color-palette-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.21-.64-1.67-.08-.09-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Palette Panel */}
      <div className={`color-palette-panel ${isOpen ? 'open' : ''}`}>
        <div className="color-palette-header">
          <h3>Choose Theme</h3>
          <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
        </div>
        <div className="color-palette-options">
          {themes.map((theme) => (
            <div
              key={theme.id}
              className={`theme-option ${selectedTheme === theme.id ? 'selected' : ''}`}
              onClick={() => handleThemeSelect(theme)}
            >
              <div className="theme-preview">

                <div
                  className="color-dot"
                  style={{ backgroundColor: theme.primary }}
                />

                <div
                  className="color-dot"
                  style={{ backgroundColor: theme.primary }}
                />
                <div
                  className="color-dot"
                  style={{ backgroundColor: theme.secondary }}
                />
                <div
                  className="color-dot"
                  style={{ backgroundColor: theme.accent }}
                />
              </div>
              <span className="theme-name">{theme.name}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ColorPalette;
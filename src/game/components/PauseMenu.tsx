import React, { useEffect, useState } from "react";

interface PauseMenuProps {
  onResume: () => void;
  onExitToMainMenu: () => void;
}

const PauseMenu: React.FC<PauseMenuProps> = ({
  onResume,
  onExitToMainMenu,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const menuItems = ["继续游戏", "回到主菜单"];

  // 键盘控制
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        setSelectedIndex(
          (prev) => (prev - 1 + menuItems.length) % menuItems.length,
        );
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        setSelectedIndex((prev) => (prev + 1) % menuItems.length);
        e.preventDefault();
      } else if (e.key === "Enter") {
        if (selectedIndex === 0) {
          onResume();
        } else if (selectedIndex === 1) {
          onExitToMainMenu();
        }
        e.preventDefault();
      } else if (e.key === "Escape") {
        onResume();
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, onResume, onExitToMainMenu]);

  const handleMouseEnter = (idx: number) => {
    setSelectedIndex(idx);
  };

  const handleClick = (idx: number) => {
    if (idx === 0) {
      onResume();
    } else {
      onExitToMainMenu();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.85)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 200,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          backgroundColor: "#1a1a2e",
          border: "2px solid #e8c86a",
          borderRadius: "16px",
          padding: "40px",
          minWidth: "280px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#e8c86a",
            fontSize: "28px",
            marginBottom: "32px",
            letterSpacing: "4px",
          }}
        >
          暂停
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleClick(idx)}
              onMouseEnter={() => handleMouseEnter(idx)}
              style={{
                fontSize: "20px",
                color: selectedIndex === idx ? "#e8c86a" : "#aaaacc",
                cursor: "pointer",
                padding: "8px 24px",
                backgroundColor:
                  selectedIndex === idx
                    ? "rgba(232, 200, 106, 0.15)"
                    : "transparent",
                borderRadius: "8px",
                transition: "all 0.2s",
                borderLeft:
                  selectedIndex === idx
                    ? "3px solid #e8c86a"
                    : "3px solid transparent",
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "32px",
            fontSize: "12px",
            color: "#666",
          }}
        >
          ↑ ↓ 选择 | Enter 确认 | Esc 返回 | 鼠标点击
        </div>
      </div>
    </div>
  );
};

export default PauseMenu;

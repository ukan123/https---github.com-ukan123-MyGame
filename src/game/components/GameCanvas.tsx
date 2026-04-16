import React, { useRef, useEffect } from "react";
import type { GameScene } from "../types/gameTypes";

interface GameCanvasProps {
  scene: GameScene;
  onItemClick: (itemId: string) => void;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ scene, onItemClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    console.log("绘制场景:", scene.name);

    // 绘制背景（深色渐变）
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#1a1a2e");
    gradient.addColorStop(1, "#16213e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制物品区域和名称
    scene.items.forEach((item) => {
      // 绘制半透明区域（调试用）
      ctx.fillStyle = "rgba(100, 150, 255, 0.3)";
      ctx.fillRect(item.x, item.y, item.width, item.height);

      // 绘制边框
      ctx.strokeStyle = "#ffffff";
      ctx.strokeRect(item.x, item.y, item.width, item.height);

      // 绘制物品名称
      ctx.fillStyle = "#ffffff";
      ctx.font = '16px "Noto Sans CJK SC", sans-serif';
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 4;
      ctx.fillText(item.name, item.x + 5, item.y - 5);
      ctx.shadowColor = "transparent";
    });
  }, [scene]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    const clickedItem = scene.items.find(
      (item) =>
        clickX >= item.x &&
        clickX <= item.x + item.width &&
        clickY >= item.y &&
        clickY <= item.y + item.height,
    );

    if (clickedItem) {
      console.log("点击了物品:", clickedItem.name);
      onItemClick(clickedItem.id);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={450}
      onClick={handleCanvasClick}
      style={{
        border: "2px solid #2a2a4a",
        borderRadius: "8px",
        cursor: "pointer",
        backgroundColor: "#0a0a2a",
        display: "block",
      }}
    />
  );
};

export default GameCanvas;

import React, { useState, useEffect } from "react";

interface DialogueBoxProps {
  text: string;
  onComplete: () => void;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ text, onComplete }) => {
  const [displayText, setDisplayText] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!text) return;
    const cleanText = text.replace(/undefined/g, '').trim();
    if (!cleanText) return;
    setDisplayText("");
    setIsCompleted(false);
    let i = 0;
    const timer = setInterval(() => {
      if (i < cleanText.length) {
        setDisplayText(prev => prev + cleanText[i]);
        i++;
      } else {
        clearInterval(timer);
        setIsCompleted(true);
      }
    }, 35);
    return () => clearInterval(timer);
  }, [text]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && isCompleted) {
        onComplete();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCompleted, onComplete]);

  const handleClick = () => {
    if (isCompleted) onComplete();
  };

  const cleanDisplayText = displayText.replace(/undefined/g, '');

  return (
    <div 
  onClick={handleClick} 
  style={{
    // 👇 关键：强制最小宽度 + 阻止 flex 压缩
    minWidth: "300px",          // 至少 300px（适合中文两行）
    maxWidth: "80vw",           // 不超过屏幕 80%
    width: "fit-content",
    margin: "0 auto",

    // 原有样式
    backgroundColor: "rgba(10,10,42,0.95)",
    border: "2px solid #6a6aaa",
    borderRadius: "16px",
    padding: "20px 24px",
    minHeight: "140px",
    color: "#e8e8f0",
    fontFamily: '"Noto Sans CJK SC", "Microsoft YaHei", monospace',
    fontSize: "15px",
    lineHeight: "1.7",
    cursor: "pointer",
    backdropFilter: "blur(8px)",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",

    // 👇 关键修复：防止被 flex 压缩
    flexShrink: 0,
    // 如果父级是 flex，加这句可避免收缩
    // （即使父级没设 flex，加了也没副作用）

    // 重申换行规则
    wordBreak: "break-word",
    whiteSpace: "normal",        // ⚠️ 改为 normal！pre-wrap 有时在 flex 中失效
    overflowWrap: "break-word",  // 更现代的写法，兼容性更好
  }}
>
      {cleanDisplayText.split('\n').map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      {isCompleted && (
        <div style={{ marginTop: "12px", fontSize: "12px", color: "#e8c86a", textAlign: "right" }}>
          ▼ 点击继续 或 Enter
        </div>
      )}
      {!isCompleted && (
        <span style={{
          display: "inline-block",
          width: "2px",
          height: "18px",
          backgroundColor: "#e8c86a",
          marginLeft: "4px",
          animation: "blink 0.8s step-end infinite"
        }} />
      )}
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  );
};

export default DialogueBox;
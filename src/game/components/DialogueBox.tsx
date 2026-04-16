import React from "react";

interface DialogueBoxProps {
  text: string;
  onComplete: () => void;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ text, onComplete }) => {
  return (
    <div
      onClick={onComplete}
      style={{
        backgroundColor: "rgba(10, 10, 42, 0.95)",
        border: "2px solid #6a6aaa",
        borderRadius: "16px",
        padding: "20px",
        color: "#e8e8f0",
        cursor: "pointer",
      }}
    >
      {text}
    </div>
  );
};

export default DialogueBox;

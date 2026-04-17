import React, { useState, useEffect } from "react";
import GameCanvas from "./components/GameCanvas";
import Inventory from "./components/Inventory";
import PauseMenu from "./components/PauseMenu";
import { getCurrentScene, interactWithItem } from "./logic/gameEngine";
import { gameState, updateGameState, updatePlayerX } from "./logic/gameState";

interface GameAppProps {
  loadMode: "new" | "load";
  startChapter?: number;
  onExitToMainMenu?: () => void;
}

// 章节对应的起始场景
const getChapterStartScene = (chapter: number): string => {
  const sceneMap: Record<number, string> = {
    1: "school_gate",
    2: "corridor",
    3: "old_building",
    4: "rooftop",
    5: "classroom_evening",
  };
  return sceneMap[chapter] || "school_gate";
};

const GameApp: React.FC<GameAppProps> = ({
  loadMode,
  startChapter = 1,
  onExitToMainMenu,
}) => {
  const [currentScene, setCurrentScene] = useState(getCurrentScene());
  const [dialogueQueue, setDialogueQueue] = useState<string[]>([]);
  const [currentDialogue, setCurrentDialogue] = useState("");
  const [showDialogue, setShowDialogue] = useState(false);
  const [inventory, setInventory] = useState([...gameState.inventory]);
  const [pendingSceneSwitch, setPendingSceneSwitch] = useState<string | null>(
    null,
  );
  const [pendingAutoTrigger, setPendingAutoTrigger] = useState<string | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [playerX, setPlayerX] = useState(gameState.playerX || 50);
  const [isPaused, setIsPaused] = useState(false);

  const saveGame = () => {
    const saveData = {
      currentSceneId: gameState.currentSceneId,
      inventory: gameState.inventory,
      flags: gameState.flags,
      playerX: gameState.playerX,
      unlockedChapters: Math.max(startChapter, 1),
      timestamp: Date.now(),
    };
    localStorage.setItem("game_save", JSON.stringify(saveData));
  };

  // 加载存档或章节
  useEffect(() => {
    if (loadMode === "load") {
      const saveData = localStorage.getItem("game_save");
      if (saveData && startChapter === 1) {
        const data = JSON.parse(saveData);
        updateGameState({
          currentSceneId: data.currentSceneId,
          inventory: data.inventory,
          flags: data.flags,
          playerX: data.playerX,
        });
        setPlayerX(data.playerX);
      } else if (startChapter > 1) {
        const chapterScene = getChapterStartScene(startChapter);
        updateGameState({
          currentSceneId: chapterScene,
          inventory: [],
          flags: {},
          playerX: 50,
        });
        setPlayerX(50);
      }
    }
  }, [loadMode, startChapter]);

  useEffect(() => {
    const scene = getCurrentScene();
    setCurrentScene(scene);
    setInventory([...gameState.inventory]);
    setDialogueQueue([]);
    setShowDialogue(false);
    setIsProcessing(false);
    setPendingSceneSwitch(null);
    setPlayerX(gameState.playerX);

    const pendingTrigger = sessionStorage.getItem("pending_auto_trigger");
    if (pendingTrigger) {
      sessionStorage.removeItem("pending_auto_trigger");
      setPendingAutoTrigger(pendingTrigger);
    }
  }, [gameState.currentSceneId]);

  // ESC 键暂停
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !showDialogue && !isPaused) {
        setIsPaused(true);
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showDialogue, isPaused]);

  const handlePlayerMove = (x: number) => {
    setPlayerX(x);
    updatePlayerX(x);
  };

  useEffect(() => {
    if (
      dialogueQueue.length > 0 &&
      !showDialogue &&
      !isProcessing &&
      !isPaused
    ) {
      setIsProcessing(true);
      const next = dialogueQueue[0];
      setCurrentDialogue(next);
      setShowDialogue(true);
      setDialogueQueue((prev) => prev.slice(1));
      setIsProcessing(false);
    }
  }, [dialogueQueue, showDialogue, isProcessing, isPaused]);

  const addToDialogueQueue = (text: string) => {
    setDialogueQueue((prev) => [...prev, text]);
  };

  const handleItemClick = (itemId: string) => {
    if (showDialogue || isPaused) return;

    const item = currentScene.items.find((i) => i.id === itemId);
    if (!item) return;

    const result = interactWithItem(item);

    if (result.dialogue) {
      addToDialogueQueue(result.dialogue);
    }

    if (result.followUpDialogues && result.followUpDialogues.length > 0) {
      result.followUpDialogues.forEach((d) => addToDialogueQueue(d));
    }

    if (result.newSceneId) {
      if (result.autoTriggerItem) {
        sessionStorage.setItem("pending_auto_trigger", result.autoTriggerItem);
      }
      setPendingSceneSwitch(result.newSceneId);
    } else if (result.autoTriggerItem) {
      setPendingAutoTrigger(result.autoTriggerItem);
    }
  };

  useEffect(() => {
    if (
      !showDialogue &&
      pendingAutoTrigger &&
      dialogueQueue.length === 0 &&
      !isPaused
    ) {
      const autoItem = { id: pendingAutoTrigger, description: "" } as any;
      const result = interactWithItem(autoItem);

      if (result.followUpDialogues) {
        result.followUpDialogues.forEach((d) => addToDialogueQueue(d));
      }
      setPendingAutoTrigger(null);
    }
  }, [showDialogue, pendingAutoTrigger, dialogueQueue.length, isPaused]);

  const handleExitTrigger = (targetScene: string) => {
    if (showDialogue || isPaused) return;
    saveGame();
    updatePlayerX(50);
    setPlayerX(50);
    updateGameState({ currentSceneId: targetScene });
  };

  const handleDialogueComplete = () => {
    setShowDialogue(false);
    setCurrentDialogue(""); // 清空当前对话
    if (dialogueQueue.length === 0 && pendingSceneSwitch && !isPaused) {
      saveGame();
      updateGameState({ currentSceneId: pendingSceneSwitch });
      setPendingSceneSwitch(null);
    }
  };

  const handleWalkNear = (itemId: string | null) => {};

  const handleExitToMainMenu = () => {
    setIsPaused(false);
    if (onExitToMainMenu) {
      onExitToMainMenu();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100vw",
        height: "100vh",
        backgroundColor: "#0a0a0a",
        padding: "10px",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "calc(100% - 120px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <GameCanvas
          scene={currentScene}
          onItemClick={handleItemClick}
          onWalkNear={handleWalkNear}
          onExitTrigger={handleExitTrigger}
          playerX={playerX}
          onPlayerMove={handlePlayerMove}
          interactive={!showDialogue && !isPaused}
          // 新增：传递对话框数据给 Canvas
          dialogueText={showDialogue ? currentDialogue : undefined}
          onDialogueComplete={handleDialogueComplete}
        />
        <Inventory items={inventory} />
        {isPaused && (
          <PauseMenu
            onResume={() => setIsPaused(false)}
            onExitToMainMenu={handleExitToMainMenu}
          />
        )}
      </div>

      <div
        style={{
          marginTop: "8px",
          fontSize: "12px",
          color: "#666",
          textAlign: "center",
        }}
      >
        A/D 或 ←→ 移动 | 点击物品触发对话 | 走到右边出口切换场景 | ESC 暂停
      </div>
    </div>
  );
};

export default GameApp;

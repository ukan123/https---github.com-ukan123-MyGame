import React, { useState, useEffect } from "react";
import MainMenu from "./MainMenu";
import GameApp from "./game/GameApp";
import "./index.css";

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [hasSaveData, setHasSaveData] = useState(false);
  const [unlockedChapters, setUnlockedChapters] = useState(1);
  const [startChapter, setStartChapter] = useState(1);

  const refreshSaveStatus = () => {
    const saveData = localStorage.getItem("game_save");
    setHasSaveData(!!saveData);
    if (saveData) {
      const data = JSON.parse(saveData);
      setUnlockedChapters(data.unlockedChapters || 1);
    }
  };

  useEffect(() => {
    refreshSaveStatus();
  }, []);

  const handleNewGame = () => {
    localStorage.removeItem("game_save");
    refreshSaveStatus();
    setStartChapter(1);
    setGameStarted(true);
  };

  const handleSelectChapter = (chapter: number) => {
    setStartChapter(chapter);
    setGameStarted(true);
  };

  const handleExitToMainMenu = () => {
    setGameStarted(false);
    refreshSaveStatus();
  };

  if (!gameStarted) {
    return (
      <MainMenu
        onNewGame={handleNewGame}
        onContinueGame={() => {}}
        hasSaveData={hasSaveData}
        unlockedChapters={unlockedChapters}
        onSelectChapter={handleSelectChapter}
      />
    );
  }

  return (
    <GameApp
      loadMode="load"
      startChapter={startChapter}
      onExitToMainMenu={handleExitToMainMenu}
    />
  );
}

export default App;

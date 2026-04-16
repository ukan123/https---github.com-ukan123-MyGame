import { scenes } from "../data/gameData";
import {
  gameState,
  addToInventory,
  updateGameState,
  hasItem,
} from "./gameState";
import type { GameItem } from "../types/gameTypes";

export interface InteractionResult {
  dialogue: string;
  newSceneId?: string;
  updated: boolean;
}

export function interactWithItem(item: GameItem): InteractionResult {
  // 检查是否需要特定道具
  if (item.requiredItem && !hasItem(item.requiredItem)) {
    return {
      dialogue: `需要【${item.requiredItem}】才能使用。`,
      updated: false,
    };
  }

  let dialogue = item.description || "";

  // 获得道具
  if (item.givesItem) {
    addToInventory(item.givesItem);
    dialogue += ` 你获得了【${item.givesItem}】。`;
  } else {
    // 如果没有 givesItem，不加任何东西
    dialogue = dialogue;
  }

  // 切换场景
  let newSceneId = undefined;
  if (item.nextScene) {
    newSceneId = item.nextScene;
    updateGameState({ currentSceneId: newSceneId });
  }

  return {
    dialogue: dialogue || "...",
    newSceneId,
    updated: true,
  };
}

export function getCurrentScene() {
  const scene = scenes[gameState.currentSceneId];
  if (!scene) {
    console.error("场景不存在:", gameState.currentSceneId);
    // 返回一个默认场景，防止崩溃
    return {
      id: "error",
      name: "错误场景",
      backgroundImage: "",
      items: [],
      initialDialogue: `场景 "${gameState.currentSceneId}" 不存在，请检查 gameData.ts`,
    };
  }
  return scene;
}

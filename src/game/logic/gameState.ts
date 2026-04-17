import type { GameState } from "../types/gameTypes";

export let gameState: GameState = {
  currentSceneId: "school_gate",
  inventory: [],
  flags: {},
  playerX: 50,
  playerY: 350,
};

export function updateGameState(newState: Partial<GameState>) {
  Object.assign(gameState, newState);
}

export function updatePlayerX(x: number) {
  gameState.playerX = Math.max(30, Math.min(770, x));
}

export function addToInventory(item: string) {
  if (!gameState.inventory.includes(item)) {
    gameState.inventory.push(item);
  }
}

export function hasItem(item: string): boolean {
  return gameState.inventory.includes(item);
}

export function setFlag(flag: string, value: boolean) {
  gameState.flags[flag] = value;
}

export function getFlag(flag: string): boolean {
  return gameState.flags[flag] || false;
}

export function isStoryTriggered(storyId: string): boolean {
  return getFlag(`story_${storyId}`);
}

export function markStoryTriggered(storyId: string) {
  setFlag(`story_${storyId}`, true);
}
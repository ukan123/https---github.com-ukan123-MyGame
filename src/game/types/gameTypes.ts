// 可交互物品
export interface GameItem {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  description: string;
  image?: string;
  givesItem?: string;
  requiredItem?: string;
  nextScene?: string;
  triggerType?: "walk" | "click";
  triggerDistance?: number;
}

// 游戏场景
export interface GameScene {
  id: string;
  name: string;
  backgroundImage: string;
  items: GameItem[];
  initialDialogue: string;
  walkableArea?: { x: number; y: number; width: number; height: number };
  exitX?: number;        // 出口X坐标
  exitTarget?: string;   // 出口目标场景
}

// 游戏状态
export interface GameState {
  currentSceneId: string;
  inventory: string[];
  flags: Record<string, boolean>;
  playerX: number;
  playerY: number;
}
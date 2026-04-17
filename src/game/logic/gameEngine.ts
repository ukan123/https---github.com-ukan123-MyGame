import { scenes } from '../data/scenes';
import { gameState, addToInventory, updateGameState, hasItem, isStoryTriggered, markStoryTriggered } from './gameState';
import type { GameItem } from '../types/gameTypes';

export interface InteractionResult {
    dialogue: string;
    followUpDialogues?: string[];
    newSceneId?: string;
    updated: boolean;
    autoTriggerItem?: string;
}

export function interactWithItem(item: GameItem): InteractionResult {
    if (item.requiredItem && !hasItem(item.requiredItem)) {
        return {
            dialogue: `需要【${item.requiredItem}】才能使用。`,
            updated: false
        };
    }

    let dialogue = item.description || "";
    let followUpDialogues: string[] = [];
    let newSceneId = undefined;
    let autoTriggerItem = undefined;

    // 获得道具
    if (item.givesItem) {
        addToInventory(item.givesItem);
        if (dialogue) {
            dialogue += ` 你获得了【${item.givesItem}】。`;
        } else {
            dialogue = `你获得了【${item.givesItem}】。`;
        }
    }

    // 确保 dialogue 不为空
    if (!dialogue && followUpDialogues.length === 0 && !item.givesItem) {
        dialogue = "...";
    }

    // ========== 公告栏剧情 ==========
    if (item.id === "bulletin_board" && !isStoryTriggered("bulletin")) {
        markStoryTriggered("bulletin");
        followUpDialogues = [
            "陈默：（站在公告栏前，发呆）",
            "陈默：一切都很正常。和我不在的时候一样。"
        ];
        autoTriggerItem = "wang_hao_auto";
        newSceneId = "school_gate_wang_hao";
    }
    
    // ========== 王浩自动触发 ==========
    if (item.id === "wang_hao_auto" && !isStoryTriggered("wanghao")) {
        markStoryTriggered("wanghao");
        followUpDialogues = [
            "王浩：陈默！你可算回来了！",
            "陈默：...王浩。你还是这么大嗓门。",
            "王浩：那可不！走走走，先进教室！大家都等着你呢！",
            "陈默：（笑了笑）嗯。"
        ];
    }

    // 切换场景
    if (item.nextScene && !newSceneId) {
        newSceneId = item.nextScene;
    }

    return {
        dialogue: dialogue || "...",
        followUpDialogues,
        newSceneId,
        updated: true,
        autoTriggerItem
    };
}

export function getCurrentScene() {
    const scene = scenes[gameState.currentSceneId];
    if (!scene) {
        return {
            id: "error",
            name: "错误场景",
            backgroundImage: "",
            items: [],
            initialDialogue: ""
        };
    }
    return scene;
}
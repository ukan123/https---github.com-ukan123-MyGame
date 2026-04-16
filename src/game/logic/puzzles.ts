import { gameState,  setFlag, getFlag } from './gameState';

// 谜题1：遗书矛盾
export function checkNoteContradiction(): boolean {
  const hasNote = gameState.inventory.includes('clue_note');
  const hasHomework = gameState.inventory.includes('clue_homework');
  const hasGossip = gameState.inventory.includes('clue_gossip');

  if (hasNote && hasHomework && hasGossip) {
    setFlag('contradiction_proven', true);
    return true;
  }
  return false;
}

// 谜题2：时间线冲突
export function checkTimelineConflict(): boolean {
  const hasNotice = gameState.inventory.includes('clue_notice');
  const hasMissingFootage = gameState.inventory.includes('clue_missing_footage');

  if (hasNotice && hasMissingFootage) {
    setFlag('timeline_conflict', true);
    return true;
  }
  return false;
}

// 谜题3：完整证据链（真相结局）
export function checkCompleteEvidence(): boolean {
  const evidenceList = [
    'clue_matching_record',
    'clue_recipient',
    'clue_suspicious_car',
    'clue_deleted_log'
  ];

  const hasAll = evidenceList.every(item => gameState.inventory.includes(item));

  if (hasAll) {
    setFlag('full_evidence', true);
  }
  return hasAll;
}

// 解锁残影回溯能力
export function unlockFlashback(): boolean {
  const solvedPuzzles = getFlag('contradiction_proven') && getFlag('timeline_conflict');
  if (solvedPuzzles && !getFlag('flashback_unlocked')) {
    setFlag('flashback_unlocked', true);
    return true;
  }
  return false;
}
import { getFlag } from './gameState';

export type Ending = 'silence' | 'truth' | 'forgive';

export function determineEnding(): Ending {
  const hasFullEvidence = getFlag('full_evidence');
  const hasForgiven = getFlag('chose_forgive');

  if (hasFullEvidence && !hasForgiven) {
    return 'truth';
  } else if (hasForgiven) {
    return 'forgive';
  } else {
    return 'silence';
  }
}

export const endingContent = {
  silence: {
    title: '沉默',
    description: '「他们说，是我自己结束的。」\n「那就当是吧。」\n\n主角消失了。\n受体活着，一生不安。',
    color: '#6a6a8a'
  },
  truth: {
    title: '真相',
    description: '真相曝光，家庭崩塌。\n主角依旧消失。\n受体精神崩溃。',
    color: '#8a3a3a'
  },
  forgive: {
    title: '原谅',
    description: '「不是你的错。」\n受体痛哭。\n\n最温和，也最复杂。',
    color: '#3a6a3a'
  }
};
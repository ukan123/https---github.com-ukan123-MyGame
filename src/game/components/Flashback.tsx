import React, { useState, useEffect } from 'react';
import { getFlag } from '../logic/gameState';

interface FlashbackProps {
  sceneId: string;
  onComplete: () => void;
}

const Flashback: React.FC<FlashbackProps> = ({ sceneId, onComplete }) => {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState('');
  const flashbackUnlocked = getFlag('flashback_unlocked');

  const flashbackContent: Record<string, string> = {
    flashback_tracked: '我看到那辆车...跟了我好几天。原来早就被盯上了。',
    flashback_hospital: '体检报告...我的数据被调取了。他们早就选好了我。',
    dream_sequence: '他在做梦。梦见我的记忆。心跳在共振。'
  };

  useEffect(() => {
    if (flashbackUnlocked && flashbackContent[sceneId]) {
      setVisible(true);
      setText(flashbackContent[sceneId]);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [sceneId, flashbackUnlocked]);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: '#0a0a2a',
        border: '2px solid #6a6aaa',
        borderRadius: '12px',
        padding: '30px',
        maxWidth: '500px',
        textAlign: 'center',
        color: '#aaaaff',
        fontFamily: 'monospace',
        fontSize: '18px'
      }}>
        🌙 残影回溯 🌙
        <div style={{ marginTop: '20px', color: '#e0e0e0' }}>{text}</div>
      </div>
    </div>
  );
};

export default Flashback;
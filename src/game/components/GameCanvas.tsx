import React, { useRef, useEffect, useState } from 'react';
import type { GameScene } from '../types/gameTypes';

interface GameCanvasProps {
  scene: GameScene;
  onItemClick: (itemId: string) => void;
  onWalkNear: (itemId: string | null) => void;
  onExitTrigger: (targetScene: string) => void;
  playerX: number;
  onPlayerMove: (x: number) => void;
  interactive?: boolean;
  dialogueText?: string; // 新增：对话框文本
  onDialogueComplete?: () => void; // 新增：对话完成回调
}

const GameCanvas: React.FC<GameCanvasProps> = ({ 
    scene, 
    onItemClick, 
    onWalkNear,
    onExitTrigger,
    playerX,
    onPlayerMove,
    interactive = true,
    dialogueText, // 接收对话框文本
    onDialogueComplete // 接收完成回调
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [leftPressed, setLeftPressed] = useState(false);
    const [rightPressed, setRightPressed] = useState(false);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    
    // 新增：对话框状态
    const [currentDialogue, setCurrentDialogue] = useState('');
    const [displayText, setDisplayText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [typingIndex, setTypingIndex] = useState(0);
    const typingTimer = useRef<number | null>(null);

    const MOVE_SPEED = 0.2;
    const CHARACTER_WIDTH = 24;
    const CHARACTER_HEIGHT = 32;
    const GROUND_Y = 350;
    const MIN_X = 30;
    const MAX_X = 770 - CHARACTER_WIDTH;

    // 新增：处理对话框文本变化
    useEffect(() => {
        if (dialogueText) {
            setCurrentDialogue(dialogueText);
            setDisplayText('');
            setIsTyping(true);
            setTypingIndex(0);
        } else {
            setDisplayText('');
            setIsTyping(false);
            setTypingIndex(0);
        }
    }, [dialogueText]);

    // 新增：打字机效果
    useEffect(() => {
        if (isTyping && currentDialogue && typingIndex < currentDialogue.length) {
            typingTimer.current = setTimeout(() => {
                setDisplayText(prev => prev + currentDialogue[typingIndex]);
                setTypingIndex(prev => prev + 1);
            }, 35); // 打字速度
        } else if (isTyping && typingIndex >= currentDialogue.length) {
            setIsTyping(false);
        }

        return () => {
            if (typingTimer.current) {
                clearTimeout(typingTimer.current);
            }
        };
    }, [isTyping, currentDialogue, typingIndex]);

    // 新增：处理点击完成对话
    const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (dialogueText) {
            if (isTyping) {
                // 如果还在打字，直接显示全部内容
                setDisplayText(currentDialogue);
                setTypingIndex(currentDialogue.length);
                setIsTyping(false);
            } else {
                // 如果已完成，触发完成回调
                onDialogueComplete?.();
            }
        } else {
            // 原有的点击逻辑
            const canvas = canvasRef.current;
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const clickX = (e.clientX - rect.left) * scaleX;
            const clickY = (e.clientY - rect.top) * scaleY;
            const clickedItem = scene.items.find(item =>
                clickX >= item.x && clickX <= item.x + item.width &&
                clickY >= item.y && clickY <= item.y + item.height
            );
            if (clickedItem) {
                const centerX = playerX + CHARACTER_WIDTH / 2;
                const itemCenterX = clickedItem.x + clickedItem.width / 2;
                if (Math.abs(centerX - itemCenterX) <= 60) {
                    onItemClick(clickedItem.id);
                }
            }
        }
    };

    // 新增：键盘事件处理（按 Enter 完成对话）
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (dialogueText && e.key === 'Enter') {
                if (isTyping) {
                    setDisplayText(currentDialogue);
                    setTypingIndex(currentDialogue.length);
                    setIsTyping(false);
                } else {
                    onDialogueComplete?.();
                }
                e.preventDefault();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [dialogueText, isTyping, currentDialogue, onDialogueComplete]);

    // 其余键盘和移动逻辑保持不变...
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!interactive || dialogueText) return; // 有对话时不响应移动
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                setLeftPressed(true);
                e.preventDefault();
            } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                setRightPressed(true);
                e.preventDefault();
            }
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') setLeftPressed(false);
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') setRightPressed(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [interactive, dialogueText]);

    useEffect(() => {
        if (!interactive || dialogueText) return; // 有对话时暂停移动
        let newX = playerX;
        if (leftPressed) newX -= MOVE_SPEED;
        if (rightPressed) newX += MOVE_SPEED;
        newX = Math.max(MIN_X, Math.min(MAX_X, newX));
        if (newX !== playerX) onPlayerMove(newX);
    }, [leftPressed, rightPressed, playerX, interactive, onPlayerMove, dialogueText]);

    useEffect(() => {
        if (!interactive) return;
        const centerX = playerX + CHARACTER_WIDTH / 2;
        if (scene.exitX && scene.exitTarget) {
            if (Math.abs(centerX - scene.exitX) < 50) {
                onExitTrigger(scene.exitTarget);
                return;
            }
        }
        let nearestItem: string | null = null;
        let minDist = 60;
        for (const item of scene.items) {
            const dist = Math.abs(centerX - (item.x + item.width / 2));
            if (dist < minDist) {
                minDist = dist;
                nearestItem = item.id;
            }
        }
        setHoveredItem(nearestItem);
        onWalkNear(nearestItem);
    }, [playerX, scene, interactive, onWalkNear, onExitTrigger]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const width = canvas.width;
        const height = canvas.height;

        ctx.fillStyle = '#1a1a3e';
        ctx.fillRect(0, 0, width, GROUND_Y - 20);
        ctx.fillStyle = '#3a3a2a';
        ctx.fillRect(0, GROUND_Y - 20, width, 20);
        ctx.fillStyle = '#4a4a3a';
        ctx.fillRect(0, GROUND_Y, width, height - GROUND_Y);
        
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = '20px "Noto Sans CJK SC"';
        ctx.fillText(scene.name, 20, 50);

        scene.items.forEach(item => {
            const isHovered = hoveredItem === item.id;
            ctx.fillStyle = isHovered ? 'rgba(232,200,106,0.3)' : 'rgba(80,80,100,0.5)';
            ctx.fillRect(item.x, item.y, item.width, item.height);
            ctx.strokeStyle = isHovered ? '#e8c86a' : '#8a8aaa';
            ctx.strokeRect(item.x, item.y, item.width, item.height);
            
            ctx.fillStyle = isHovered ? '#e8c86a' : '#c8c8e0';
            ctx.font = '14px "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
            ctx.fillText(item.name, item.x + 5, item.y - 10);
        });

        if (scene.exitX) {
            ctx.fillStyle = 'rgba(200,180,100,0.3)';
            ctx.fillRect(scene.exitX - 15, GROUND_Y - 40, 30, 50);
            ctx.fillStyle = '#e8c86a';
            ctx.font = '12px monospace';
            ctx.fillText('出口', scene.exitX - 10, GROUND_Y - 20);
        }

        const charX = playerX;
        const charY = GROUND_Y - CHARACTER_HEIGHT;
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(charX + CHARACTER_WIDTH/2, charY + CHARACTER_HEIGHT - 5, 12, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4a8aaa';
        ctx.fillRect(charX + 4, charY + 10, 16, 20);
        ctx.fillStyle = '#e8c8a0';
        ctx.beginPath();
        ctx.arc(charX + CHARACTER_WIDTH/2, charY + 10, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2a2a3a';
        ctx.fillRect(charX + 7, charY + 7, 3, 3);
        ctx.fillRect(charX + 14, charY + 7, 3, 3);
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(charX + 5, charY + 2, 14, 6);

        // 新增：绘制对话框
        if (dialogueText) {
            // 对话框背景
            const boxPadding = 20;
            const boxMargin = 20;
            const boxHeight = 160;
            const boxY = height - boxHeight - boxMargin;
            
            // 创建渐变背景
            const gradient = ctx.createLinearGradient(0, boxY, 0, boxY + boxHeight);
            gradient.addColorStop(0, 'rgba(10,10,42,0.95)');
            gradient.addColorStop(1, 'rgba(20,20,62,0.95)');
            ctx.fillStyle = gradient;
            ctx.fillRect(boxMargin, boxY, width - boxMargin * 2, boxHeight);
            
            // 边框
            ctx.strokeStyle = '#6a6aaa';
            ctx.lineWidth = 2;
            ctx.strokeRect(boxMargin, boxY, width - boxMargin * 2, boxHeight);

            // 文字样式
            ctx.fillStyle = '#e8e8f0';
            ctx.font = '15px "Noto Sans CJK SC", "Microsoft YaHei", monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';

            // 文字换行绘制
            const textPadding = 24;
            const textX = boxMargin + textPadding;
            const textY = boxY + textPadding;
            const maxWidth = width - boxMargin * 2 - textPadding * 2;
            const lineHeight = 25;

            let currentY = textY;
            let currentLine = '';
            const words = displayText.split('');

            for (let i = 0; i < words.length; i++) {
                const word = words[i];
                
                if (word === '\n') {
                    // 换行符处理
                    ctx.fillText(currentLine, textX, currentY);
                    currentLine = '';
                    currentY += lineHeight;
                    continue;
                }

                const testLine = currentLine + word;
                const metrics = ctx.measureText(testLine);
                
                if (metrics.width > maxWidth && currentLine !== '') {
                    // 当前行超宽，换行
                    ctx.fillText(currentLine, textX, currentY);
                    currentLine = word;
                    currentY += lineHeight;
                } else {
                    currentLine = testLine;
                }
            }
            
            // 绘制最后一行
            if (currentLine) {
                ctx.fillText(currentLine, textX, currentY);
            }

            // 如果打字已完成，绘制提示文字
            if (!isTyping) {
                const hintY = boxY + boxHeight - 30;
                ctx.fillStyle = '#e8c86a';
                ctx.font = '12px "Noto Sans CJK SC", "Microsoft YaHei", monospace';
                ctx.textAlign = 'right';
                ctx.fillText('▼ 点击继续 或 Enter', width - boxMargin - 10, hintY);
            }

            // 光标闪烁效果
            if (isTyping) {
                const lastMetrics = ctx.measureText(currentLine);
                const cursorX = textX + lastMetrics.width + 2;
                ctx.fillStyle = '#e8c86a';
                ctx.fillRect(cursorX, currentY, 2, lineHeight);
            }
        }
    }, [scene, playerX, hoveredItem, dialogueText, displayText, isTyping, currentDialogue]);

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!interactive || dialogueText) return; // 有对话时不响应鼠标移动
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const hit = scene.items.find(item =>
            mouseX >= item.x && mouseX <= item.x + item.width &&
            mouseY >= item.y && mouseY <= item.y + item.height
        );
        setHoveredItem(hit?.id || null);
        canvas.style.cursor = hit ? 'pointer' : 'default';
    };

    return (
        <canvas
            ref={canvasRef}
            width={800}
            height={450}
            onClick={handleCanvasClick}
            onMouseMove={handleMouseMove}
            style={{
                width: '800px',
                height: '450px',
                border: '2px solid #4a4a6a',
                borderRadius: '8px',
                display: 'block',
                cursor: 'pointer',
                backgroundColor: '#0a0a1e'
            }}
            tabIndex={0}
        />
    );
};

export default GameCanvas;
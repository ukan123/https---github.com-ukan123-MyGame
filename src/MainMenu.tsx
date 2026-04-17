import React, { useState, useEffect } from 'react';
import ConfirmDialog from './game/components/ConfirmDialog';

interface MainMenuProps {
    onNewGame: () => void;
    onContinueGame: () => void;
    hasSaveData: boolean;
    unlockedChapters: number;
    onSelectChapter: (chapter: number) => void;
}

// 全局音效音量管理
let globalSfxVolume = 70;

export const setSfxVolumeGlobal = (volume: number) => {
    globalSfxVolume = volume;
};

export const getSfxVolume = () => globalSfxVolume;

const MainMenu: React.FC<MainMenuProps> = ({ 
    onNewGame, 
    onContinueGame, 
    hasSaveData, 
    unlockedChapters,
    onSelectChapter 
}) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [showSettings, setShowSettings] = useState(false);
    const [showControls, setShowControls] = useState(false);
    const [showChapterSelect, setShowChapterSelect] = useState(false);
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [chapterSelectedIndex, setChapterSelectedIndex] = useState(0);
    
    // 设置相关状态（实际生效的值）
    const [sfxVolume, setSfxVolume] = useState(70);
    const [textSpeed, setTextSpeed] = useState(35);  // 数值越大越快
    
    // 临时状态（弹窗内修改的值）
    const [tempSfxVolume, setTempSfxVolume] = useState(70);
    const [tempTextSpeed, setTempTextSpeed] = useState(35);
    
    // 全屏状态
    const [isFullscreen, setIsFullscreen] = useState(false);
    
    const mainMenuItems = ['新游戏', '继续游戏', '设置', '操作说明', '退出'];

    // 监听全屏变化
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // 加载设置
    useEffect(() => {
        const saved = localStorage.getItem('game_settings');
        if (saved) {
            const data = JSON.parse(saved);
            setSfxVolume(data.sfxVolume ?? 70);
            setTextSpeed(data.textSpeed ?? 35);
            setSfxVolumeGlobal(data.sfxVolume ?? 70);
        }
    }, []);

    // 保存设置
    const saveSettings = () => {
        setSfxVolume(tempSfxVolume);
        setTextSpeed(tempTextSpeed);
        setSfxVolumeGlobal(tempSfxVolume);
        localStorage.setItem('game_settings', JSON.stringify({
            sfxVolume: tempSfxVolume,
            textSpeed: tempTextSpeed
        }));
        setShowSettings(false);
    };

    // 取消设置
    const cancelSettings = () => {
        setShowSettings(false);
    };

    // 打开设置弹窗
    const openSettings = () => {
        setTempSfxVolume(sfxVolume);
        setTempTextSpeed(textSpeed);
        setShowSettings(true);
    };

    // 全屏切换
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    const handleNewGame = () => {
        setShowConfirmDialog(true);
    };

    const confirmNewGame = () => {
        setShowConfirmDialog(false);
        onNewGame();
    };

    // 键盘控制主菜单
    useEffect(() => {
        if (showSettings || showChapterSelect || showConfirmDialog || showControls) return;
        
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowUp') {
                setSelectedIndex(prev => (prev - 1 + mainMenuItems.length) % mainMenuItems.length);
                e.preventDefault();
            } else if (e.key === 'ArrowDown') {
                setSelectedIndex(prev => (prev + 1) % mainMenuItems.length);
                e.preventDefault();
            } else if (e.key === 'Enter') {
                const item = mainMenuItems[selectedIndex];
                if (item === '新游戏') {
                    handleNewGame();
                } else if (item === '继续游戏') {
                    if (hasSaveData) {
                        setShowChapterSelect(true);
                    }
                } else if (item === '设置') {
                    openSettings();
                } else if (item === '操作说明') {
                    setShowControls(true);
                } else if (item === '退出') {
                    window.close();
                }
                e.preventDefault();
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, showSettings, showChapterSelect, showConfirmDialog, showControls, hasSaveData]);

    // 章节选择键盘控制
    useEffect(() => {
        if (!showChapterSelect) return;
        
        const chapterList = Array.from({ length: unlockedChapters }, (_, i) => i + 1);
        
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowUp') {
                setChapterSelectedIndex(prev => (prev - 1 + chapterList.length) % chapterList.length);
                e.preventDefault();
            } else if (e.key === 'ArrowDown') {
                setChapterSelectedIndex(prev => (prev + 1) % chapterList.length);
                e.preventDefault();
            } else if (e.key === 'Enter') {
                onSelectChapter(chapterList[chapterSelectedIndex]);
                setShowChapterSelect(false);
                e.preventDefault();
            } else if (e.key === 'Escape') {
                setShowChapterSelect(false);
                e.preventDefault();
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showChapterSelect, unlockedChapters, chapterSelectedIndex, onSelectChapter]);

    const handleMouseClick = (item: string, idx: number) => {
        setSelectedIndex(idx);
        if (item === '新游戏') {
            handleNewGame();
        } else if (item === '继续游戏') {
            if (hasSaveData) {
                setShowChapterSelect(true);
            }
        } else if (item === '设置') {
            openSettings();
        } else if (item === '操作说明') {
            setShowControls(true);
        } else if (item === '退出') {
            window.close();
        }
    };

    const handleMouseEnter = (idx: number) => {
        setSelectedIndex(idx);
    };

    // 获取速度显示文字
    const getSpeedText = (speed: number) => {
        if (speed <= 25) return '很慢';
        if (speed <= 45) return '慢';
        if (speed <= 65) return '正常';
        if (speed <= 85) return '快';
        return '很快';
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: 'linear-gradient(180deg, #0a0a1a 0%, #1a1a2e 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"Noto Sans CJK SC", "Microsoft YaHei", monospace',
            position: 'relative'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h1 style={{
                    fontSize: '64px',
                    color: '#e8c86a',
                    textShadow: '0 0 20px rgba(232, 200, 106, 0.5)',
                    letterSpacing: '8px',
                    marginBottom: '20px'
                }}>
                    青岚二中
                </h1>
                <p style={{
                    fontSize: '18px',
                    color: '#aaaacc',
                    letterSpacing: '4px'
                }}>
                    迷雾回响
                </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {mainMenuItems.map((item, idx) => {
                    let isDisabled = false;
                    if (item === '继续游戏' && !hasSaveData) {
                        isDisabled = true;
                    }
                    
                    const isActive = selectedIndex === idx;
                    
                    return (
                        <div
                            key={idx}
                            onClick={() => handleMouseClick(item, idx)}
                            onMouseEnter={() => !isDisabled && handleMouseEnter(idx)}
                            style={{
                                fontSize: '24px',
                                color: isDisabled ? '#555' : (isActive ? '#e8c86a' : '#aaaacc'),
                                cursor: isDisabled ? 'default' : 'pointer',
                                textAlign: 'center',
                                padding: '8px 32px',
                                borderLeft: (!isDisabled && isActive) ? '4px solid #e8c86a' : '4px solid transparent',
                                transition: 'all 0.2s',
                                backgroundColor: (!isDisabled && isActive) ? 'rgba(232, 200, 106, 0.1)' : 'transparent',
                                opacity: isDisabled ? 0.5 : 1
                            }}
                        >
                            {item}
                        </div>
                    );
                })}
            </div>
            
            <div style={{
                position: 'absolute',
                bottom: '40px',
                fontSize: '12px',
                color: '#666',
                textAlign: 'center'
            }}>
                ↑ ↓ 选择 | Enter 确认 | 鼠标点击
            </div>
            
            {/* 设置弹窗 */}
            {showSettings && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}>
                    <div style={{
                        backgroundColor: '#1a1a2e',
                        border: '2px solid #e8c86a',
                        borderRadius: '16px',
                        padding: '32px',
                        minWidth: '350px',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ color: '#e8c86a', marginBottom: '24px', fontSize: '24px' }}>设置</h3>
                        
                        {/* 音效音量 */}
                        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                            <div style={{ color: '#ccc', marginBottom: '8px' }}>🔊 音效</div>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={tempSfxVolume}
                                onChange={(e) => setTempSfxVolume(parseInt(e.target.value))}
                                style={{ width: '100%' }}
                            />
                            <span style={{ color: '#e8c86a', marginLeft: '10px' }}>{tempSfxVolume}%</span>
                        </div>
                        
                        {/* 对话速度 - 越右越快 */}
                        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                            <div style={{ color: '#ccc', marginBottom: '8px' }}>📖 对话速度</div>
                            <input 
                                type="range" 
                                min="10" 
                                max="100" 
                                step="5"
                                value={tempTextSpeed}
                                onChange={(e) => setTempTextSpeed(parseInt(e.target.value))}
                                style={{ width: '100%' }}
                            />
                            <span style={{ color: '#e8c86a', marginLeft: '10px' }}>
                                {getSpeedText(tempTextSpeed)}
                            </span>
                        </div>
                        
                        {/* 显示模式 */}
                        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                            <div style={{ color: '#ccc', marginBottom: '8px' }}>🖥️ 显示模式</div>
                            <button
                                onClick={toggleFullscreen}
                                style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#e8c86a',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    color: '#1a1a2e'
                                }}
                            >
                                {isFullscreen ? '退出全屏' : '全屏模式'}
                            </button>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '24px' }}>
                            <button
                                onClick={saveSettings}
                                style={{
                                    padding: '8px 24px',
                                    backgroundColor: '#e8c86a',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '16px',
                                    color: '#1a1a2e',
                                    fontWeight: 'bold'
                                }}
                            >
                                保存
                            </button>
                            <button
                                onClick={cancelSettings}
                                style={{
                                    padding: '8px 24px',
                                    backgroundColor: '#555',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '16px',
                                    color: '#fff'
                                }}
                            >
                                取消
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 操作说明弹窗 */}
            {showControls && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}>
                    <div style={{
                        backgroundColor: '#1a1a2e',
                        border: '2px solid #e8c86a',
                        borderRadius: '16px',
                        padding: '32px',
                        minWidth: '320px',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ color: '#e8c86a', marginBottom: '24px', fontSize: '24px' }}>操作说明</h3>
                        <div style={{ textAlign: 'left', color: '#ccc', lineHeight: '2' }}>
                            <div>🎮 移动</div>
                            <div style={{ marginLeft: '20px', color: '#aaa' }}>A / D 或 ← / →</div>
                            <div style={{ marginTop: '12px' }}>🖱️ 交互</div>
                            <div style={{ marginLeft: '20px', color: '#aaa' }}>鼠标点击物品</div>
                            <div style={{ marginTop: '12px' }}>💬 对话</div>
                            <div style={{ marginLeft: '20px', color: '#aaa' }}>点击对话框继续</div>
                            <div style={{ marginTop: '12px' }}>⏸️ 暂停</div>
                            <div style={{ marginLeft: '20px', color: '#aaa' }}>ESC 键</div>
                        </div>
                        <button
                            onClick={() => setShowControls(false)}
                            style={{
                                marginTop: '24px',
                                padding: '8px 24px',
                                backgroundColor: '#e8c86a',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                color: '#1a1a2e'
                            }}
                        >
                            关闭
                        </button>
                    </div>
                </div>
            )}

            {/* 章节选择弹窗 */}
            {showChapterSelect && (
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
                    zIndex: 100
                }}>
                    <div style={{
                        backgroundColor: '#1a1a2e',
                        border: '2px solid #e8c86a',
                        borderRadius: '16px',
                        padding: '32px',
                        minWidth: '300px',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ color: '#e8c86a', marginBottom: '20px' }}>选择章节</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                            {Array.from({ length: unlockedChapters }, (_, i) => i + 1).map((ch, chIdx) => (
                                <div
                                    key={ch}
                                    onClick={() => {
                                        onSelectChapter(ch);
                                        setShowChapterSelect(false);
                                    }}
                                    onMouseEnter={() => setChapterSelectedIndex(chIdx)}
                                    style={{
                                        padding: '8px',
                                        fontSize: '18px',
                                        color: chapterSelectedIndex === chIdx ? '#e8c86a' : '#aaaacc',
                                        cursor: 'pointer',
                                        backgroundColor: chapterSelectedIndex === chIdx ? 'rgba(232, 200, 106, 0.2)' : 'rgba(232, 200, 106, 0.05)',
                                        borderRadius: '8px',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    第 {ch} 章
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowChapterSelect(false)}
                            style={{
                                padding: '8px 24px',
                                backgroundColor: '#555',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                color: '#fff'
                            }}
                        >
                            返回
                        </button>
                    </div>
                </div>
            )}

            {/* 自定义确认弹窗 */}
            {showConfirmDialog && (
                <ConfirmDialog
                    title="新游戏"
                    message="确定要开始新游戏吗？"
                    subMessage="当前的存档将会被覆盖。"
                    onConfirm={confirmNewGame}
                    onCancel={() => setShowConfirmDialog(false)}
                />
            )}
        </div>
    );
};

export default MainMenu;
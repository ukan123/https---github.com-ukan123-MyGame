import React, { useEffect } from 'react';

interface ConfirmDialogProps {
    title: string;
    message: string;
    subMessage?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ 
    title, 
    message, 
    subMessage,
    onConfirm, 
    onCancel 
}) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                onConfirm();
                e.preventDefault();
            } else if (e.key === 'Escape') {
                onCancel();
                e.preventDefault();
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onConfirm, onCancel]);

    return (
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
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: '#1a1a2e',
                border: '2px solid #e8c86a',
                borderRadius: '16px',
                padding: '32px',
                minWidth: '320px',
                maxWidth: '400px',
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
            }}>
                <h3 style={{
                    color: '#e8c86a',
                    fontSize: '24px',
                    marginBottom: '20px',
                    letterSpacing: '2px'
                }}>
                    {title}
                </h3>
                <p style={{
                    color: '#ccc',
                    fontSize: '16px',
                    lineHeight: '1.6',
                    marginBottom: '16px'
                }}>
                    {message}
                </p>
                {subMessage && (
                    <p style={{
                        color: '#e8a060',
                        fontSize: '14px',
                        marginBottom: '24px'
                    }}>
                        {subMessage}
                    </p>
                )}
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                    <button
                        onClick={onConfirm}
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
                        确定
                    </button>
                    <button
                        onClick={onCancel}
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
    );
};

export default ConfirmDialog;
import { useState, useEffect } from 'react';

function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Підтвердити', cancelText = 'Скасувати', variant = 'danger' }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            // Small delay for mount animation
            requestAnimationFrame(() => setIsVisible(true));
        } else {
            setIsVisible(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCancel = () => {
        setIsVisible(false);
        setTimeout(onCancel, 250);
    };

    const handleConfirm = () => {
        setIsVisible(false);
        setTimeout(onConfirm, 250);
    };

    return (
        <div className={`confirm-overlay ${isVisible ? 'confirm-visible' : ''}`} onClick={handleCancel}>
            <div className={`confirm-dialog ${isVisible ? 'confirm-dialog-visible' : ''}`} onClick={(e) => e.stopPropagation()}>
                <div className="confirm-icon-wrapper">
                    {variant === 'danger' ? (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="var(--warning)" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    )}
                </div>
                <h3 className="confirm-title">{title}</h3>
                <p className="confirm-message">{message}</p>
                <div className="confirm-actions">
                    <button className="confirm-btn confirm-btn-cancel" onClick={handleCancel}>
                        {cancelText}
                    </button>
                    <button className={`confirm-btn confirm-btn-${variant}`} onClick={handleConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;

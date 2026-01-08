import React from 'react';

export const TransactionItem = ({ transaction, onDelete }) => {
    const isCredit = transaction.type === 'credit';

    return (
        <div className="glass-panel" style={{
            padding: '1rem 1.5rem',
            marginBottom: '0.8rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderLeft: `4px solid ${isCredit ? 'var(--color-success)' : 'var(--color-danger)'}`,
            transition: 'transform 0.2s ease',
            cursor: 'default'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <div className="flex-col">
                <span style={{ fontWeight: '500', fontSize: '1rem' }}>{transaction.text}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {new Date(transaction.date).toLocaleDateString()}
                </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{
                    color: isCredit ? 'var(--color-success)' : 'var(--color-danger)',
                    fontWeight: '600'
                }}>
                    {isCredit ? '+' : '-'} ${transaction.amount.toFixed(2)}
                </span>
                <button
                    onClick={() => onDelete(transaction.id)}
                    style={{
                        background: 'rgba(255, 69, 58, 0.1)',
                        color: 'var(--color-danger)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem'
                    }}
                    title="Delete"
                >
                    &times;
                </button>
            </div>
        </div>
    );
};

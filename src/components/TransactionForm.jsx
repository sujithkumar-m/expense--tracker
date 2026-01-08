import React, { useState } from 'react';

export const TransactionForm = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('credit'); // 'credit' | 'debit'

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text || !amount) return;

        onAdd({
            text,
            amount: +amount,
            type
        });

        setText('');
        setAmount('');
    };

    const toggleType = (t) => setType(t);

    return (
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Add New Transaction</h3>

            {/* Type Toggle */}
            <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '12px', marginBottom: '1.5rem' }}>
                <div
                    onClick={() => toggleType('credit')}
                    style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '8px',
                        borderRadius: '8px',
                        background: type === 'credit' ? 'var(--color-success)' : 'transparent',
                        color: type === 'credit' ? '#fff' : 'var(--color-text-muted)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontWeight: type === 'credit' ? '600' : '400'
                    }}
                >
                    Credit
                </div>
                <div
                    onClick={() => toggleType('debit')}
                    style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '8px',
                        borderRadius: '8px',
                        background: type === 'debit' ? 'var(--color-danger)' : 'transparent',
                        color: type === 'debit' ? '#fff' : 'var(--color-text-muted)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontWeight: type === 'debit' ? '600' : '400'
                    }}
                >
                    Debit
                </div>
            </div>

            <div className="flex-col" style={{ gap: '1rem' }}>
                <input
                    type="text"
                    placeholder="Description (e.g., Salary, Rent)"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0"
                    step="0.01"
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none'
                    }}
                />
                <button
                    type="submit"
                    style={{
                        marginTop: '0.5rem',
                        background: 'linear-gradient(to right, var(--color-primary), var(--color-accent))',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '12px',
                        fontWeight: '600',
                        fontSize: '1rem',
                        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
                    }}
                >
                    Add Transaction
                </button>
            </div>
        </form>
    );
};

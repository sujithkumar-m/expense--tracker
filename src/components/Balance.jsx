import React from 'react';

const Card = ({ title, amount, type }) => {
    const isBalance = type === 'balance';
    const isIncome = type === 'income';

    let colorClass = 'var(--color-text-main)';
    if (isIncome) colorClass = 'var(--color-success)';
    if (type === 'expense') colorClass = 'var(--color-danger)';

    // Format currency
    const formattedAmount = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);

    return (
        <div className="glass-panel" style={{
            padding: '1.5rem',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            background: isBalance ? 'rgba(255, 255, 255, 0.08)' : 'var(--glass-bg)',
            border: isBalance ? '1px solid rgba(255,255,255,0.2)' : '1px solid var(--glass-border)'
        }}>
            <span style={{
                color: 'var(--color-text-muted)',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                {title}
            </span>
            <span style={{
                fontSize: isBalance ? '2rem' : '1.5rem',
                fontWeight: 'bold',
                color: colorClass
            }}>
                {formattedAmount}
            </span>
        </div>
    );
};

export const Balance = ({ balance, income, expense }) => {
    return (
        <div style={{ display: 'flex', gap: '1rem', width: '100%', marginBottom: '2rem' }}>
            <Card title="Total Balance" amount={balance} type="balance" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Card title="Income" amount={income} type="income" />
                    <Card title="Expense" amount={expense} type="expense" />
                </div>
            </div>
        </div>
    );
};

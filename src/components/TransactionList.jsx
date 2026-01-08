import React from 'react';
import { TransactionItem } from './TransactionItem';

export const TransactionList = ({ transactions, onDelete }) => {
    if (transactions.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--color-text-muted)' }}>
                <p>No transactions yet.</p>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>History</h3>
            {transactions.map(t => (
                <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
            ))}
        </div>
    );
};

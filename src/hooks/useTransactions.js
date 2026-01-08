import { useState, useEffect } from 'react';

export const useTransactions = () => {
    const [transactions, setTransactions] = useState(() => {
        try {
            const saved = localStorage.getItem('transactions');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to load transactions", e);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (transaction) => {
        const newTransaction = {
            ...transaction,
            id: crypto.randomUUID(),
            amount: parseFloat(transaction.amount),
            date: new Date().toISOString()
        };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const calculateStats = () => {
        let income = 0;
        let expense = 0;

        transactions.forEach(t => {
            if (t.type === 'credit') {
                income += t.amount;
            } else {
                expense += t.amount;
            }
        });

        const balance = income - expense;
        return { balance, income, expense };
    };

    const { balance, income, expense } = calculateStats();

    return {
        transactions,
        addTransaction,
        deleteTransaction,
        balance,
        income,
        expense
    };
};

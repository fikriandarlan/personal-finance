import React, { createContext, useContext, useEffect, useState } from 'react';

const FinanceContext = createContext();

const STORAGE_KEYS = {
  transactions: 'finance_transactions',
  savingTarget: 'finance_saving_target'
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.transactions);
    return saved ? JSON.parse(saved) : [];
  });
  const [savingTarget, setSavingTarget] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.savingTarget);
    return saved ? JSON.parse(saved) : { target: 0, current: 0 };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.savingTarget, JSON.stringify(savingTarget));
  }, [savingTarget]);

  const addTransaction = (transaction) => {
    setTransactions([{ id: Date.now(), ...transaction }, ...transactions]);
  };

  const updateTransaction = (id, updated) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateSavingTarget = (newTarget) => {
    setSavingTarget(prev => ({ ...prev, target: newTarget }));
  };

  const addSaving = (amount) => {
    setSavingTarget(prev => ({ ...prev, current: prev.current + amount }));
  };

  return (
    <FinanceContext.Provider value={{
      transactions, addTransaction, updateTransaction, deleteTransaction,
      savingTarget, updateSavingTarget, addSaving
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
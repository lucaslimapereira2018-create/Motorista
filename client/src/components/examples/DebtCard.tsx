import { useState } from 'react';
import DebtCard from '../DebtCard';

export default function DebtCardExample() {
  const [debts, setDebts] = useState([
    {
      id: '1',
      name: 'Financiamento do Carro',
      amount: 850,
      accumulated: 425,
      dueDate: 15,
      type: 'fixed' as const,
      isPaid: false,
      isOverdue: false,
    },
    {
      id: '2', 
      name: 'Cartão de Crédito',
      amount: 1200,
      accumulated: 600,
      dueDate: 8,
      type: 'fixed' as const,
      isPaid: false,
      isOverdue: true,
    },
    {
      id: '3',
      name: 'Dívida Banco ABC',
      amount: 3500,
      accumulated: 700,
      dueDate: '2024-12-30',
      type: 'serasa' as const,
      isPaid: false,
      isOverdue: false,
    },
    {
      id: '4',
      name: 'Empréstimo Pessoal',
      amount: 2000,
      accumulated: 2000,
      dueDate: 20,
      type: 'serasa' as const,
      isPaid: true,
      isOverdue: false,
    },
  ]);

  const handleMarkPaid = (id: string) => {
    setDebts(prev => prev.map(debt => 
      debt.id === id ? { ...debt, isPaid: true, accumulated: debt.amount } : debt
    ));
  };

  return (
    <div className="space-y-4 p-4">
      {debts.map(debt => (
        <DebtCard 
          key={debt.id}
          {...debt}
          onMarkPaid={handleMarkPaid}
        />
      ))}
    </div>
  );
}
import { useState } from 'react';
import GoalCard from '../GoalCard';

export default function GoalCardExample() {
  const [goals, setGoals] = useState([
    {
      id: '1',
      name: 'Trocar de Carro',
      targetAmount: 15000,
      accumulatedAmount: 8500,
      deadline: '2024-12-31',
      goalType: 'personal' as const,
      isCompleted: false,
    },
    {
      id: '2',
      name: 'Celular Novo',
      targetAmount: 2500,
      accumulatedAmount: 1200,
      deadline: '2024-10-15',
      goalType: 'personal' as const,
      isCompleted: false,
    },
    {
      id: '3',
      name: 'Viagem em Família',
      targetAmount: 4000,
      accumulatedAmount: 4000,
      deadline: '2024-07-01',
      goalType: 'leisure' as const,
      isCompleted: true,
    },
    {
      id: '4',
      name: 'Fundo de Lazer',
      targetAmount: 500,
      accumulatedAmount: 150,
      goalType: 'leisure' as const,
      isCompleted: false,
    },
  ]);

  const handleAddProgress = (id: string, amount: number) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === id) {
        const newAccumulated = goal.accumulatedAmount + amount;
        return { 
          ...goal, 
          accumulatedAmount: newAccumulated,
          isCompleted: newAccumulated >= goal.targetAmount
        };
      }
      return goal;
    }));
  };

  return (
    <div className="space-y-4 p-4">
      {goals.map(goal => (
        <GoalCard 
          key={goal.id}
          {...goal}
          onAddProgress={handleAddProgress}
        />
      ))}
    </div>
  );
}
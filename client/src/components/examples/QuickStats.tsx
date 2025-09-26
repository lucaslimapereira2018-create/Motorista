import QuickStats from '../QuickStats';

export default function QuickStatsExample() {
  return (
    <div className="p-4">
      <QuickStats 
        totalFixedDebts={2850}
        totalSerasaDebts={4500}
        totalPersonalGoals={8000}
        overdueDebtsCount={2}
        monthlyProgress={65}
      />
    </div>
  );
}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Settings, BarChart3 } from "lucide-react";
import DailyTargetCard from "./DailyTargetCard";
import QuickStats from "./QuickStats";
import DebtCard from "./DebtCard";
import GoalCard from "./GoalCard";
import DailyRecordForm, { type DailyRecordData } from "./DailyRecordForm";

export default function Dashboard() {
  //todo: remove mock functionality - this should come from backend
  const [showDailyForm, setShowDailyForm] = useState(false);
  const [dailyTarget] = useState({
    targetAmount: 500,
    actualEarnings: 320,
    kmRequired: 180,
    hoursRequired: 8.5,
    status: 'on-track' as const,
  });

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
    }
  ]);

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
      name: 'Fundo de Lazer',
      targetAmount: 500,
      accumulatedAmount: 150,
      goalType: 'leisure' as const,
      isCompleted: false,
    },
  ]);

  const handleMarkPaid = (id: string) => {
    setDebts(prev => prev.map(debt => 
      debt.id === id ? { ...debt, isPaid: true, accumulated: debt.amount } : debt
    ));
  };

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

  const handleDailyRecord = (data: DailyRecordData) => {
    console.log('Daily record submitted:', data);
    setShowDailyForm(false);
    // Here you would typically update the daily target and recalculate goals
  };

  const totalFixedDebts = debts.filter(d => d.type === 'fixed' && !d.isPaid).reduce((sum, d) => sum + d.amount, 0);
  const totalSerasaDebts = debts.filter(d => d.type === 'serasa' && !d.isPaid).reduce((sum, d) => sum + d.amount, 0);
  const totalPersonalGoals = goals.filter(g => !g.isCompleted).reduce((sum, g) => sum + g.targetAmount, 0);
  const overdueDebtsCount = debts.filter(d => d.isOverdue && !d.isPaid).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-app-title">
                Driver Financial Manager
              </h1>
              <p className="text-muted-foreground" data-testid="text-app-subtitle">
                Gerencie suas finanças como motorista
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" data-testid="button-settings">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              <Button variant="outline" size="sm" data-testid="button-reports">
                <BarChart3 className="h-4 w-4 mr-2" />
                Relatórios
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* Quick Stats */}
          <QuickStats 
            totalFixedDebts={totalFixedDebts}
            totalSerasaDebts={totalSerasaDebts}
            totalPersonalGoals={totalPersonalGoals}
            overdueDebtsCount={overdueDebtsCount}
            monthlyProgress={65}
          />

          {/* Daily Target */}
          <DailyTargetCard {...dailyTarget} />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={() => setShowDailyForm(!showDailyForm)}
              data-testid="button-daily-record"
            >
              <Plus className="h-4 w-4 mr-2" />
              {showDailyForm ? 'Fechar' : 'Registrar Dia'}
            </Button>
            <Button variant="outline" data-testid="button-add-debt">
              <Plus className="h-4 w-4 mr-2" />
              Nova Dívida
            </Button>
            <Button variant="outline" data-testid="button-add-goal">
              <Plus className="h-4 w-4 mr-2" />
              Nova Meta
            </Button>
          </div>

          {/* Daily Record Form */}
          {showDailyForm && (
            <DailyRecordForm onSubmit={handleDailyRecord} />
          )}

          {/* Debts and Goals */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Debts Section */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <span>Dívidas</span>
                    <Badge variant="outline" data-testid="badge-debts-count">
                      {debts.filter(d => !d.isPaid).length} ativas
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {debts.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      Nenhuma dívida cadastrada
                    </p>
                  ) : (
                    debts.map(debt => (
                      <DebtCard 
                        key={debt.id}
                        {...debt}
                        onMarkPaid={handleMarkPaid}
                      />
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Goals Section */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <span>Metas Pessoais</span>
                    <Badge variant="outline" data-testid="badge-goals-count">
                      {goals.filter(g => !g.isCompleted).length} ativas
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {goals.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      Nenhuma meta cadastrada
                    </p>
                  ) : (
                    goals.map(goal => (
                      <GoalCard 
                        key={goal.id}
                        {...goal}
                        onAddProgress={handleAddProgress}
                      />
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
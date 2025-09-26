import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target, AlertCircle } from "lucide-react";

interface QuickStatsProps {
  totalFixedDebts: number;
  totalSerasaDebts: number;
  totalPersonalGoals: number;
  overdueDebtsCount: number;
  monthlyProgress: number; // percentage
}

export default function QuickStats({ 
  totalFixedDebts, 
  totalSerasaDebts, 
  totalPersonalGoals, 
  overdueDebtsCount,
  monthlyProgress 
}: QuickStatsProps) {
  const stats = [
    {
      label: 'Dívidas Fixas',
      value: `R$ ${totalFixedDebts.toFixed(0)}`,
      icon: TrendingDown,
      color: 'text-chart-1',
      bgColor: 'bg-chart-1/10',
      testId: 'stat-fixed-debts'
    },
    {
      label: 'Dívidas Serasa', 
      value: `R$ ${totalSerasaDebts.toFixed(0)}`,
      icon: TrendingDown,
      color: 'text-chart-2',
      bgColor: 'bg-chart-2/10',
      testId: 'stat-serasa-debts'
    },
    {
      label: 'Metas Pessoais',
      value: `R$ ${totalPersonalGoals.toFixed(0)}`,
      icon: Target,
      color: 'text-chart-3',
      bgColor: 'bg-chart-3/10',
      testId: 'stat-personal-goals'
    },
    {
      label: 'Contas em Atraso',
      value: `${overdueDebtsCount}`,
      icon: AlertCircle,
      color: overdueDebtsCount > 0 ? 'text-destructive' : 'text-muted-foreground',
      bgColor: overdueDebtsCount > 0 ? 'bg-destructive/10' : 'bg-muted/10',
      testId: 'stat-overdue-debts'
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} data-testid={stat.testId}>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground truncate">
                    {stat.label}
                  </p>
                  <p className={`font-medium text-sm ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
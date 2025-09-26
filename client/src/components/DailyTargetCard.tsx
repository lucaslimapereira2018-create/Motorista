import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Car, Clock, Target } from "lucide-react";

interface DailyTargetCardProps {
  targetAmount: number;
  actualEarnings: number;
  kmRequired: number;
  hoursRequired: number;
  status: 'ahead' | 'on-track' | 'behind';
}

export default function DailyTargetCard({ 
  targetAmount, 
  actualEarnings, 
  kmRequired, 
  hoursRequired, 
  status 
}: DailyTargetCardProps) {
  const statusConfig = {
    ahead: { color: 'bg-green-500', text: 'Acima da Meta', variant: 'default' as const },
    'on-track': { color: 'bg-blue-500', text: 'No Caminho', variant: 'secondary' as const },
    behind: { color: 'bg-orange-500', text: 'Abaixo da Meta', variant: 'destructive' as const },
  };

  const current = statusConfig[status];
  const progressPercentage = (actualEarnings / targetAmount) * 100;

  return (
    <Card data-testid="card-daily-target" className="border-l-4" style={{ borderLeftColor: current.color }}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Meta Diária</CardTitle>
          <Badge variant={current.variant} data-testid="badge-status">
            {current.text}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary" data-testid="text-target-amount">
            R$ {targetAmount.toFixed(2)}
          </div>
          <div className="text-sm text-muted-foreground">
            Ganho atual: R$ {actualEarnings.toFixed(2)}
          </div>
        </div>

        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <Target className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-sm text-muted-foreground">Restante</span>
            </div>
            <div className="font-medium" data-testid="text-remaining">
              R$ {Math.max(targetAmount - actualEarnings, 0).toFixed(2)}
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <Car className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-sm text-muted-foreground">KM</span>
            </div>
            <div className="font-medium" data-testid="text-km-required">
              {kmRequired.toFixed(0)}
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <Clock className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-sm text-muted-foreground">Horas</span>
            </div>
            <div className="font-medium" data-testid="text-hours-required">
              {hoursRequired.toFixed(1)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
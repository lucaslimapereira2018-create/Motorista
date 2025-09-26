import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Calendar, AlertTriangle } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface DebtCardProps {
  id: string;
  name: string;
  amount: number;
  accumulated: number;
  dueDate: string | number; // Can be day of month or date string
  type: 'fixed' | 'serasa';
  isPaid: boolean;
  isOverdue?: boolean;
  onMarkPaid: (id: string) => void;
}

export default function DebtCard({ 
  id,
  name, 
  amount, 
  accumulated, 
  dueDate, 
  type, 
  isPaid,
  isOverdue = false,
  onMarkPaid 
}: DebtCardProps) {
  const priorityConfig = {
    fixed: { 
      label: 'Prioridade Máxima', 
      variant: 'default' as const,
      progressType: 'fixed-debt' as const 
    },
    serasa: { 
      label: 'Serasa', 
      variant: 'secondary' as const,
      progressType: 'serasa-debt' as const 
    },
  };

  const config = priorityConfig[type];
  
  const formatDueDate = (date: string | number) => {
    if (typeof date === 'number') {
      return `Dia ${date} do mês`;
    }
    return new Date(date).toLocaleDateString('pt-BR');
  };

  const handleMarkPaid = () => {
    console.log('Marking debt as paid:', id); //todo: remove mock functionality
    onMarkPaid(id);
  };

  return (
    <Card data-testid={`card-debt-${id}`} className={`${isPaid ? 'opacity-60' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium" data-testid={`text-debt-name-${id}`}>
            {name}
          </CardTitle>
          <div className="flex items-center gap-2">
            {isOverdue && !isPaid && (
              <AlertTriangle className="h-4 w-4 text-destructive" data-testid={`icon-overdue-${id}`} />
            )}
            <Badge variant={config.variant} data-testid={`badge-priority-${id}`}>
              {config.label}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground">
            <Calendar className="h-4 w-4 mr-1" />
            <span data-testid={`text-due-date-${id}`}>{formatDueDate(dueDate)}</span>
          </div>
          <div className="font-medium" data-testid={`text-debt-amount-${id}`}>
            R$ {amount.toFixed(2)}
          </div>
        </div>

        {!isPaid && (
          <ProgressBar 
            current={accumulated}
            target={amount}
            type={config.progressType}
            className="my-3"
          />
        )}

        {isPaid ? (
          <div className="flex items-center justify-center py-2 text-green-600">
            <Check className="h-4 w-4 mr-2" />
            <span className="font-medium" data-testid={`text-paid-${id}`}>Pago</span>
          </div>
        ) : (
          <Button 
            onClick={handleMarkPaid}
            className="w-full" 
            size="sm"
            data-testid={`button-mark-paid-${id}`}
          >
            <Check className="h-4 w-4 mr-2" />
            Marcar como Pago
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
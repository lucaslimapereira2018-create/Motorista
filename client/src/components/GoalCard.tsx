import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Heart } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface GoalCardProps {
  id: string;
  name: string;
  targetAmount: number;
  accumulatedAmount: number;
  deadline?: string;
  goalType: 'personal' | 'leisure';
  isCompleted: boolean;
  onAddProgress?: (id: string, amount: number) => void;
}

export default function GoalCard({ 
  id,
  name, 
  targetAmount, 
  accumulatedAmount, 
  deadline, 
  goalType,
  isCompleted,
  onAddProgress
}: GoalCardProps) {
  const typeConfig = {
    personal: { 
      icon: Trophy, 
      label: 'Meta Pessoal',
      variant: 'default' as const,
      progressType: 'personal-goal' as const
    },
    leisure: { 
      icon: Heart, 
      label: 'Lazer',
      variant: 'secondary' as const,
      progressType: 'leisure' as const
    },
  };

  const config = typeConfig[goalType];
  const Icon = config.icon;
  
  const formatDeadline = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR');
  };

  const handleAddProgress = () => {
    console.log('Adding progress to goal:', id); //todo: remove mock functionality
    if (onAddProgress) {
      // Mock adding R$ 50 progress
      onAddProgress(id, 50);
    }
  };

  return (
    <Card data-testid={`card-goal-${id}`} className={`${isCompleted ? 'opacity-60' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium flex items-center" data-testid={`text-goal-name-${id}`}>
            <Icon className="h-4 w-4 mr-2" />
            {name}
          </CardTitle>
          <Badge variant={config.variant} data-testid={`badge-goal-type-${id}`}>
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          {deadline && (
            <div className="flex items-center text-muted-foreground">
              <Calendar className="h-4 w-4 mr-1" />
              <span data-testid={`text-deadline-${id}`}>{formatDeadline(deadline)}</span>
            </div>
          )}
          <div className="font-medium" data-testid={`text-target-amount-${id}`}>
            R$ {targetAmount.toFixed(2)}
          </div>
        </div>

        {!isCompleted && (
          <ProgressBar 
            current={accumulatedAmount}
            target={targetAmount}
            type={config.progressType}
            className="my-3"
          />
        )}

        {isCompleted ? (
          <div className="flex items-center justify-center py-2 text-green-600">
            <Trophy className="h-4 w-4 mr-2" />
            <span className="font-medium" data-testid={`text-completed-${id}`}>Meta Concluída!</span>
          </div>
        ) : (
          <Button 
            onClick={handleAddProgress}
            variant="outline"
            className="w-full" 
            size="sm"
            data-testid={`button-add-progress-${id}`}
          >
            Adicionar Progresso
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
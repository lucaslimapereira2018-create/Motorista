import { cn } from "@/lib/utils";

interface ProgressBarProps {
  current: number;
  target: number;
  type: 'fixed-debt' | 'serasa-debt' | 'personal-goal' | 'leisure';
  className?: string;
  showLabels?: boolean;
}

const typeColors = {
  'fixed-debt': 'bg-chart-1', // Blue - highest priority
  'serasa-debt': 'bg-chart-2', // Purple - medium priority  
  'personal-goal': 'bg-chart-3', // Green - personal achievements
  'leisure': 'bg-chart-4', // Yellow-orange - lowest priority
};

export default function ProgressBar({ 
  current, 
  target, 
  type, 
  className,
  showLabels = true 
}: ProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100);
  const remaining = Math.max(target - current, 0);
  
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex justify-between text-sm">
        {showLabels && (
          <>
            <span className="text-muted-foreground">
              Acumulado: R$ {current.toFixed(2)}
            </span>
            <span className="text-muted-foreground">
              Faltam: R$ {remaining.toFixed(2)}
            </span>
          </>
        )}
      </div>
      <div className="w-full bg-muted rounded-full h-3">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-300",
            typeColors[type]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-muted-foreground text-center">
        {percentage.toFixed(1)}% completo
      </div>
    </div>
  );
}
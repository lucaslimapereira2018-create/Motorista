import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Calculator, DollarSign, Fuel, Car, Clock } from "lucide-react";

interface DailyRecordFormProps {
  onSubmit: (data: DailyRecordData) => void;
  initialData?: Partial<DailyRecordData>;
}

export interface DailyRecordData {
  actualEarnings: number;
  fuelExpenses: number;
  otherExpenses: number;
  kmDriven: number;
  hoursWorked: number;
}

export default function DailyRecordForm({ onSubmit, initialData }: DailyRecordFormProps) {
  const [formData, setFormData] = useState<DailyRecordData>({
    actualEarnings: initialData?.actualEarnings || 0,
    fuelExpenses: initialData?.fuelExpenses || 0,
    otherExpenses: initialData?.otherExpenses || 0,
    kmDriven: initialData?.kmDriven || 0,
    hoursWorked: initialData?.hoursWorked || 0,
  });

  const netEarnings = formData.actualEarnings - formData.fuelExpenses - formData.otherExpenses;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting daily record:', formData); //todo: remove mock functionality
    onSubmit(formData);
  };

  const updateField = (field: keyof DailyRecordData, value: string) => {
    const numValue = parseFloat(value) || 0;
    setFormData(prev => ({ ...prev, [field]: numValue }));
  };

  return (
    <Card data-testid="card-daily-record-form">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calculator className="h-5 w-5 mr-2" />
          Registro do Dia
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Earnings Section */}
          <div className="space-y-4">
            <h3 className="font-medium flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              Ganhos
            </h3>
            <div className="space-y-2">
              <Label htmlFor="actualEarnings">Ganho Real do Dia</Label>
              <Input
                id="actualEarnings"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.actualEarnings || ''}
                onChange={(e) => updateField('actualEarnings', e.target.value)}
                data-testid="input-actual-earnings"
              />
            </div>
          </div>

          <Separator />

          {/* Expenses Section */}
          <div className="space-y-4">
            <h3 className="font-medium flex items-center">
              <Fuel className="h-4 w-4 mr-2" />
              Gastos
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fuelExpenses">Combustível</Label>
                <Input
                  id="fuelExpenses"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.fuelExpenses || ''}
                  onChange={(e) => updateField('fuelExpenses', e.target.value)}
                  data-testid="input-fuel-expenses"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherExpenses">Outros Gastos</Label>
                <Input
                  id="otherExpenses"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.otherExpenses || ''}
                  onChange={(e) => updateField('otherExpenses', e.target.value)}
                  data-testid="input-other-expenses"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Work Metrics Section */}
          <div className="space-y-4">
            <h3 className="font-medium">Métricas de Trabalho</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kmDriven" className="flex items-center">
                  <Car className="h-4 w-4 mr-1" />
                  KM Rodados
                </Label>
                <Input
                  id="kmDriven"
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  value={formData.kmDriven || ''}
                  onChange={(e) => updateField('kmDriven', e.target.value)}
                  data-testid="input-km-driven"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hoursWorked" className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  Horas Trabalhadas
                </Label>
                <Input
                  id="hoursWorked"
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  value={formData.hoursWorked || ''}
                  onChange={(e) => updateField('hoursWorked', e.target.value)}
                  data-testid="input-hours-worked"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Summary */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Lucro Líquido:</span>
              <span 
                className={`font-bold text-lg ${netEarnings >= 0 ? 'text-green-600' : 'text-red-600'}`}
                data-testid="text-net-earnings"
              >
                R$ {netEarnings.toFixed(2)}
              </span>
            </div>
          </div>

          <Button type="submit" className="w-full" data-testid="button-submit-daily-record">
            Salvar Registro do Dia
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
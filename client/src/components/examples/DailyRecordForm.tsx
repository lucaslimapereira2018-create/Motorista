import DailyRecordForm, { type DailyRecordData } from '../DailyRecordForm';

export default function DailyRecordFormExample() {
  const handleSubmit = (data: DailyRecordData) => {
    console.log('Daily record submitted:', data);
    alert(`Registro salvo! Lucro líquido: R$ ${(data.actualEarnings - data.fuelExpenses - data.otherExpenses).toFixed(2)}`);
  };

  return (
    <div className="p-4 max-w-md">
      <DailyRecordForm 
        onSubmit={handleSubmit}
        initialData={{
          actualEarnings: 450,
          fuelExpenses: 80,
          otherExpenses: 20,
          kmDriven: 220,
          hoursWorked: 10.5,
        }}
      />
    </div>
  );
}
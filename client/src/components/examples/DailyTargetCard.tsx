import DailyTargetCard from '../DailyTargetCard';

export default function DailyTargetCardExample() {
  return (
    <div className="space-y-4 p-4">
      <DailyTargetCard 
        targetAmount={500}
        actualEarnings={320}
        kmRequired={180}
        hoursRequired={8.5}
        status="on-track"
      />
      
      <DailyTargetCard 
        targetAmount={500}
        actualEarnings={600}
        kmRequired={0}
        hoursRequired={0}
        status="ahead"
      />
      
      <DailyTargetCard 
        targetAmount={500}
        actualEarnings={200}
        kmRequired={300}
        hoursRequired={12}
        status="behind"
      />
    </div>
  );
}
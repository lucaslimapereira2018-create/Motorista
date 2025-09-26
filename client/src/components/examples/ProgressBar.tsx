import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="font-medium mb-2">Dívida Fixa (Prioridade Máxima)</h3>
        <ProgressBar 
          current={1000} 
          target={2000} 
          type="fixed-debt" 
        />
      </div>
      
      <div>
        <h3 className="font-medium mb-2">Dívida Serasa</h3>
        <ProgressBar 
          current={200} 
          target={1000} 
          type="serasa-debt" 
        />
      </div>
      
      <div>
        <h3 className="font-medium mb-2">Meta Pessoal</h3>
        <ProgressBar 
          current={150} 
          target={500} 
          type="personal-goal" 
        />
      </div>
      
      <div>
        <h3 className="font-medium mb-2">Lazer</h3>
        <ProgressBar 
          current={0} 
          target={300} 
          type="leisure" 
        />
      </div>
    </div>
  );
}
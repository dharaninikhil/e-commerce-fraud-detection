import { Badge } from './ui/badge';
import { Activity, TrendingUp } from 'lucide-react';

interface HeaderProps {
  modelAccuracy: number;
  rocAuc: number;
}

export function Header({ modelAccuracy, rocAuc }: HeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <Activity className="w-8 h-8 text-red-500" />
            </div>
            <h1 className="tracking-tight">E-Commerce Fraud Detection System</h1>
          </div>
          <p className="text-muted-foreground">
            AI-powered real-time transaction risk analysis
          </p>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <Badge variant="default" className="bg-green-500 hover:bg-green-600 flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Model Status: Active
          </Badge>
          <div className="flex gap-3 text-sm">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-muted-foreground">Accuracy:</span>
              <span>{modelAccuracy}%</span>
            </div>
            <div className="text-muted-foreground">|</div>
            <div>
              <span className="text-muted-foreground">ROC-AUC:</span>
              <span className="ml-1.5">{rocAuc}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Card, CardContent } from './ui/card';
import { 
  Activity, 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle, 
  Target, 
  Award 
} from 'lucide-react';

interface KPICardsProps {
  metrics: {
    totalTransactions: number;
    fraudulentTransactions: number;
    legitimateTransactions: number;
    fraudPercentage: number;
    avgFraudScore: number;
    modelAccuracy: number;
    f1Score: number;
  };
}

export function KPICards({ metrics }: KPICardsProps) {
  const cards = [
    {
      title: 'Total Transactions',
      value: metrics.totalTransactions.toLocaleString(),
      description: 'Analyzed in last 7 days',
      icon: Activity,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Fraudulent Detected',
      value: metrics.fraudulentTransactions.toLocaleString(),
      description: 'High-risk transactions blocked',
      icon: AlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10'
    },
    {
      title: 'Fraud Rate',
      value: `${metrics.fraudPercentage}%`,
      description: 'Of total transactions',
      icon: TrendingDown,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10'
    },
    {
      title: 'Legitimate Transactions',
      value: metrics.legitimateTransactions.toLocaleString(),
      description: 'Approved and processed',
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    },
    {
      title: 'Avg Fraud Risk Score',
      value: metrics.avgFraudScore.toFixed(3),
      description: 'Mean probability score',
      icon: Target,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Model Accuracy',
      value: `${metrics.modelAccuracy}%`,
      description: `F1-Score: ${metrics.f1Score}`,
      icon: Award,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-2">{card.title}</p>
                  <p className="text-3xl mb-1">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.description}</p>
                </div>
                <div className={`p-3 rounded-lg ${card.bgColor}`}>
                  <Icon className={`w-6 h-6 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

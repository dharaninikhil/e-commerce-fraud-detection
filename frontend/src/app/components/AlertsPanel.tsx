import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, TrendingUp, MapPin, CreditCard } from 'lucide-react';
import type { Transaction } from '../utils/mockData';

interface AlertsPanelProps {
  transactions: Transaction[];
}

export function AlertsPanel({ transactions }: AlertsPanelProps) {
  // Generate insights based on transaction data
  const highRiskToday = transactions.filter(
    t => t.prediction === 'Fraud' && 
    new Date(t.timestamp).toDateString() === new Date().toDateString()
  ).length;

  const totalFraud = transactions.filter(t => t.prediction === 'Fraud').length;
  const avgFraudPerDay = totalFraud / 7; // Last 7 days
  const isSpike = highRiskToday > avgFraudPerDay * 1.5;

  // Find most common fraud location
  const fraudLocations: { [key: string]: number } = {};
  transactions
    .filter(t => t.prediction === 'Fraud')
    .forEach(t => {
      fraudLocations[t.location] = (fraudLocations[t.location] || 0) + 1;
    });
  const topFraudLocation = Object.entries(fraudLocations).sort((a, b) => b[1] - a[1])[0];

  // Find most common fraud payment method
  const fraudPaymentMethods: { [key: string]: number } = {};
  transactions
    .filter(t => t.prediction === 'Fraud')
    .forEach(t => {
      fraudPaymentMethods[t.paymentMethod] = (fraudPaymentMethods[t.paymentMethod] || 0) + 1;
    });
  const topFraudPayment = Object.entries(fraudPaymentMethods).sort((a, b) => b[1] - a[1])[0];

  const alerts = [
    {
      type: 'critical',
      icon: AlertTriangle,
      title: 'High-Risk Transactions Detected',
      message: `${highRiskToday} fraudulent transactions detected today`,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    },
    isSpike && {
      type: 'warning',
      icon: TrendingUp,
      title: 'Unusual Fraud Activity Spike',
      message: `Fraud rate is ${((highRiskToday / avgFraudPerDay - 1) * 100).toFixed(0)}% higher than 7-day average`,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20'
    },
    topFraudLocation && {
      type: 'info',
      icon: MapPin,
      title: 'Geographic Risk Pattern',
      message: `${topFraudLocation[1]} fraud cases detected from ${topFraudLocation[0]}`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    topFraudPayment && {
      type: 'info',
      icon: CreditCard,
      title: 'Payment Method Alert',
      message: `${topFraudPayment[1]} fraud cases using ${topFraudPayment[0]}`,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    }
  ].filter(Boolean);

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Alerts & Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert: any, index) => {
            const Icon = alert.icon;
            return (
              <div 
                key={index} 
                className={`p-4 border rounded-lg ${alert.bgColor} ${alert.borderColor}`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 ${alert.color} mt-0.5`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm">{alert.title}</h4>
                      <Badge 
                        variant={alert.type === 'critical' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {alert.type.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="text-sm mb-3">Recommended Actions</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Review all high-risk transactions from the last 24 hours</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Increase monitoring for transactions from {topFraudLocation?.[0]}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Consider additional verification for {topFraudPayment?.[0]} payments</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

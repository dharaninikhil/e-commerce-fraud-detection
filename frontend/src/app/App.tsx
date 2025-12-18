import { useMemo, useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KPICards } from './components/KPICards';
import { ChartsSection } from './components/ChartsSection';
import { TransactionTable } from './components/TransactionTable';
import { PredictionPanel } from './components/PredictionPanel';
import { ModelExplanation } from './components/ModelExplanation';
import { AlertsPanel } from './components/AlertsPanel';
import { Footer } from './components/Footer';
import {
  generateTransactions,
  getKPIMetrics,
  getFraudDistributionData,
  getRiskScoreDistribution,
  getFraudOverTime,
  featureImportance
} from './utils/mockData';

import { Transaction } from './utils/mockData';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [metrics, setMetrics] = useState({
    totalTransactions: 0,
    fraudulentTransactions: 0,
    legitimateTransactions: 0,
    fraudPercentage: 0,
    avgFraudScore: 0,
    modelAccuracy: 94.2,
    f1Score: 0.91,
    rocAuc: 0.96
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/dashboard-data');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        // Convert timestamp strings to Date objects
        const processedTransactions = data.transactions.map((t: any) => ({
          ...t,
          timestamp: new Date(t.timestamp)
        }));
        setTransactions(processedTransactions);
        setMetrics(data.metrics);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Fallback to mock data
        const mockTransactions = generateTransactions(100);
        const mockMetrics = getKPIMetrics(mockTransactions);
        setTransactions(mockTransactions);
        setMetrics(mockMetrics);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Generate derived data from transactions
  const fraudDistribution = useMemo(() => getFraudDistributionData(transactions), [transactions]);
  const riskScoreDistribution = useMemo(() => getRiskScoreDistribution(transactions), [transactions]);
  const fraudOverTime = useMemo(() => getFraudOverTime(transactions), [transactions]);
  const lastPrediction = useMemo(() => transactions[0]?.timestamp || new Date(), [transactions]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-[1600px]">
        <Header 
          modelAccuracy={metrics.modelAccuracy}
          rocAuc={metrics.rocAuc}
        />

        <KPICards metrics={metrics} />

        <ChartsSection
          fraudDistribution={fraudDistribution}
          riskScoreDistribution={riskScoreDistribution}
          fraudOverTime={fraudOverTime}
        />

        <PredictionPanel />

        <TransactionTable transactions={transactions} />

        <ModelExplanation features={featureImportance} />

        <AlertsPanel transactions={transactions} />

        <Footer lastPrediction={lastPrediction} />
      </div>
    </div>
  );
}

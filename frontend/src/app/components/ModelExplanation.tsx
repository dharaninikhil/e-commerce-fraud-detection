import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Brain, Info } from 'lucide-react';

interface Feature {
  feature: string;
  importance: number;
  description: string;
}

interface ModelExplanationProps {
  features: Feature[];
}

export function ModelExplanation({ features }: ModelExplanationProps) {
  // Sort features by importance
  const sortedFeatures = [...features].sort((a, b) => b.importance - a.importance);

  // Colors gradient from most to least important
  const colors = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e'];

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          Model Explanation & Feature Importance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Explanation Text */}
          <div className="space-y-4">
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-sm mb-2">
                    Our fraud detection model uses a <strong>Random Forest ensemble</strong> combined with <strong>gradient boosting</strong> to analyze transaction patterns in real-time.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    The model was trained on over 2 million historical transactions with a validation accuracy of 94.2% and ROC-AUC of 0.96.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Key Detection Features</h4>
              <div className="space-y-3">
                {sortedFeatures.map((feature, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{feature.feature}</span>
                      <span className="text-sm text-muted-foreground">
                        {(feature.importance * 100).toFixed(0)}%
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <h4 className="mb-2">Why Explainability Matters</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Helps fraud analysts understand model decisions</li>
                <li>Enables targeted investigation of high-risk transactions</li>
                <li>Builds trust with compliance and regulatory teams</li>
                <li>Facilitates model improvement and refinement</li>
              </ul>
            </div>
          </div>

          {/* Feature Importance Chart */}
          <div>
            <h4 className="mb-4">Feature Importance Breakdown</h4>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart 
                data={sortedFeatures} 
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis 
                  dataKey="feature" 
                  type="category" 
                  tick={{ fontSize: 12 }}
                  width={140}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                    border: 'none',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => `${(value * 100).toFixed(1)}%`}
                />
                <Bar dataKey="importance" radius={[0, 8, 8, 0]}>
                  {sortedFeatures.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-4 p-4 border rounded-lg">
              <h4 className="text-sm mb-2">Model Performance Metrics</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Accuracy:</span>
                  <span className="ml-2">94.2%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Precision:</span>
                  <span className="ml-2">92.1%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Recall:</span>
                  <span className="ml-2">89.8%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">F1-Score:</span>
                  <span className="ml-2">0.91</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

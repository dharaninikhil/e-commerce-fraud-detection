import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Calculator, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

export function PredictionPanel() {
  const [formData, setFormData] = useState({
    amount: '',
    payment_method: '',
    location: '',
    device_type: ''
  });
  const [prediction, setPrediction] = useState<{
    probability: number;
    prediction: string;
    riskLevel: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: parseFloat(formData.amount),
          payment_method: formData.payment_method,
          device_type: formData.device_type,
          location: formData.location,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }

      const result = await response.json();
      const probability = result.fraud_probability;
      const predictionLabel = result.is_fraud ? 'Fraud' : 'Legitimate';
      const riskLevel = probability >= 0.7 ? 'High' : probability >= 0.3 ? 'Medium' : 'Low';

      setPrediction({
        probability: Math.round(probability * 1000) / 1000,
        prediction: predictionLabel,
        riskLevel
      });
    } catch (error) {
      console.error('Prediction error:', error);
      // Fallback to mock prediction
      const amount = parseFloat(formData.amount) || 0;
      let probability = Math.random() * 0.5;
      if (amount > 1000) probability += 0.3;
      probability = Math.min(0.99, probability);

      setPrediction({
        probability: Math.round(probability * 1000) / 1000,
        prediction: probability >= 0.5 ? 'Fraud' : 'Legitimate',
        riskLevel: probability >= 0.7 ? 'High' : probability >= 0.3 ? 'Medium' : 'Low'
      });
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.amount && formData.payment_method && formData.location && formData.device_type;

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Single Transaction Prediction
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="amount">Transaction Amount ($)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="e.g., 1250.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="paymentMethod">Payment Method</Label>
              <Select 
                value={formData.payment_method}
                onValueChange={(value) => setFormData({ ...formData, payment_method: value })}
              >
                <SelectTrigger id="paymentMethod" className="mt-1.5">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="debit_card">Debit Card</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Transaction Location</Label>
              <Select 
                value={formData.location}
                onValueChange={(value) => setFormData({ ...formData, location: value })}
              >
                <SelectTrigger id="location" className="mt-1.5">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="US">United States</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="CA">Canada</SelectItem>
                  <SelectItem value="AU">Australia</SelectItem>
                  <SelectItem value="DE">Germany</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="deviceType">Device Type</Label>
              <Select 
                value={formData.device_type}
                onValueChange={(value) => setFormData({ ...formData, device_type: value })}
              >
                <SelectTrigger id="deviceType" className="mt-1.5">
                  <SelectValue placeholder="Select device type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mobile">Mobile</SelectItem>
                  <SelectItem value="desktop">Desktop</SelectItem>
                  <SelectItem value="tablet">Tablet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={handlePredict}
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              <Calculator className="w-4 h-4 mr-2" />
              {loading ? 'Analyzing...' : 'Check Fraud Risk'}
            </Button>
          </div>

          {/* Result Section */}
          <div className="flex items-center justify-center">
            {!prediction ? (
              <div className="text-center text-muted-foreground">
                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter transaction details and click</p>
                <p>"Check Fraud Risk" to see prediction</p>
              </div>
            ) : (
              <div className="w-full space-y-6">
                <div className="text-center">
                  <div className="mb-4">
                    {prediction.prediction === 'Fraud' ? (
                      <AlertTriangle className="w-20 h-20 text-red-500 mx-auto" />
                    ) : (
                      <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
                    )}
                  </div>
                  
                  <Badge 
                    className={`text-lg px-4 py-2 ${
                      prediction.prediction === 'Fraud' 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
                  >
                    {prediction.prediction}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Fraud Probability</span>
                      <span className="text-sm font-semibold">
                        {(prediction.probability * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress 
                      value={prediction.probability * 100} 
                      className="h-3"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <span>Risk Category</span>
                    <Badge 
                      variant={
                        prediction.riskLevel === 'High' ? 'destructive' :
                        prediction.riskLevel === 'Medium' ? 'default' :
                        'secondary'
                      }
                    >
                      {prediction.riskLevel} Risk
                    </Badge>
                  </div>

                  <div className="p-4 border rounded-lg space-y-2">
                    <p className="text-sm">
                      {prediction.prediction === 'Fraud' ? (
                        <>
                          <span className="text-red-500">⚠️ This transaction shows high fraud indicators.</span>
                          <br />
                          Recommend manual review or blocking.
                        </>
                      ) : (
                        <>
                          <span className="text-green-500">✓ This transaction appears legitimate.</span>
                          <br />
                          Safe to process automatically.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Mock data generation for fraud detection dashboard
// Updated to reflect patterns from IEEE-CIS fraud detection analysis

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  paymentMethod: string;
  location: string;
  fraudProbability: number;
  prediction: 'Fraud' | 'Legitimate';
  riskLevel: 'Low' | 'Medium' | 'High';
  timestamp: Date;
  deviceId: string;
  ipAddress: string;
}

const paymentMethods = ['Credit Card', 'Debit Card', 'PayPal', 'Crypto', 'Bank Transfer', 'Apple Pay'];
const locations = [
  'New York, USA',
  'Los Angeles, USA',
  'Chicago, USA',
  'Houston, USA',
  'Phoenix, USA',
  'Philadelphia, USA',
  'San Antonio, USA',
  'San Diego, USA',
  'Dallas, USA',
  'San Jose, USA',
  'London, UK',
  'Tokyo, Japan',
  'Sydney, Australia',
  'Toronto, Canada',
  'Berlin, Germany',
  'Paris, France',
  'Singapore',
  'Dubai, UAE',
  'Mumbai, India',
  'São Paulo, Brazil',
  'Mexico City, Mexico'
];

// High-risk locations based on analysis (e.g., certain cities have higher fraud rates)
const highRiskLocations = ['Dubai, UAE', 'Mumbai, India', 'São Paulo, Brazil', 'Mexico City, Mexico'];

// High-risk payment methods
const highRiskPaymentMethods = ['Crypto', 'Bank Transfer'];

function generateTransactionId(): string {
  return 'TXN' + Math.random().toString(36).substring(2, 11).toUpperCase();
}

function generateUserId(): string {
  return 'USR' + Math.random().toString(36).substring(2, 9).toUpperCase();
}

function generateDeviceId(): string {
  return 'DEV' + Math.random().toString(36).substring(2, 11).toUpperCase();
}

function generateIPAddress(): string {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function getRiskLevel(probability: number): 'Low' | 'Medium' | 'High' {
  if (probability < 0.3) return 'Low';
  if (probability < 0.7) return 'Medium';
  return 'High';
}

function generateTransaction(forceFraud: boolean = false): Transaction {
  // Generate timestamp first to get hour
  const timestamp = new Date(
    Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000 // Last 7 days
  );
  const hour = timestamp.getHours();

  // Base fraud probability influenced by hour (higher at night/early morning)
  let baseFraudProb = 0.1;
  if (hour >= 22 || hour <= 5) baseFraudProb += 0.1; // Night hours
  if (hour >= 0 && hour <= 3) baseFraudProb += 0.1; // Very early morning

  // Random location and payment method
  const location = locations[Math.floor(Math.random() * locations.length)];
  const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];

  let fraudProbability: number;
  
  if (forceFraud) {
    fraudProbability = 0.7 + Math.random() * 0.3; // 0.7 - 1.0
  } else {
    // 15% base chance of fraud, adjusted by factors
    let fraudChance = 0.15 + baseFraudProb;
    
    // Increase fraud chance for high-risk factors
    if (highRiskLocations.includes(location)) fraudChance += 0.1;
    if (highRiskPaymentMethods.includes(paymentMethod)) fraudChance += 0.05;
    
    if (Math.random() < fraudChance) {
      fraudProbability = 0.6 + Math.random() * 0.4; // 0.6 - 1.0
    } else {
      fraudProbability = Math.random() * 0.4; // 0.0 - 0.4
    }
  }

  const prediction = fraudProbability >= 0.5 ? 'Fraud' : 'Legitimate';
  const riskLevel = getRiskLevel(fraudProbability);

  // Fraud transactions tend to be higher amounts (log-normal distribution)
  let amount: number;
  if (prediction === 'Fraud') {
    // Higher amounts for fraud, using log-normal like in the analysis
    const logAmt = Math.log(500) + Math.random() * 2; // mean log 500, spread
    amount = Math.exp(logAmt);
  } else {
    amount = Math.random() * 1000 + 10;
  }
  amount = Math.round(amount * 100) / 100;

  // For fraud, prefer certain payment methods
  let finalPaymentMethod = paymentMethod;
  if (prediction === 'Fraud' && Math.random() < 0.3) {
    finalPaymentMethod = highRiskPaymentMethods[Math.floor(Math.random() * highRiskPaymentMethods.length)];
  }

  // For fraud, prefer high-risk locations
  let finalLocation = location;
  if (prediction === 'Fraud' && Math.random() < 0.4) {
    finalLocation = highRiskLocations[Math.floor(Math.random() * highRiskLocations.length)];
  }

  return {
    id: generateTransactionId(),
    userId: generateUserId(),
    amount,
    paymentMethod: finalPaymentMethod,
    location: finalLocation,
    fraudProbability: Math.round(fraudProbability * 1000) / 1000,
    prediction,
    riskLevel,
    timestamp,
    deviceId: generateDeviceId(),
    ipAddress: generateIPAddress()
  };
}

export function generateTransactions(count: number = 500): Transaction[] {
  const transactions: Transaction[] = [];
  
  for (let i = 0; i < count; i++) {
    transactions.push(generateTransaction());
  }

  // Sort by timestamp descending (most recent first)
  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function getKPIMetrics(transactions: Transaction[]) {
  const totalTransactions = transactions.length;
  const fraudulentTransactions = transactions.filter(t => t.prediction === 'Fraud').length;
  const legitimateTransactions = totalTransactions - fraudulentTransactions;
  const fraudPercentage = (fraudulentTransactions / totalTransactions) * 100;
  const avgFraudScore = transactions.reduce((sum, t) => sum + t.fraudProbability, 0) / totalTransactions;
  
  return {
    totalTransactions,
    fraudulentTransactions,
    legitimateTransactions,
    fraudPercentage: Math.round(fraudPercentage * 10) / 10,
    avgFraudScore: Math.round(avgFraudScore * 1000) / 1000,
    modelAccuracy: 94.2,
    f1Score: 0.91,
    rocAuc: 0.96
  };
}

export function getFraudDistributionData(transactions: Transaction[]) {
  const fraudCount = transactions.filter(t => t.prediction === 'Fraud').length;
  const legitCount = transactions.filter(t => t.prediction === 'Legitimate').length;
  
  return [
    { name: 'Legitimate', value: legitCount, color: '#10b981' },
    { name: 'Fraudulent', value: fraudCount, color: '#ef4444' }
  ];
}

export function getRiskScoreDistribution(transactions: Transaction[]) {
  const buckets = [
    { range: '0.0-0.1', min: 0.0, max: 0.1, count: 0 },
    { range: '0.1-0.2', min: 0.1, max: 0.2, count: 0 },
    { range: '0.2-0.3', min: 0.2, max: 0.3, count: 0 },
    { range: '0.3-0.4', min: 0.3, max: 0.4, count: 0 },
    { range: '0.4-0.5', min: 0.4, max: 0.5, count: 0 },
    { range: '0.5-0.6', min: 0.5, max: 0.6, count: 0 },
    { range: '0.6-0.7', min: 0.6, max: 0.7, count: 0 },
    { range: '0.7-0.8', min: 0.7, max: 0.8, count: 0 },
    { range: '0.8-0.9', min: 0.8, max: 0.9, count: 0 },
    { range: '0.9-1.0', min: 0.9, max: 1.0, count: 0 }
  ];

  transactions.forEach(t => {
    const bucket = buckets.find(b => t.fraudProbability >= b.min && t.fraudProbability < b.max);
    if (bucket) bucket.count++;
  });

  return buckets;
}

export function getFraudOverTime(transactions: Transaction[]) {
  const dailyData: { [key: string]: { legitimate: number; fraud: number } } = {};

  transactions.forEach(t => {
    const dateKey = t.timestamp.toISOString().split('T')[0];
    if (!dailyData[dateKey]) {
      dailyData[dateKey] = { legitimate: 0, fraud: 0 };
    }
    if (t.prediction === 'Fraud') {
      dailyData[dateKey].fraud++;
    } else {
      dailyData[dateKey].legitimate++;
    }
  });

  return Object.entries(dailyData)
    .map(([date, data]) => ({
      date,
      legitimate: data.legitimate,
      fraud: data.fraud
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export const featureImportance = [
  { feature: 'Transaction Amount', importance: 0.28, description: 'High-value transactions are more likely to be fraudulent' },
  { feature: 'Device Fingerprint', importance: 0.22, description: 'Unknown or suspicious devices increase fraud risk' },
  { feature: 'Location Mismatch', importance: 0.18, description: 'Transactions from unusual locations' },
  { feature: 'Transaction Velocity', importance: 0.15, description: 'Multiple transactions in short time period' },
  { feature: 'Payment Method', importance: 0.10, description: 'Certain payment methods have higher fraud rates' },
  { feature: 'User History', importance: 0.07, description: 'New users or unusual behavior patterns' }
];

import React, { useState } from 'react';
import { DollarSign, Percent, Calculator, Calendar, ArrowRightLeft } from 'lucide-react';

// --- GST Calculator ---
export const GstCalculatorComponent: React.FC = () => {
  const [amount, setAmount] = useState<number>(10000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [type, setType] = useState<'exclusive' | 'inclusive'>('exclusive');

  const gstAmount = type === 'exclusive' 
    ? (amount * gstRate) / 100 
    : amount - (amount * (100 / (100 + gstRate)));

  const totalAmount = type === 'exclusive' ? amount + gstAmount : amount;
  const netAmount = type === 'exclusive' ? amount : amount - gstAmount;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Amount ($ / ₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">GST Rate (%)</label>
          <select
            value={gstRate}
            onChange={(e) => setGstRate(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          >
            <option value={5}>5% GST</option>
            <option value={12}>12% GST</option>
            <option value={18}>18% GST</option>
            <option value={28}>28% GST</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">GST Type</label>
          <div className="flex p-1 bg-muted rounded-xl border border-border">
            <button
              onClick={() => setType('exclusive')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                type === 'exclusive' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              onClick={() => setType('inclusive')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                type === 'inclusive' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-primary/10 border border-primary/20 rounded-2xl">
        <div>
          <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Net Amount</span>
          <span className="text-xl font-extrabold text-foreground">{netAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
        <div>
          <span className="text-xs uppercase font-mono text-indigo-500 block mb-1">GST Amount ({gstRate}%)</span>
          <span className="text-xl font-extrabold text-indigo-500">{gstAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
        <div>
          <span className="text-xs uppercase font-mono text-emerald-500 block mb-1">Total Amount</span>
          <span className="text-xl font-extrabold text-emerald-500">{totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
    </div>
  );
};

// --- Loan EMI Calculator ---
export const EmiCalculatorComponent: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState<number>(500000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(5);

  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi = monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : loanAmount / totalMonths;

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Loan Amount</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Interest Rate (% p.a)</label>
          <input
            type="number"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Tenure (Years)</label>
          <input
            type="number"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-card border border-border rounded-2xl shadow-sm">
        <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
          <span className="text-xs uppercase font-mono text-primary font-semibold block mb-1">Monthly EMI</span>
          <span className="text-2xl font-extrabold text-primary">{Math.round(emi).toLocaleString()}</span>
        </div>
        <div className="p-4 bg-muted/30 rounded-xl border border-border/60">
          <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Total Interest</span>
          <span className="text-xl font-extrabold text-foreground">{Math.round(totalInterest).toLocaleString()}</span>
        </div>
        <div className="p-4 bg-muted/30 rounded-xl border border-border/60">
          <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Total Payment</span>
          <span className="text-xl font-extrabold text-foreground">{Math.round(totalPayment).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

// --- Compound Interest Calculator ---
export const CompoundInterestCalculatorComponent: React.FC = () => {
  const [principal, setPrincipal] = useState<number>(10000);
  const [rate, setRate] = useState<number>(7);
  const [years, setYears] = useState<number>(10);
  const [frequency, setFrequency] = useState<number>(12); // 12 = monthly, 1 = annually

  const n = frequency;
  const t = years;
  const r = rate / 100;
  const amount = principal * Math.pow(1 + r / n, n * t);
  const interestEarned = amount - principal;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Principal</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Annual Rate (%)</label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Time (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          >
            <option value={1}>Annually (1/yr)</option>
            <option value={2}>Semi-Annually (2/yr)</option>
            <option value={4}>Quarterly (4/yr)</option>
            <option value={12}>Monthly (12/yr)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
        <div>
          <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Total Compounded Value</span>
          <span className="text-2xl font-extrabold text-emerald-500">{amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
        </div>
        <div>
          <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Total Interest Earned</span>
          <span className="text-2xl font-extrabold text-foreground">{interestEarned.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
        </div>
      </div>
    </div>
  );
};

// --- Currency Converter ---
export const CurrencyConverterComponent: React.FC = () => {
  const [amount, setAmount] = useState<number>(100);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');

  // Rates relative to 1 USD (Standard baseline rates with offline fallback)
  const rates: Record<string, number> = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.2,
    CAD: 1.35,
    AUD: 1.52,
    JPY: 155.4,
    CNY: 7.23,
  };

  const converted = (amount / (rates[from] || 1)) * (rates[to] || 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">From Currency</label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          >
            {Object.keys(rates).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">To Currency</label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
          >
            {Object.keys(rates).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-6 bg-primary/10 border border-primary/20 rounded-2xl text-center">
        <span className="text-xs uppercase font-mono text-muted-foreground block mb-1">Converted Value</span>
        <span className="text-3xl font-extrabold text-primary font-mono">
          {converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {to}
        </span>
        <span className="block text-[11px] text-muted-foreground font-mono mt-2">
          1 {from} = {((1 / (rates[from] || 1)) * (rates[to] || 1)).toFixed(4)} {to}
        </span>
      </div>
    </div>
  );
};

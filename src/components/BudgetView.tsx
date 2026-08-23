/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, LanguageCode } from '../utils/translation';
import { Expense } from '../types';
import { Wallet, Plus, Trash2, ArrowUpRight, ArrowDownRight, Tag, Percent, Sparkles, CheckCircle } from 'lucide-react';
import Utilities from './Utilities';

interface BudgetViewProps {
  lang: LanguageCode;
  selectedDestination?: string;
}

export default function BudgetView({ lang, selectedDestination }: BudgetViewProps) {
  const t = translations[lang] || translations.en;

  // Budget states
  const [totalBudget, setTotalBudget] = useState<number>(3000);
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', category: 'Flights', amount: 850, description: 'Roundtrip flight ticket', date: '2026-08-10' },
    { id: '2', category: 'Hotels', amount: 1100, description: 'Boutique hotel stay', date: '2026-08-10' },
    { id: '3', category: 'Food', amount: 320, description: 'Dinners & street food', date: '2026-08-11' },
    { id: '4', category: 'Activities', amount: 250, description: 'Museum entries & guides', date: '2026-08-12' },
  ]);

  // Form inputs for new expense
  const [expenseAmount, setExpenseAmount] = useState<string>('');
  const [expenseCategory, setExpenseCategory] = useState<Expense['category']>('Food');
  const [expenseDesc, setExpenseDesc] = useState<string>('');

  // Sliced budget divisions (sliders for target planning)
  const [flightsTarget, setFlightsTarget] = useState<number>(900);
  const [hotelsTarget, setHotelsTarget] = useState<number>(1200);
  const [foodTarget, setFoodTarget] = useState<number>(500);
  const [activitiesTarget, setActivitiesTarget] = useState<number>(400);

  // Math Calculations
  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  const remaining = useMemo(() => {
    return totalBudget - totalSpent;
  }, [totalBudget, totalSpent]);

  const spendPercentage = useMemo(() => {
    if (totalBudget <= 0) return 100;
    const pct = (totalSpent / totalBudget) * 100;
    return parseFloat(pct.toFixed(0));
  }, [totalBudget, totalSpent]);

  const categoryExpenses = useMemo(() => {
    const sums: Record<string, number> = { Flights: 0, Hotels: 0, Food: 0, Transport: 0, Shopping: 0, Activities: 0, Visa: 0, Insurance: 0, Emergency: 0, Miscellaneous: 0 };
    expenses.forEach((e) => {
      if (sums[e.category] !== undefined) {
        sums[e.category] += e.amount;
      }
    });
    return sums;
  }, [expenses]);

  const addExpenseItem = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(expenseAmount);
    if (!parsedAmount || parsedAmount <= 0 || !expenseDesc.trim()) return;

    const newExpense: Expense = {
      id: Math.random().toString(),
      category: expenseCategory,
      amount: parsedAmount,
      description: expenseDesc.trim(),
      date: new Date().toISOString().split('T')[0],
    };

    setExpenses([...expenses, newExpense]);
    setExpenseAmount('');
    setExpenseDesc('');
  };

  const deleteExpenseItem = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // Determine indicator color based on spent thresholds
  const indicatorColor = spendPercentage >= 90 ? 'bg-rose-500' : spendPercentage >= 70 ? 'bg-amber-400' : 'bg-emerald-500';
  const indicatorTextColor = spendPercentage >= 90 ? 'text-rose-500' : spendPercentage >= 70 ? 'text-amber-500' : 'text-emerald-500';

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 w-full flex flex-col gap-10">
      
      {/* Editorial Title Block */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Financial tracker</span>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
          {t.budgetCalculator}
        </h2>
        <p className="text-xs text-gray-500 mt-1 max-w-lg dark:text-gray-400">
          Set baseline allocations, log custom expenses, monitor your balance, and leverage our currency exchange widgets.
        </p>
      </div>

      {/* Main Budget Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Hand: Sliders & Allocation Gauges */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Base Budget Setter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white mb-4">Baseline Allocation</h3>
            
            <div className="flex flex-col gap-4 text-xs font-semibold">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Trip Budget limit (USD)</span>
                  <span className="text-sm font-bold text-slate-950 dark:text-white">${totalBudget}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              {/* Progress Tracker Meter */}
              <div className="border-t border-slate-100 pt-4 mt-2 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-400">Spent Percentage:</span>
                  <span className={indicatorTextColor}>{spendPercentage}%</span>
                </div>
                {/* Horizontal bar */}
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
                  <div 
                    className={`h-full transition-all duration-500 ${indicatorColor}`} 
                    style={{ width: `${Math.min(spendPercentage, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>$0 USD</span>
                  <span>Max limit (${totalBudget})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Allocation Slices */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white mb-4">Target Allocations</h3>
            
            <div className="flex flex-col gap-4 text-xs font-semibold text-slate-500 leading-none">
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Flights Target:</span>
                  <span className="text-slate-950 dark:text-white">${flightsTarget}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="4000"
                  step="100"
                  value={flightsTarget}
                  onChange={(e) => setFlightsTarget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Hotels Target:</span>
                  <span className="text-slate-950 dark:text-white">${hotelsTarget}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="6000"
                  step="100"
                  value={hotelsTarget}
                  onChange={(e) => setHotelsTarget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Dining & Food:</span>
                  <span className="text-slate-950 dark:text-white">${foodTarget}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={foodTarget}
                  onChange={(e) => setFoodTarget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Activities Target:</span>
                  <span className="text-slate-950 dark:text-white">${activitiesTarget}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={activitiesTarget}
                  onChange={(e) => setActivitiesTarget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="border-t border-slate-100 pt-3 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                Sum Target: ${flightsTarget + hotelsTarget + foodTarget + activitiesTarget}
              </div>

            </div>
          </div>

        </div>

        {/* Right Hand: Active Expense Logger List */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Bento summary stat boxes */}
          <div className="grid grid-cols-3 gap-4">
            
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Total Budget</span>
                <span className="block text-base font-bold text-slate-950 mt-1 dark:text-white">${totalBudget}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Wallet className="h-4.5 w-4.5" />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Actual spent</span>
                <span className="block text-base font-bold text-rose-500 mt-1">${totalSpent}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400">
                <ArrowUpRight className="h-4.5 w-4.5" />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Remaining</span>
                <span className={`block text-base font-bold mt-1 ${remaining < 0 ? 'text-rose-500 font-black animate-pulse' : 'text-emerald-500'}`}>
                  ${remaining}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
                <ArrowDownRight className="h-4.5 w-4.5" />
              </div>
            </div>

          </div>

          {/* Form to log dynamic expense */}
          <form onSubmit={addExpenseItem} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white">
              <Plus className="h-4.5 w-4.5 text-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wide">Record Expense Transaction</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end text-xs font-semibold">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-400">Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Traditional Ramen lunch in Kyoto"
                  value={expenseDesc}
                  onChange={(e) => setExpenseDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Category</label>
                <select
                  value={expenseCategory}
                  onChange={(e) => setExpenseCategory(e.target.value as Expense['category'])}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-2 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                >
                  <option value="Flights">Flights</option>
                  <option value="Hotels">Hotels</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Activities">Activities</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Miscellaneous">Miscellaneous</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Cost (USD)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="e.g. 45"
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 font-bold transition-all shadow-sm cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Table list of Expenses */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Transaction Register</span>
              <span className="text-[10px] font-bold text-slate-400">{expenses.length} Entries</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-medium text-gray-500">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 uppercase text-[10px] font-bold tracking-wider text-gray-400">
                    <th className="py-3 px-5">Description</th>
                    <th className="py-3 px-5">Category</th>
                    <th className="py-3 px-5">Date</th>
                    <th className="py-3 px-5 text-right">Cost (USD)</th>
                    <th className="py-3 px-5 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800 text-semibold text-gray-700 dark:text-gray-300">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/40">
                      <td className="py-3.5 px-5 font-semibold text-gray-900 dark:text-white">{exp.description}</td>
                      <td className="py-3.5 px-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-bold dark:bg-gray-800">
                          <Tag className="h-3 w-3 text-gray-400" />
                          <span>{exp.category}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-gray-400 font-mono text-[11px]">{exp.date}</td>
                      <td className="py-3.5 px-5 text-right font-bold text-gray-950 dark:text-white">${exp.amount}</td>
                      <td className="py-3.5 px-5 text-center">
                        <button
                          onClick={() => deleteExpenseItem(exp.id)}
                          className="text-gray-300 hover:text-rose-500 p-1.5 transition-colors"
                          title="Delete expense"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {expenses.length === 0 && (
              <div className="text-center py-10 font-bold text-gray-300 italic">No transactions logged yet.</div>
            )}
          </div>

        </div>

      </div>

      {/* Embedded converters at bottom */}
      <div className="border-t border-gray-100 pt-10 dark:border-gray-800">
        <h3 className="font-sans text-xs uppercase font-bold tracking-wider text-gray-400 mb-6">Essential Travel Converters</h3>
        <Utilities lang={lang} selectedDestination={selectedDestination} />
      </div>

    </div>
  );
}

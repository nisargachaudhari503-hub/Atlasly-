/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { translations, LanguageCode } from '../utils/translation';
import { DollarSign, Clock, Scaling, ArrowRightLeft } from 'lucide-react';

interface UtilitiesProps {
  lang: LanguageCode;
  selectedDestination?: string;
}

export default function Utilities({ lang, selectedDestination }: UtilitiesProps) {
  const t = translations[lang] || translations.en;

  // Currency Converter State
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  const [convertedValue, setConvertedValue] = useState<number>(0);

  // Unit Converter State
  const [unitValue, setUnitValue] = useState<number>(10);
  const [conversionType, setConversionType] = useState<'km-miles' | 'c-f' | 'kg-lbs'>('km-miles');
  const [unitResult, setUnitResult] = useState<number>(0);

  // Time Zone State
  const [currentTime, setCurrentTime] = useState<string>('');
  const [targetTime, setTargetTime] = useState<string>('');
  const [selectedTimeZone, setSelectedTimeZone] = useState<string>('Asia/Tokyo');

  const exchangeRates: Record<string, number> = {
    USD: 1.0,
    EUR: 0.92,
    JPY: 156.4,
    IDR: 16250,
    ZAR: 18.2,
    ISK: 139.5,
    AED: 3.67,
    INR: 83.5,
    AUD: 1.52,
    GBP: 0.79,
  };

  const timeZones = [
    { name: 'Kyoto (JST)', zone: 'Asia/Tokyo', flag: '🇯🇵' },
    { name: 'New York (EDT/EST)', zone: 'America/New_York', flag: '🇺🇸' },
    { name: 'Dubai (GST)', zone: 'Asia/Dubai', flag: '🇦🇪' },
    { name: 'Santorini / Athens (EEST)', zone: 'Europe/Athens', flag: '🇬🇷' },
    { name: 'Barcelona (CEST)', zone: 'Europe/Madrid', flag: '🇪🇸' },
    { name: 'Kashmir (IST)', zone: 'Asia/Kolkata', flag: '🇮🇳' },
    { name: 'Sydney (AEST/AEDT)', zone: 'Australia/Sydney', flag: '🇦🇺' },
    { name: 'Amalfi Coast (CET)', zone: 'Europe/Rome', flag: '🇮🇹' },
    { name: 'Paris (CET)', zone: 'Europe/Paris', flag: '🇫🇷' },
    { name: 'Cape Town (SAST)', zone: 'Africa/Johannesburg', flag: '🇿🇦' },
    { name: 'Bali (WITA)', zone: 'Asia/Makassar', flag: '🇮🇩' },
    { name: 'Reykjavik (GMT)', zone: 'Atlantic/Reykjavik', flag: '🇮🇸' },
  ];

  // Currency conversion logic
  useEffect(() => {
    const fromRate = exchangeRates[fromCurrency] || 1;
    const toRate = exchangeRates[toCurrency] || 1;
    // convert amount to USD first, then convert to target
    const amountInUSD = amount / fromRate;
    const result = amountInUSD * toRate;
    setConvertedValue(parseFloat(result.toFixed(2)));
  }, [amount, fromCurrency, toCurrency]);

  // Unit conversion logic
  useEffect(() => {
    let result = 0;
    if (conversionType === 'km-miles') {
      result = unitValue * 0.621371; // km to miles
    } else if (conversionType === 'c-f') {
      result = (unitValue * 9/5) + 32; // Celsius to Fahrenheit
    } else if (conversionType === 'kg-lbs') {
      result = unitValue * 2.20462; // kg to lbs
    }
    setUnitResult(parseFloat(result.toFixed(1)));
  }, [unitValue, conversionType]);

  // Time zone ticking logic
  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString(lang === 'ar' ? 'ar-SA' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
      
      try {
        const targetStr = now.toLocaleTimeString(lang === 'ar' ? 'ar-SA' : 'en-US', {
          timeZone: selectedTimeZone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        setTargetTime(targetStr);
      } catch (e) {
        setTargetTime(now.toLocaleTimeString());
      }
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, [selectedTimeZone, lang]);

  // Auto select time zone based on active destination if available
  useEffect(() => {
    if (selectedDestination) {
      const nameLower = selectedDestination.toLowerCase();
      if (nameLower.includes('kyoto') || nameLower.includes('japan')) {
        setSelectedTimeZone('Asia/Tokyo');
      } else if (nameLower.includes('amalfi') || nameLower.includes('italy') || nameLower.includes('positano')) {
        setSelectedTimeZone('Europe/Rome');
      } else if (nameLower.includes('reykjavik') || nameLower.includes('iceland')) {
        setSelectedTimeZone('Atlantic/Reykjavik');
      } else if (nameLower.includes('paris') || nameLower.includes('france')) {
        setSelectedTimeZone('Europe/Paris');
      } else if (nameLower.includes('cape') || nameLower.includes('south africa')) {
        setSelectedTimeZone('Africa/Johannesburg');
      } else if (nameLower.includes('bali') || nameLower.includes('indonesia')) {
        setSelectedTimeZone('Asia/Makassar');
      } else if (nameLower.includes('new york') || nameLower.includes('nyc') || nameLower.includes('usa')) {
        setSelectedTimeZone('America/New_York');
      } else if (nameLower.includes('dubai') || nameLower.includes('uae')) {
        setSelectedTimeZone('Asia/Dubai');
      } else if (nameLower.includes('santorini') || nameLower.includes('greece') || nameLower.includes('oia')) {
        setSelectedTimeZone('Europe/Athens');
      } else if (nameLower.includes('barcelona') || nameLower.includes('spain')) {
        setSelectedTimeZone('Europe/Madrid');
      } else if (nameLower.includes('kashmir') || nameLower.includes('jammu') || nameLower.includes('india') || nameLower.includes('srinagar')) {
        setSelectedTimeZone('Asia/Kolkata');
      } else if (nameLower.includes('sydney') || nameLower.includes('australia')) {
        setSelectedTimeZone('Australia/Sydney');
      }
    }
  }, [selectedDestination]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      
      {/* 1. Currency Converter Bento */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 transition-colors">
        <div className="flex items-center gap-3 mb-4 text-gray-900 dark:text-white">
          <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold tracking-tight">Currency Exchange</h4>
            <p className="text-[11px] text-gray-400">Live conversion rates</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold outline-none focus:border-gray-900 dark:border-gray-800 dark:bg-gray-900/40 dark:text-white dark:focus:border-white"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs font-bold outline-none dark:border-gray-800 dark:bg-gray-900 dark:text-white"
            >
              {Object.keys(exchangeRates).map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-center py-1">
            <ArrowRightLeft className="h-4 w-4 text-gray-300 dark:text-gray-600 rotate-90 md:rotate-0" />
          </div>

          <div className="flex gap-2">
            <div className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-bold text-gray-900 dark:border-gray-800 dark:bg-gray-900/20 dark:text-white">
              <span>{convertedValue}</span>
            </div>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs font-bold outline-none dark:border-gray-800 dark:bg-gray-900 dark:text-white"
            >
              {Object.keys(exchangeRates).map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. Unit Converter Bento */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 transition-colors">
        <div className="flex items-center gap-3 mb-4 text-gray-900 dark:text-white">
          <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <Scaling className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold tracking-tight">Metric & Imperial</h4>
            <p className="text-[11px] text-gray-400">Convert speeds & temperatures</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
            <button
              onClick={() => { setConversionType('km-miles'); setUnitValue(10); }}
              className={`flex-1 rounded-md py-1.5 text-center text-[11px] font-semibold transition-all ${
                conversionType === 'km-miles' ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'
              }`}
            >
              km ⇆ miles
            </button>
            <button
              onClick={() => { setConversionType('c-f'); setUnitValue(25); }}
              className={`flex-1 rounded-md py-1.5 text-center text-[11px] font-semibold transition-all ${
                conversionType === 'c-f' ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'
              }`}
            >
              °C ⇆ °F
            </button>
            <button
              onClick={() => { setConversionType('kg-lbs'); setUnitValue(20); }}
              className={`flex-1 rounded-md py-1.5 text-center text-[11px] font-semibold transition-all ${
                conversionType === 'kg-lbs' ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'
              }`}
            >
              kg ⇆ lbs
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 items-center">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">Input</label>
              <input
                type="number"
                value={unitValue}
                onChange={(e) => setUnitValue(Number(e.target.value))}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold outline-none focus:border-gray-900 dark:border-gray-800 dark:bg-gray-900/40 dark:text-white"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">Result</label>
              <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-bold text-gray-900 dark:border-gray-800 dark:bg-gray-900/20 dark:text-white h-9 flex items-center">
                {unitResult} {conversionType === 'km-miles' ? 'miles' : conversionType === 'c-f' ? '°F' : 'lbs'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Time Zone Converter Bento */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 text-gray-900 dark:text-white">
            <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-sans text-sm font-bold tracking-tight">World Clocks</h4>
              <p className="text-[11px] text-gray-400">Compare home ⇆ travel time</p>
            </div>
          </div>

          <select
            value={selectedTimeZone}
            onChange={(e) => setSelectedTimeZone(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-[10px] font-bold outline-none dark:border-gray-800 dark:bg-gray-900 dark:text-white"
          >
            {timeZones.map((tz) => (
              <option key={tz.zone} value={tz.zone}>{tz.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-3.5 pt-1">
          {/* Home clock */}
          <div className="flex items-center justify-between rounded-xl bg-gray-50 p-2.5 dark:bg-gray-900/50">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-500">Home Time</span>
            </div>
            <span className="font-mono text-xs font-bold text-gray-900 dark:text-white">{currentTime}</span>
          </div>

          {/* Travel clock */}
          <div className="flex items-center justify-between rounded-xl bg-gray-900 p-2.5 text-white dark:bg-white dark:text-gray-950">
            <div className="flex items-center gap-2">
              <span>{timeZones.find(t => t.zone === selectedTimeZone)?.flag}</span>
              <span className="text-xs font-bold">{timeZones.find(t => t.zone === selectedTimeZone)?.name.split(' ')[0]}</span>
            </div>
            <span className="font-mono text-xs font-bold">{targetTime}</span>
          </div>
        </div>
      </div>

    </div>
  );
}

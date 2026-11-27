'use client';
import { useEffect, useState } from 'react';

interface StockQuote {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  percentChange: number;
  tag: string;
  isIndex?: boolean;
}

const SAMPLE_STOCKS: StockQuote[] = [
  { id: 'tatasteel', symbol: 'TATASTEEL', name: 'Tata Steel Ltd', price: 148.65, change: 2.15, percentChange: 1.47, tag: 'BSE' },
  { id: 'nsdl', symbol: 'NSDL', name: 'National Securities Depository', price: 890.0, change: 14.5, percentChange: 1.66, tag: 'BSE' },
  { id: 'apollo', symbol: 'APOLLOHOSP', name: 'Apollo Hospitals Enterprise', price: 7120.4, change: -45.6, percentChange: -0.64, tag: 'BSE' },
  { id: 'reliance', symbol: 'RELIANCE', name: 'Reliance Industries', price: 1274.5, change: 12.3, percentChange: 0.97, tag: 'BSE' },
  { id: 'mm', symbol: 'M&M', name: 'Mahindra & Mahindra', price: 2985.2, change: 38.4, percentChange: 1.3, tag: 'BSE' },
  { id: 'sbin', symbol: 'SBIN', name: 'State Bank of India', price: 824.15, change: 9.25, percentChange: 1.13, tag: 'BSE' },
  { id: 'sensex', symbol: 'SENSEX', name: 'BSE SENSEX', price: 79842.5, change: 312.4, percentChange: 0.39, tag: 'BSE', isIndex: true },
  { id: 'nifty', symbol: 'NIFTY 50', name: 'Nifty 50 Index', price: 24180.8, change: 98.15, percentChange: 0.41, tag: 'NSE', isIndex: true },
  { id: 'niftybees', symbol: 'NIFTYBEES', name: 'Nippon India ETF Nifty BeES', price: 262.45, change: 1.05, percentChange: 0.4, tag: 'BSE' },
  { id: 'top10add', symbol: 'TOP10ADD', name: 'Top 10 Index Fund', price: 412.3, change: 3.8, percentChange: 0.93, tag: 'BSE' },
  { id: 'tcs', symbol: 'TCS', name: 'Tata Consultancy Services', price: 4185.0, change: -18.5, percentChange: -0.44, tag: 'BSE' },
  { id: 'hdfcbank', symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1748.2, change: 8.9, percentChange: 0.51, tag: 'BSE' },
  { id: 'infy', symbol: 'INFY', name: 'Infosys Limited', price: 1876.4, change: 22.1, percentChange: 1.19, tag: 'BSE' },
  { id: 'icicibank', symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 1262.3, change: 6.4, percentChange: 0.51, tag: 'BSE' },
  { id: 'tatamotors', symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', price: 812.6, change: -4.8, percentChange: -0.59, tag: 'BSE' },
  { id: 'bhartiartl', symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', price: 1610.0, change: 15.5, percentChange: 0.97, tag: 'BSE' },
];

function formatPrice(num: number, isCurrency = true): string {
  const formatted = num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return isCurrency ? `₹${formatted}` : formatted;
}

export function StockTicker() {
  const [stocks, setStocks] = useState<StockQuote[]>(SAMPLE_STOCKS);
  const [flashMap, setFlashMap] = useState<Record<string, 'up' | 'down'>>({});

  useEffect(() => {
    // Subtle live market micro-tick simulation
    const interval = setInterval(() => {
      // Pause updates when tab is in background to save battery and CPU
      if (typeof document !== 'undefined' && document.hidden) return;

      setStocks((prev) => {
        const next = [...prev];
        const count = Math.random() > 0.4 ? 2 : 1;
        const updatedFlashes: Record<string, 'up' | 'down'> = {};

        for (let i = 0; i < count; i++) {
          const idx = Math.floor(Math.random() * next.length);
          const item = next[idx];
          const direction = Math.random() > 0.48 ? 1 : -1;
          const deltaPercent = (Math.random() * 0.05 + 0.02) * direction;
          const deltaPrice = +(item.price * (deltaPercent / 100)).toFixed(2);
          const newPrice = +(item.price + deltaPrice).toFixed(2);
          const newChange = +(item.change + deltaPrice).toFixed(2);
          const basePrice = item.price - item.change;
          const newPercentChange = basePrice > 0 ? +((newChange / basePrice) * 100).toFixed(2) : 0;

          next[idx] = {
            ...item,
            price: newPrice,
            change: newChange,
            percentChange: newPercentChange,
          };
          updatedFlashes[item.id] = direction > 0 ? 'up' : 'down';
        }

        setFlashMap(updatedFlashes);
        return next;
      });

      const timer = setTimeout(() => {
        setFlashMap({});
      }, 900);

      return () => clearTimeout(timer);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const renderStockList = (prefix: string) => (
    <>
      {stocks.map((s) => {
        const isUp = s.change >= 0;
        const flash = flashMap[s.id];
        const flashClass = flash === 'up' ? ' flash-up' : flash === 'down' ? ' flash-down' : '';

        return (
          <div
            key={`${prefix}-${s.id}`}
            className={`stock-item${flashClass}`}
            title={`${s.name}: ${formatPrice(s.price, !s.isIndex)}`}
          >
            <span className="stock-item-tag">{s.tag}</span>
            <span className="stock-item-symbol">{s.symbol}</span>
            <span className="stock-item-price">{formatPrice(s.price, !s.isIndex)}</span>
            <span className={`stock-item-change ${isUp ? 'up' : 'down'}`}>
              <span className="stock-item-arrow">{isUp ? '▲' : '▼'}</span>
              <span>
                {isUp ? '+' : ''}
                {s.change.toFixed(2)} ({isUp ? '+' : ''}
                {s.percentChange.toFixed(2)}%)
              </span>
            </span>
          </div>
        );
      })}
    </>
  );

  return (
    <div className="stock-ticker-wrapper" role="region" aria-label="Sample Live Stock Market Ticker">
      <div className="stock-ticker-badge">
        <span className="pulse-dot" aria-hidden="true" />
        <span>Live Rates</span>
        <span className="badge-extra">· BSE / NSE</span>
      </div>

      <div className="stock-ticker-track-container">
        <div className="stock-ticker-track">
          {renderStockList('set1')}
          {renderStockList('set2')}
        </div>
      </div>
    </div>
  );
}

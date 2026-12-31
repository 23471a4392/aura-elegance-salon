import React, { useState } from 'react';
import { SUPPORTED_CURRENCY_RATES, CurrencyRate } from '../../data/forexRatesData';
import { Badge } from '../ui/Badge';
import { formatINR } from '../../utils/formatters';
import { Globe, ArrowRightLeft, Sparkles } from 'lucide-react';

export interface MultiCurrencyPriceConverterProps {
  amountINR: number;
}

export const MultiCurrencyPriceConverter: React.FC<MultiCurrencyPriceConverterProps> = ({
  amountINR,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');

  const activeRate =
    SUPPORTED_CURRENCY_RATES.find((c) => c.code === selectedCurrency) ||
    SUPPORTED_CURRENCY_RATES[1];

  const convertedValue = (amountINR * activeRate.exchangeRateToINR).toFixed(2);

  return (
    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-[#8C2D4A]" />
        <div>
          <span className="text-[10px] text-stone-500 uppercase font-bold block">
            International Visitor Rate
          </span>
          <div className="flex items-center gap-1.5">
            <strong className="text-stone-900 font-mono text-xs">
              {formatINR(amountINR)}
            </strong>
            <span className="text-stone-400 font-sans">≈</span>
            <strong className="font-mono text-[#8C2D4A] font-bold text-sm">
              {activeRate.symbol} {convertedValue}
            </strong>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {SUPPORTED_CURRENCY_RATES.filter((c) => c.code !== 'INR').map((curr) => (
          <button
            key={curr.code}
            type="button"
            onClick={() => setSelectedCurrency(curr.code)}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
              selectedCurrency === curr.code
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-white text-stone-600 border border-[#E8DFC8] hover:bg-stone-50'
            }`}
          >
            {curr.flagEmoji} {curr.code}
          </button>
        ))}
      </div>
    </div>
  );
};

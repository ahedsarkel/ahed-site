import React, { useState } from "react";
import {
  ArrowLeftRight,
  Calculator,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { CurrencyMode, ExchangeRateState, Language } from "../types";
import { formatSypValue } from "../services/dataService";

interface RateBarProps {
  rateState: ExchangeRateState;
  currencyMode: CurrencyMode;
  onChangeCurrencyMode: (mode: CurrencyMode) => void;
  onRefreshRate: () => void;
  isRefreshing: boolean;
  lang: Language;
}

export const RateBar: React.FC<RateBarProps> = ({
  rateState,
  currencyMode,
  onChangeCurrencyMode,
  onRefreshRate,
  isRefreshing,
  lang,
}) => {
  const [showCalc, setShowCalc] = useState(false);
  const [usdInput, setUsdInput] = useState<string>("100");
  const isAr = lang === "ar";

  const buyDisplay =
    currencyMode === "syp-old"
      ? (rateState.buy * 100).toLocaleString("en-US")
      : rateState.buy.toLocaleString("en-US");

  const sellDisplay =
    currencyMode === "syp-old"
      ? (rateState.sell * 100).toLocaleString("en-US")
      : rateState.sell.toLocaleString("en-US");

  const unitLabel = isAr
    ? currencyMode === "syp-old"
      ? "ل.س قديمة"
      : "ل.س جديدة"
    : currencyMode === "syp-old"
    ? "Old SYP"
    : "New SYP";

  const formattedTime = rateState.updatedAt
    ? (() => {
        try {
          const d = new Date(rateState.updatedAt);
          if (Number.isNaN(d.getTime())) return null;
          return d.toLocaleTimeString(isAr ? "ar-SY" : "en-US", {
            hour: "2-digit",
            minute: "2-digit",
          });
        } catch {
          return null;
        }
      })()
    : null;

  const parsedUsd = Math.max(0, Number.parseFloat(usdInput) || 0);

  return (
    <div className="bg-white border-b border-[#e3ebf1]">
      <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-[13px]">
        {/* Left/Right: Live SP-Today Rate Info */}
        <div className="flex flex-wrap items-center gap-2 text-[#0A2540]">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              rateState.status === "live"
                ? "bg-[#1FAF74]"
                : rateState.status === "cached"
                ? "bg-[#C9A24B]"
                : "bg-amber-500"
            }`}
          />
          <span className="font-semibold text-[#647587]">
            {isAr ? "سعر الصرف المعتمد (1$):" : "Reference USD Rate (1$):"}
          </span>

          <div className="inline-flex items-center gap-2 bg-[#F2F7FB] border border-[#dce7f0] px-2.5 py-1 rounded-lg font-en tabular-nums">
            <span className="text-[#0A2540] font-bold">
              {isAr ? "مبيع:" : "Sell:"}{" "}
              <strong className="text-[#1FAF74]">{sellDisplay}</strong>
            </span>
            <span className="text-[#b8c8d6]">|</span>
            <span className="text-[#647587]">
              {isAr ? "شراء:" : "Buy:"} <strong>{buyDisplay}</strong>
            </span>
            <span className="text-[11px] font-sans text-[#14508C] font-bold">
              {unitLabel}
            </span>
          </div>

          <a
            href={rateState.sourceUrl || "https://sp-today.com/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#14508C] hover:underline"
          >
            <span>SP-Today</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <span className="text-[11px] text-[#647587] hidden md:inline">
            {isAr ? rateState.statusMessageAr : rateState.statusMessageEn}
            {formattedTime ? ` (${formattedTime})` : ""}
          </span>
        </div>

        {/* Right/Left: Controls (Currency Switcher + Refresh + Quick Calc) */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* New SYP vs Old SYP toggle */}
          <div
            role="group"
            aria-label={isAr ? "صيغة العملة" : "Currency display mode"}
            className="inline-flex items-center rounded-lg bg-[#F2F7FB] p-0.5 border border-[#dce7f0] text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => onChangeCurrencyMode("syp-new")}
              className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                currencyMode === "syp-new"
                  ? "bg-[#0A2540] text-white shadow-xs"
                  : "text-[#647587] hover:text-[#0A2540]"
              }`}
            >
              {isAr ? "ل.س جديدة" : "New SYP"}
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrencyMode("syp-old")}
              className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                currencyMode === "syp-old"
                  ? "bg-[#0A2540] text-white shadow-xs"
                  : "text-[#647587] hover:text-[#0A2540]"
              }`}
            >
              {isAr ? "ل.س قديمة" : "Old SYP"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCalc((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
              showCalc
                ? "bg-[#0A2540] text-white border-[#0A2540]"
                : "bg-white text-[#0A2540] border-[#dce7f0] hover:bg-[#F2F7FB]"
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-[#1FAF74]" />
            <span>{isAr ? "حاسبة الصرف" : "Converter"}</span>
          </button>

          <button
            type="button"
            onClick={onRefreshRate}
            disabled={isRefreshing}
            title={isAr ? "تحديث السعر من SP-Today" : "Refresh rate from SP-Today"}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F2F7FB] hover:bg-[#e3edf6] text-[#0A2540] text-[11px] font-bold transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#1FAF74] ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">
              {isAr ? "تحديث" : "Sync"}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Quick Converter */}
      {showCalc && (
        <div className="bg-[#F2F7FB] border-t border-[#e3ebf1]">
          <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-bold text-[#0A2540]">
                {isAr
                  ? "حاسبة الميزانية السريعة حسب SP-Today:"
                  : "Quick Budget Converter (SP-Today):"}
              </span>
              <div className="inline-flex items-center bg-white border border-[#cddbe6] rounded-lg px-2.5 py-1 gap-1.5">
                <span className="font-en font-bold text-[#1FAF74]">$</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={usdInput}
                  onChange={(e) => setUsdInput(e.target.value)}
                  aria-label="USD amount"
                  className="w-24 outline-none font-en font-bold text-[#0A2540] tabular-nums bg-transparent"
                />
              </div>
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#647587]" />
              <div className="inline-flex items-center gap-2 bg-white border border-[#cddbe6] rounded-lg px-3 py-1 font-bold text-[#0A2540] tabular-nums">
                <span>
                  {formatSypValue(
                    parsedUsd,
                    rateState.activeRate,
                    "syp-new",
                    lang
                  )}
                </span>
                <span className="text-[#b8c8d6]">·</span>
                <span className="text-[#647587]">
                  {formatSypValue(
                    parsedUsd,
                    rateState.activeRate,
                    "syp-old",
                    lang
                  )}
                </span>
              </div>
            </div>
            <span className="text-[11px] text-[#647587]">
              {isAr
                ? "الأسعار استرشادية وتُعتمد نهائياً عند تثبيت الطلب."
                : "Indicative conversion; final rate confirmed upon order placement."}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

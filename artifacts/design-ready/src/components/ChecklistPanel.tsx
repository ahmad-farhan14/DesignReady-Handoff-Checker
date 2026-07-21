import React, { useState, useEffect } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { CategoryKey } from '../types';

interface ChecklistPanelProps {
  categoryKey: CategoryKey;
  categoryLabel: string;
  items: string[];
  checkedState: Record<number, boolean>;
  onToggleItem: (index: number) => void;
  onReset: () => void;
}

export function ChecklistPanel({
  categoryKey,
  categoryLabel,
  items,
  checkedState,
  onToggleItem,
  onReset
}: ChecklistPanelProps) {
  const [summaryCopied, setSummaryCopied] = useState(false);

  const checkedIndices = Object.keys(checkedState)
    .filter(k => checkedState[parseInt(k)])
    .map(Number);
    
  const totalItems = items.length;
  const checkedCount = checkedIndices.length;
  const progressPercent = totalItems === 0 ? 0 : Math.round((checkedCount / totalItems) * 100);

  // Determine progress bar color
  let progressColorClass = 'bg-red-500';
  let progressShadowClass = 'shadow-red-500/50';
  if (progressPercent === 100) {
    progressColorClass = 'bg-emerald-500';
    progressShadowClass = 'shadow-emerald-500/50';
  } else if (progressPercent >= 50) {
    progressColorClass = 'bg-amber-500';
    progressShadowClass = 'shadow-amber-500/50';
  }

  const generateSummary = () => {
    const today = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const checkedLines = checkedIndices.map(idx => `• ${items[idx]}`).join('\n');
    const fallback = checkedCount === 0 ? '- Belum ada item yang diverifikasi' : checkedLines;

    return `✅ [DesignReady QC Report]

Kategori   : ${categoryLabel}
Status     : ${progressPercent}% Selesai (${checkedCount}/${totalItems} item)
Tanggal    : ${today}

Checklist yang telah diverifikasi:
${fallback}

Catatan    : Semua kriteria teknis telah diverifikasi.`;
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(generateSummary());
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Progress & Header */}
      <div className="bg-card rounded-xl border border-card-border p-6 shadow-xl shadow-black/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{categoryLabel}</h2>
            <p className="text-muted-foreground mt-1 text-sm">Selesaikan checklist sebelum handoff.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-3xl font-bold text-foreground">{progressPercent}%</span>
              <p className="text-xs font-medium text-muted-foreground tracking-wide uppercase mt-0.5">
                {checkedCount} / {totalItems} Selesai
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar track */}
        <div className="w-full bg-background rounded-full h-2.5 overflow-hidden relative border border-border">
          <div 
            className={`absolute top-0 left-0 h-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(0,0,0,0.5)] ${progressColorClass} ${progressShadowClass}`} 
            style={{ width: `${progressPercent}%` }} 
          />
        </div>
        
        {/* Reset button */}
        <div className="mt-4 flex justify-end">
          <button 
            onClick={onReset}
            disabled={checkedCount === 0}
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Checklist
          </button>
        </div>
      </div>

      {/* Interactive Checklist */}
      <div className="bg-card rounded-xl border border-card-border p-2 sm:p-4 shadow-xl shadow-black/20">
        <div className="flex flex-col">
          {items.map((item, idx) => {
            const isChecked = !!checkedState[idx];
            return (
              <button
                key={idx}
                onClick={() => onToggleItem(idx)}
                className={`item-row flex items-start gap-4 p-4 rounded-lg text-left w-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isChecked ? 'bg-card' : 'hover:bg-secondary/40'
                }`}
              >
                <div 
                  className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-md border-2 flex items-center justify-center checkbox-anim ${
                    isChecked 
                      ? 'bg-primary border-primary text-primary-foreground scale-100' 
                      : 'border-muted-foreground/40 text-transparent group-hover:border-primary/50'
                  }`}
                >
                  <Check className={`w-3.5 h-3.5 transition-transform duration-300 ${isChecked ? 'scale-100' : 'scale-50 opacity-0'}`} strokeWidth={3} />
                </div>
                <span 
                  className={`text-base font-medium transition-all duration-300 ${
                    isChecked ? 'text-muted-foreground line-through decoration-muted-foreground/40' : 'text-foreground'
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Generator */}
      <div className="bg-card rounded-xl border border-card-border shadow-xl shadow-black/20 overflow-hidden">
        <div className="p-5 border-b border-card-border bg-card/50">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">Ringkasan Handoff</h3>
          <p className="text-sm text-muted-foreground mt-1">Salin status laporan untuk dibagikan ke tim.</p>
        </div>
        <div className="p-5">
          <div className="relative group">
            <textarea
              readOnly
              value={generateSummary()}
              className="w-full h-48 bg-background border border-border rounded-lg p-4 text-sm font-mono text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none"
            />
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button
                onClick={handleCopySummary}
                className="bg-secondary hover:bg-secondary/80 text-secondary-foreground p-2 rounded-md transition-colors"
                title="Salin isi"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <button
            onClick={handleCopySummary}
            className={`mt-4 w-full h-11 rounded-md font-medium text-sm flex items-center justify-center gap-2 transition-all ${
              summaryCopied 
                ? 'bg-emerald-500 text-emerald-950 hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
            }`}
          >
            {summaryCopied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Tersalin! ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Salin Ringkasan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

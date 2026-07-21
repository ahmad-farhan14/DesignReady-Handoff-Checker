import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { DIMENSION_GUIDES } from '../data';

export function DimensionGuide() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-card rounded-xl border border-card-border overflow-hidden sticky top-6 shadow-xl shadow-black/20">
      <div className="p-5 border-b border-card-border bg-card/50">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Panduan Ukuran & Ekspor</h2>
        <p className="text-sm text-muted-foreground mt-1">Referensi cepat dimensi aset digital</p>
      </div>
      
      <div className="p-5 flex flex-col gap-6 max-h-[calc(100vh-140px)] overflow-y-auto">
        {DIMENSION_GUIDES.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-3">
            <h3 className="text-sm font-medium text-primary tracking-wide uppercase">{group.platform}</h3>
            <div className="flex flex-col gap-2">
              {group.sizes.map((size, sizeIdx) => {
                const id = `${groupIdx}-${sizeIdx}`;
                const isCopied = copiedId === id;
                return (
                  <div 
                    key={sizeIdx} 
                    className="flex items-center justify-between p-3 rounded-lg bg-background border border-border group hover:border-primary/30 transition-colors"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-foreground">{size.name}</span>
                      <span className="text-xs font-mono text-muted-foreground">{size.dim}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(size.dim, id)}
                      className={`h-8 px-3 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all ${
                        isCopied 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent'
                      }`}
                      aria-label="Copy dimension"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-12 md:relative md:right-0">Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

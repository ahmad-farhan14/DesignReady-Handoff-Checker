import React, { useState, useEffect } from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { CATEGORIES, CHECKLIST_ITEMS } from './data';
import { CategoryKey } from './types';
import { ChecklistPanel } from './components/ChecklistPanel';
import { DimensionGuide } from './components/DimensionGuide';
import { CheckCircle2 } from 'lucide-react';

function DesignReadyApp() {
  const [activeTab, setActiveTab] = useState<CategoryKey>('ui-ux');
  
  // Persist all checked states globally across categories
  const [checkedItemsMap, setCheckedItemsMap] = useState<Record<CategoryKey, Record<number, boolean>>>(() => {
    try {
      const stored = window.localStorage.getItem('designready-checklist');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Failed to read localStorage", e);
    }
    return {
      'ui-ux': {},
      'social': {},
      'branding': {}
    };
  });

  // Save to localStorage when state changes
  useEffect(() => {
    window.localStorage.setItem('designready-checklist', JSON.stringify(checkedItemsMap));
  }, [checkedItemsMap]);

  const handleToggleItem = (index: number) => {
    setCheckedItemsMap(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [index]: !prev[activeTab]?.[index]
      }
    }));
  };

  const handleResetCategory = () => {
    setCheckedItemsMap(prev => ({
      ...prev,
      [activeTab]: {}
    }));
  };

  const activeCategory = CATEGORIES.find(c => c.key === activeTab)!;
  const currentItems = CHECKLIST_ITEMS[activeTab];
  const currentCheckedState = checkedItemsMap[activeTab] || {};

  return (
    <div className="min-h-[100dvh] bg-background text-foreground font-sans pb-20 selection:bg-primary/30 selection:text-primary-foreground">
      {/* Header & Hero */}
      <header className="pt-16 pb-8 px-6 border-b border-border bg-card/30 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider mb-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            QC Tool for Designers
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Design<span className="text-primary">Ready</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl text-balance">
            Pastikan kualitas berkas desainmu sempurna sebelum diserahkan ke klien atau pengembang.
          </p>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 bg-card p-1.5 rounded-xl border border-card-border shadow-sm">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveTab(cat.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Checklist */}
          <div className="lg:col-span-8 space-y-6">
            <ChecklistPanel 
              categoryKey={activeTab}
              categoryLabel={activeCategory.label}
              items={currentItems}
              checkedState={currentCheckedState}
              onToggleItem={handleToggleItem}
              onReset={handleResetCategory}
            />
          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <DimensionGuide />
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Switch>
        <Route path="/" component={DesignReadyApp} />
        <Route>
          <div className="min-h-screen flex items-center justify-center text-muted-foreground">
            Halaman tidak ditemukan.
          </div>
        </Route>
      </Switch>
    </WouterRouter>
  );
}

export default App;

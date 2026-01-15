import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

export default function Reports() {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">System Reports</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 h-64 flex flex-col items-center justify-center text-slate-400">
                    <BarChart3 size={48} className="mb-4 opacity-50" />
                    <span>Sales Analytics Graph</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 h-64 flex flex-col items-center justify-center text-slate-400">
                    <TrendingUp size={48} className="mb-4 opacity-50" />
                    <span>User Growth Chart</span>
                </div>
            </div>
        </div>
    );
}
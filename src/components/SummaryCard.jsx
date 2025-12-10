import React from 'react';
import { FileText } from 'lucide-react';

const SummaryCard = ({ summary }) => {
    if (!summary) return null;

    return (
        <div className="card mt-6 border-primary/20 bg-slate-800/80">
            <div className="flex items-center mb-4 border-b border-white/5 pb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
                    <FileText className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Lesson Summary</h3>
            </div>
            <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed">
                <p className="whitespace-pre-line">{summary}</p>
            </div>
        </div>
    );
};

export default SummaryCard;

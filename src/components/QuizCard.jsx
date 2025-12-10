import React from 'react';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

const QuizCard = ({ quiz }) => {
    if (!quiz || !Array.isArray(quiz) || quiz.length === 0) return null;

    return (
        <div className="card mt-6 border-purple-500/20 bg-slate-800/80">
            <div className="flex items-center mb-6 border-b border-white/5 pb-4">
                <div className="p-2 bg-purple-500/10 rounded-lg mr-3">
                    <HelpCircle className="h-5 w-5 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Generated Quiz</h3>
            </div>

            <div className="space-y-6">
                {quiz.map((item, index) => (
                    <div key={index} className="bg-slate-900/50 rounded-lg p-5 border border-white/5">
                        <div className="flex items-start gap-4">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-300 font-bold text-sm">
                                {index + 1}
                            </span>
                            <div className="flex-1">
                                <p className="text-lg font-medium text-white mb-4">{item.question}</p>
                                <div className="grid gap-2">
                                    {item.options && item.options.map((opt, i) => (
                                        <div
                                            key={i}
                                            className={`
                        p-3 rounded-md border text-sm transition-colors
                        ${opt === item.answer
                                                    ? 'bg-green-500/10 border-green-500/30 text-green-200'
                                                    : 'bg-slate-800 border-white/5 text-slate-400'}
                      `}
                                        >
                                            <div className="flex items-center">
                                                {opt === item.answer && <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />}
                                                {opt}
                                            </div>
                                        </div>
                                    ))}
                                    {/* Fallback if options structure differs or just simple display */}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuizCard;

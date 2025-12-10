import React from 'react';
import { Check, X, Clock, Terminal, ChevronRight, Hash, Type } from 'lucide-react';
import SummaryCard from './SummaryCard';
import QuizCard from './QuizCard';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const StepStatus = ({ status }) => {
    if (status === 'success') return <div className="h-5 w-5 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30"><Check className="h-3 w-3 text-green-400" /></div>;
    if (status === 'failed') return <div className="h-5 w-5 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30"><X className="h-3 w-3 text-red-400" /></div>;
    if (status === 'running') return <div className="h-5 w-5 flex items-center justify-center"><div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]" /></div>;
    return <div className="h-5 w-5 rounded-full border border-zinc-700 flex items-center justify-center"><div className="h-1.5 w-1.5 rounded-full bg-zinc-700" /></div>;
};

const StepResults = ({ results }) => {
    if (!results) return null;

    const { steps, final_output } = results;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">

            {/* LEFT: Execution Timeline */}
            <div className="lg:col-span-4 space-y-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                        <Terminal className="h-4 w-4" />
                        Pipeline Trace
                    </h3>
                </div>

                <div className="relative border-l border-zinc-800 ml-3 space-y-8 pl-8 py-2">
                    {steps && steps.map((step, idx) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative"
                        >
                            <div className="absolute -left-[42px] bg-background p-1">
                                <StepStatus status={step.status} />
                            </div>

                            <div className={clsx(
                                "p-4 rounded-xl border transition-all duration-300",
                                step.status === 'running' ? "bg-white/[0.03] border-white/10 ring-1 ring-blue-500/20" : "bg-transparent border-transparent"
                            )}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className={clsx(
                                        "text-sm font-medium capitalize",
                                        step.status === 'success' ? "text-zinc-200" : "text-zinc-500"
                                    )}>
                                        {step.id} Agent
                                    </span>
                                    <span className="text-[10px] font-mono text-zinc-600 uppercase">{step.status}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* RIGHT: Document Output */}
            <div className="lg:col-span-8">
                <div className="h-full rounded-2xl bg-[#09090b] border border-white/5 relative overflow-hidden flex flex-col">
                    {/* Header */}
                    <div className="h-12 border-b border-white/5 flex items-center px-4 justify-between bg-white/[0.02]">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
                        </div>
                        <div className="text-xs font-mono text-zinc-500">output.json</div>
                        <div className="w-10" />
                    </div>

                    {/* Content Scroller */}
                    <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
                        {!final_output ? (
                            <div className="h-full flex flex-col items-center justify-center text-zinc-700 space-y-4">
                                <div className="w-12 h-12 rounded-xl border border-dashed border-zinc-800 flex items-center justify-center">
                                    <Clock className="w-5 h-5 opacity-50" />
                                </div>
                                <p className="text-sm">Waiting for pipeline completion...</p>
                            </div>
                        ) : (
                            <div className="space-y-12 animate-fade-in">
                                {final_output.summary && (
                                    <section>
                                        <div className="flex items-center gap-2 mb-6 text-zinc-400">
                                            <Type className="w-4 h-4" />
                                            <span className="text-xs font-mono uppercase tracking-widest">Executive Summary</span>
                                        </div>
                                        <div className="prose prose-invert prose-p:text-zinc-300 prose-headings:text-white max-w-none">
                                            <p className="leading-relaxed whitespace-pre-line text-sm md:text-base">{final_output.summary}</p>
                                        </div>
                                    </section>
                                )}

                                {final_output.summary && final_output.quiz && <div className="h-px bg-white/5 w-full" />}

                                {final_output.quiz && (
                                    <section>
                                        <div className="flex items-center gap-2 mb-6 text-zinc-400">
                                            <Hash className="w-4 h-4" />
                                            <span className="text-xs font-mono uppercase tracking-widest">Assessment Module</span>
                                        </div>
                                        <div className="grid gap-4">
                                            {final_output.quiz.map((q, i) => (
                                                <div key={i} className="p-5 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                                                    <div className="flex gap-4">
                                                        <span className="font-mono text-xs text-zinc-600 pt-1">0{i + 1}</span>
                                                        <div className="space-y-3 w-full">
                                                            <p className="text-sm font-medium text-zinc-200">{q.question}</p>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                                {q.options && q.options.map((opt, optIdx) => (
                                                                    <div key={optIdx} className={clsx(
                                                                        "text-xs px-3 py-2 rounded border transition-colors",
                                                                        opt === q.answer
                                                                            ? "bg-green-500/10 border-green-500/20 text-green-400"
                                                                            : "bg-black/20 border-white/5 text-zinc-500"
                                                                    )}>
                                                                        {opt}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default StepResults;

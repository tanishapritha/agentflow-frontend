import React, { useEffect, useState } from 'react';
import { fetchWorkflows } from '../api/workflows';
import { Box, Check, ChevronDown, Command, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const WorkflowSelector = ({ selectedWorkflow, onSelect }) => {
    const [workflows, setWorkflows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const loadWorkflows = async () => {
            try {
                const data = await fetchWorkflows();
                setWorkflows(data);
                if (data.length > 0 && !selectedWorkflow) {
                    onSelect(data[0].id);
                }
            } catch (err) {
                console.error("Failed to load workflows");
            } finally {
                setLoading(false);
            }
        };
        loadWorkflows();
    }, []);

    const selectedData = workflows.find(w => w.id === selectedWorkflow);

    if (loading) return (
        <div className="h-14 w-full bg-surface/50 animate-pulse rounded-xl border border-white/5" />
    );

    return (
        <div className="relative group z-20">
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 ml-1">
                Target Pipeline
            </label>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    "w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200",
                    isOpen ? "bg-surface border-white/20 ring-1 ring-white/10" : "bg-black/20 border-white/10 hover:border-white/20 hover:bg-surface/50"
                )}
            >
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-zinc-400">
                        <Layers className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                        <div className="text-sm font-medium text-zinc-200">
                            {selectedData ? selectedData.name : "Select a workflow..."}
                        </div>
                    </div>
                </div>
                <ChevronDown className={clsx("h-4 w-4 text-zinc-500 transition-transform", isOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.1 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-[#121214] border border-white/10 rounded-xl shadow-2xl shadow-black/80 overflow-hidden py-1"
                    >
                        {workflows.map((wf) => (
                            <button
                                key={wf.id}
                                onClick={() => {
                                    onSelect(wf.id);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors group"
                            >
                                <span className={clsx("text-sm", selectedWorkflow === wf.id ? "text-white font-medium" : "text-zinc-400 group-hover:text-zinc-300")}>
                                    {wf.name}
                                </span>
                                {selectedWorkflow === wf.id && <Check className="h-4 w-4 text-white" />}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default WorkflowSelector;

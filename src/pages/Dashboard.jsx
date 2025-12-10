import React, { useState } from 'react';
import WorkflowSelector from '../components/WorkflowSelector';
import PdfUploader from '../components/PdfUploader';
import StepResults from '../components/StepResults';
import { runWorkflow } from '../api/runWorkflow';
import { Play, Zap, Command } from 'lucide-react';
import clsx from 'clsx';

const Dashboard = () => {
    const [workflowId, setWorkflowId] = useState('');
    const [pdfPath, setPdfPath] = useState(null);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRun = async () => {
        if (!workflowId || !pdfPath) {
            setError("Please select a workflow and upload a PDF.");
            return;
        }

        setLoading(true);
        setResults({ steps: [], final_output: null }); // Reset but keep structure
        setError(null);

        // Mocking an initial state for better UX before real data comes (optional)
        setResults({
            steps: [
                { id: 'extract', status: 'running' },
                { id: 'summarize', status: 'pending' },
                { id: 'quiz', status: 'pending' }
            ],
            final_output: null
        });

        try {
            const data = await runWorkflow(workflowId, pdfPath);
            setResults(data);
        } catch (err) {
            setError("Workflow execution failed. Connection refused.");
            setResults(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-white selection:bg-white/20 font-sans">

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 h-14 border-b border-white/5 bg-background/50 backdrop-blur-xl z-50 flex items-center justify-between px-6">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-black rounded-sm" />
                    </div>
                    <span className="font-medium text-sm tracking-tight text-white/90">AgentFlow</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/10 text-zinc-400 font-mono">BETA</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2 text-xs text-zinc-500 font-mono">
                        <span>STATUS:</span>
                        <span className="flex items-center gap-1.5 text-green-500">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            OPERATIONAL
                        </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-800 border border-white/10" />
                </div>
            </nav>

            <main className="pt-24 pb-12 max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2">
                            Orchestrate your <span className="text-zinc-500">pipeline.</span>
                        </h1>
                        <p className="text-zinc-400 max-w-lg leading-relaxed">
                            Deploy autonomous agents to read, synthesize, and evaluate intricate documents in seconds.
                        </p>
                    </div>
                    {!results && (
                        <button
                            onClick={handleRun}
                            disabled={loading || !workflowId || !pdfPath}
                            className={clsx(
                                "group relative overflow-hidden rounded-full py-3 px-8 transition-all duration-300",
                                (loading || !workflowId || !pdfPath)
                                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                                    : "bg-white text-black hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                            )}
                        >
                            <div className="relative z-10 flex items-center gap-2 font-medium">
                                {loading ? (
                                    <>Processing...</>
                                ) : (
                                    <>
                                        <Zap className={clsx("w-4 h-4", !workflowId || !pdfPath ? "text-zinc-500" : "text-black fill-current")} />
                                        Execute Workflow
                                    </>
                                )}
                            </div>
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Configuration Sidebar */}
                    <div className="lg:col-span-3 space-y-8">
                        <div className="space-y-6">
                            <WorkflowSelector
                                selectedWorkflow={workflowId}
                                onSelect={setWorkflowId}
                            />

                            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                            <PdfUploader
                                onUploadSuccess={setPdfPath}
                            />
                        </div>

                        {/* Run Button (Mobile or when Result acts independently) */}
                        {results && (
                            <button
                                onClick={handleRun}
                                disabled={loading || !workflowId || !pdfPath}
                                className="w-full py-3 flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors border border-white/5"
                            >
                                <Play className="h-4 w-4" /> Rerun Pipeline
                            </button>
                        )}

                        {error && (
                            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-red-400 text-xs">
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Main Visualizer Area */}
                    <div className="lg:col-span-9 min-h-[600px]">
                        {!results && !loading ? (
                            <div className="h-full w-full rounded-2xl border border-dashed border-white/10 bg-white/[0.01] flex flex-col items-center justify-center text-center p-12">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-800 to-black border border-white/5 shadow-2xl flex items-center justify-center mb-6 rotate-3 transition-transform hover:rotate-6">
                                    <Command className="w-8 h-8 text-white/50" />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-2">Ready to Initialize</h3>
                                <p className="text-zinc-500 max-w-xs text-sm">Select a workflow and upload a document to begin the automated analysis.</p>
                            </div>
                        ) : (
                            <StepResults results={results} />
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;

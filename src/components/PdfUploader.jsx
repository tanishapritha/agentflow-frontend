import React, { useState } from 'react';
import { uploadPdf } from '../api/upload';
import { UploadCloud, CheckCircle, FileText, Loader2, AlertCircle, File } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const PdfUploader = ({ onUploadSuccess }) => {
    const [uploading, setUploading] = useState(false);
    const [fileName, setFileName] = useState(null);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleFile = async (file) => {
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setError("Only PDF files are supported.");
            return;
        }

        setFileName(file.name);
        setUploading(true);
        setError(null);
        setSuccess(false);

        try {
            const result = await uploadPdf(file);
            onUploadSuccess(result.saved_path);
            setSuccess(true);
        } catch (err) {
            setError("Upload failed.");
            setFileName(null);
        } finally {
            setUploading(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        handleFile(e.dataTransfer.files[0]);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    return (
        <div className="w-full">
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 ml-1">
                Source Document
            </label>

            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className="relative group cursor-pointer"
            >
                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFile(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                    disabled={uploading}
                />

                <div className={clsx(
                    "h-32 rounded-xl border border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center px-4",
                    isDragOver ? "border-white/40 bg-white/[0.03]" : "border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/[0.02]",
                    error && "border-red-500/30 bg-red-500/5",
                    success && "border-green-500/30 bg-green-500/5"
                )}>

                    <AnimatePresence mode="wait">
                        {uploading ? (
                            <motion.div
                                key="uploading"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex flex-col items-center"
                            >
                                <Loader2 className="h-6 w-6 text-white animate-spin mb-2" />
                                <p className="text-xs text-zinc-400 font-medium font-mono">UPLOADING...</p>
                            </motion.div>
                        ) : success ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex items-center gap-3 bg-green-500/10 px-4 py-2 rounded-lg border border-green-500/20"
                            >
                                <div className="p-1 bg-green-500 rounded-full">
                                    <CheckCircle className="h-4 w-4 text-black fill-current" />
                                </div>
                                <div className="text-left">
                                    <p className="text-sm text-green-200 font-medium truncate max-w-[200px]">{fileName}</p>
                                    <p className="text-[10px] text-green-500/70 font-mono uppercase tracking-wide">Ready to process</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex flex-col items-center gap-3"
                            >
                                <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5 ring-4 ring-black">
                                    <FileText className="h-5 w-5 text-zinc-400" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors">
                                        Upload Lesson PDF
                                    </p>
                                    <p className="text-xs text-zinc-600">Drag & drop or click to browse</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {error && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex items-center text-red-400 text-xs mt-3 pl-1"
                >
                    <AlertCircle className="h-3 w-3 mr-1.5" />
                    {error}
                </motion.div>
            )}
        </div>
    );
};

export default PdfUploader;

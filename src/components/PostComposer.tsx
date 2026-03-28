'use client';

import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Image as ImageIcon, Smile, BarChart2, X, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import imageCompression from 'browser-image-compression';

const MAX_CHARS = 216;
const STORAGE_KEY = 'iize-post-draft';

export default function PostComposer() {
  const [content, setContent] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load draft
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setContent(saved);
  }, []);

  // Save draft
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, content);
  }, [content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= MAX_CHARS) {
      setContent(e.target.value);
    }
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setIsCompressing(true);
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1200,
      useWebWorker: true,
    };

    try {
      const compressedFiles = await Promise.all(
        files.map(file => imageCompression(file, options))
      );
      
      setImages(prev => [...prev, ...compressedFiles]);
      
      const newPreviews = compressedFiles.map(file => URL.createObjectURL(file));
      setPreviews(prev => [...prev, ...newPreviews]);
    } catch (error) {
      console.error('Compression error:', error);
    } finally {
      setIsCompressing(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) return;
    
    // TODO: Implement API call
    console.log('Submitting:', { content, images });
    
    // Clear
    setContent('');
    setImages([]);
    setPreviews([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const charCount = content.length;
  const isOverLimit = charCount > MAX_CHARS;
  const progress = (charCount / MAX_CHARS) * 100;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm">
      <div className="flex gap-4">
        {/* Avatar Placeholder */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 shrink-0" />
        
        <div className="flex-1 space-y-4">
          <textarea
            value={content}
            onChange={handleContentChange}
            placeholder="いま、どうしてる？（イイゼ！）"
            className="w-full bg-transparent border-none focus:ring-0 text-xl resize-none min-h-[120px] placeholder:text-zinc-500"
          />

          <AnimatePresence>
            {previews.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="grid grid-cols-2 gap-2"
              >
                {previews.map((url, i) => (
                  <div key={url} className="relative aspect-video rounded-xl overflow-hidden group">
                    <Image 
                      src={url} 
                      alt={`Preview ${i + 1}`} 
                      className="w-full h-full object-cover" 
                      fill
                      unoptimized 
                    />
                    <button
                      onClick={() => removeImage(i)}
                      className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800 transition-colors">
            <div className="flex items-center gap-1 text-indigo-500">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-full transition-colors"
                disabled={isCompressing}
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-full transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-full transition-colors">
                <BarChart2 className="w-5 h-5" />
              </button>
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageSelect}
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-zinc-200 dark:text-zinc-800"
                    />
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray={2 * Math.PI * 12}
                      strokeDashoffset={2 * Math.PI * 12 * (1 - progress / 100)}
                      className={cn(
                        "transition-all duration-300",
                        progress > 90 ? "text-amber-500" : "text-indigo-500",
                        isOverLimit && "text-red-500"
                      )}
                    />
                  </svg>
                  {progress > 80 && (
                    <span className={cn(
                      "absolute inset-0 flex items-center justify-center text-[10px] font-bold",
                      isOverLimit ? "text-red-500" : "text-zinc-500"
                    )}>
                      {MAX_CHARS - charCount}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={(!content.trim() && images.length === 0) || isOverLimit || isCompressing}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white font-bold rounded-full transition-all flex items-center gap-2"
              >
                {isCompressing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>イイゼ！</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

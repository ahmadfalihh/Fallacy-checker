
import React, { useState, useCallback } from 'react';
import { QuoteInput } from './components/QuoteInput';
import { AnalysisResult } from './components/AnalysisResult';
import { BrainCircuitIcon } from './components/icons/BrainCircuitIcon';
import { analyzeQuote, analyzeImageQuote } from './services/geminiService';
import type { AnalysisResult as AnalysisResultType } from './types';
import type { Part } from '@google/genai';
import { FallacyLibrary } from './components/FallacyLibrary';


async function fileToGenerativePart(file: File): Promise<Part> {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
}


function App() {
  const [quote, setQuote] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!quote.trim() && !imageFile) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let analysis: AnalysisResultType;
      if (imageFile) {
        const imagePart = await fileToGenerativePart(imageFile);
        analysis = await analyzeImageQuote(imagePart);
      } else {
        analysis = await analyzeQuote(quote);
      }
      setResult(analysis);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [quote, imageFile]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-2xl mx-auto flex flex-col items-center">
        <header className="text-center mb-8">
            <div className="flex justify-center items-center gap-3">
                <BrainCircuitIcon className="w-10 h-10 text-indigo-500" />
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                    Cek Kesalahan Berpikir
                </h1>
            </div>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                Masukkan sebuah kutipan atau unggah gambar untuk menganalisis potensi kekeliruan logika di dalamnya.
            </p>
        </header>

        <div className="w-full p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <QuoteInput
                quote={quote}
                setQuote={setQuote}
                imageFile={imageFile}
                setImageFile={setImageFile}
                onSubmit={handleAnalyze}
                isLoading={isLoading}
            />
        </div>

        <AnalysisResult
          result={result}
          isLoading={isLoading}
          error={error}
        />
        
        <FallacyLibrary highlightedFallacy={result?.isFallacy ? result.fallacyName : null} />

        <footer className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
            <p>Powered by Google Gemini API.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
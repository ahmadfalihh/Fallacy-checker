
import React from 'react';
import type { AnalysisResult as AnalysisResultType } from '../types';
import { Spinner } from './Spinner';

interface AnalysisResultProps {
  result: AnalysisResultType | null;
  isLoading: boolean;
  error: string | null;
}

const ResultCard: React.FC<{ title: string; children: React.ReactNode; icon: string }> = ({ title, children, icon }) => (
    <div className="mt-4">
        <h3 className="flex items-center text-lg font-semibold text-slate-700 dark:text-slate-200">
            <span className="mr-2 text-xl">{icon}</span>
            {title}
        </h3>
        <div className="mt-2 text-slate-600 dark:text-slate-400 prose prose-slate dark:prose-invert max-w-none">
            {children}
        </div>
    </div>
);


export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="w-full mt-8 p-6 flex flex-col items-center justify-center bg-white dark:bg-slate-800 rounded-lg shadow-md min-h-[200px]">
        <Spinner />
        <p className="mt-4 text-slate-500 dark:text-slate-400">AI sedang berpikir...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full mt-8 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg shadow-md text-red-700 dark:text-red-300">
        <h3 className="font-bold">Terjadi Kesalahan</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) {
     return (
        <div className="w-full mt-8 p-6 text-center bg-white dark:bg-slate-800/50 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">Hasil analisis akan muncul di sini.</p>
        </div>
     );
  }

  return (
    <div className="w-full mt-8 p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md animate-fade-in">
      {result.isFallacy ? (
        <>
          <div className="flex items-start p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-500 rounded">
             <div className="text-2xl mr-4">⚠️</div>
             <div>
                <h2 className="text-xl font-bold text-yellow-800 dark:text-yellow-200">
                    Ditemukan Kesalahan Berpikir
                </h2>
                <p className="text-yellow-700 dark:text-yellow-300 font-semibold text-lg">{result.fallacyName}</p>
                 <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">
                    Pelajari lebih lanjut tentang <span className="font-bold">{result.fallacyName}</span> di kamus di bawah.
                </p>
            </div>
          </div>
          
          <ResultCard title="Penjelasan" icon="❓">
            <p>{result.explanation}</p>
          </ResultCard>

          <div className="my-6 border-t border-slate-200 dark:border-slate-700"></div>

          <ResultCard title="Pemikiran Alternatif" icon="💡">
             <p>{result.correctedThought}</p>
          </ResultCard>

        </>
      ) : (
        <div className="flex items-start p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 dark:border-green-500 rounded">
            <div className="text-2xl mr-4">✅</div>
            <div>
              <h2 className="text-xl font-bold text-green-800 dark:text-green-200">
                Logika Solid!
              </h2>
              <p className="mt-2 text-green-700 dark:text-green-300">{result.explanation}</p>
            </div>
        </div>
      )}
    </div>
  );
};
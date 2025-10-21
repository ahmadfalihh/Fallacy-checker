import React, { useRef, useState, useEffect } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface QuoteInputProps {
  quote: string;
  setQuote: (quote: string) => void;
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const QuoteInput: React.FC<QuoteInputProps> = ({ quote, setQuote, imageFile, setImageFile, onSubmit, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(imageFile);
    } else {
      setImagePreview(null);
    }
  }, [imageFile]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSubmit();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setQuote(''); // Clear text input when image is selected
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setQuote(e.target.value);
    if(e.target.value) {
        handleRemoveImage(); // Clear image if user starts typing
    }
  }

  return (
    <form onSubmit={handleFormSubmit} className="w-full">
      <div className="relative">
        <textarea
          value={quote}
          onChange={handleTextChange}
          placeholder="Contoh: Payung akan dibuang ketika hujan reda, orang akan dibuang setelah tidak berguna..."
          rows={4}
          className="w-full p-4 pr-12 text-slate-800 bg-white dark:bg-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
          disabled={isLoading}
        />
      </div>

      <div className="relative flex items-center my-4">
        <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
        <span className="flex-shrink mx-4 text-slate-400 dark:text-slate-500 text-sm">ATAU</span>
        <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        disabled={isLoading}
      />

      {imagePreview && (
         <div className="mb-4 p-2 border border-slate-300 dark:border-slate-600 rounded-lg relative w-40 mx-auto">
            <img src={imagePreview} alt="Pratinjau Kutipan" className="rounded-md w-full h-auto object-cover"/>
            <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold shadow-md hover:bg-red-600"
                aria-label="Hapus gambar"
            >
                &times;
            </button>
        </div>
      )}

      {!imageFile && (
        <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-600 text-base font-medium rounded-md shadow-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition duration-150 ease-in-out"
        >
            <UploadIcon className="w-5 h-5" />
            Unggah Gambar Kutipan
        </button>
      )}

      <button
        type="submit"
        disabled={isLoading || (!quote.trim() && !imageFile)}
        className="mt-4 w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition duration-150 ease-in-out"
      >
        {isLoading ? 'Menganalisis...' : `Analisis ${imageFile ? 'Gambar' : 'Kutipan'}`}
      </button>
    </form>
  );
};
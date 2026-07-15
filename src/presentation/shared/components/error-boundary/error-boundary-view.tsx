import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertOctagon, RefreshCw, Home, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ErrorBoundaryViewProps {
  error: Error | null;
  onReset: () => void;
}

export const ErrorBoundaryView: React.FC<ErrorBoundaryViewProps> = ({ error, onReset }) => {
  const { t } = useTranslation();
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!error) return;
    try {
      await navigator.clipboard.writeText(`${error.name}: ${error.message}\n\nStack:\n${error.stack || 'No stack trace available'}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <div id="error-screen" className="min-h-screen bg-[#F8F9FC] flex flex-col items-center justify-center p-4 md:p-6 font-sans relative overflow-hidden">
      {/* Abstract elegant background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6A00]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 max-w-xl w-full flex flex-col items-center relative z-10"
      >
        {/* Animated Warning Icon */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="w-20 h-20 bg-gradient-to-tr from-[#FF6A00] to-red-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#FF6A00]/20 transform rotate-3"
        >
          <AlertOctagon size={40} className="stroke-[1.5]" />
        </motion.div>

        {/* Headings */}
        <h1 id="error-title" className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight text-center mb-2">
          {t('errorBoundary.title', '¡Vaya! Algo ha salido mal')}
        </h1>
        <p id="error-subtitle" className="text-xs md:text-sm font-bold text-[#FF6A00] uppercase tracking-wider text-center mb-4">
          {t('errorBoundary.subtitle', 'La aplicación ha detectado un error inesperado')}
        </p>
        <p id="error-desc" className="text-sm text-gray-500 text-center leading-relaxed max-w-md mb-8">
          {t('errorBoundary.description', 'No te preocupes, esto puede ocurrir por un problema temporal. Intenta recargar la página o volver a la tienda.')}
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
          <motion.button
            id="error-reload-btn"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onReset}
            className="flex items-center gap-2 bg-[#FF6A00] text-white px-6 py-4 rounded-2xl font-black hover:bg-[#E65F00] transition-all justify-center shadow-md shadow-[#FF6A00]/10 cursor-pointer text-sm"
          >
            <RefreshCw size={18} className="animate-spin-slow" />
            {t('errorBoundary.actionReload', 'Recargar la Página')}
          </motion.button>

          <motion.button
            id="error-home-btn"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoHome}
            className="flex items-center gap-2 bg-gray-50 text-gray-700 px-6 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all justify-center border border-gray-200 cursor-pointer text-sm"
          >
            <Home size={18} />
            {t('errorBoundary.actionHome', 'Volver a la Tienda')}
          </motion.button>
        </div>

        {/* Collapsible Technical Details */}
        {error && (
          <div className="w-full border-t border-gray-100 pt-6">
            <button
              id="error-details-toggle"
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center justify-between w-full py-2 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-wider cursor-pointer"
            >
              <span>{showDetails ? t('errorBoundary.hideDetails', 'Ocultar detalles técnicos') : t('errorBoundary.showDetails', 'Mostrar detalles técnicos')}</span>
              {showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            <AnimatePresence initial={false}>
              {showDetails && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 bg-gray-50 border border-gray-200/60 rounded-2xl p-5 text-left relative">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        {t('errorBoundary.errorDetails', 'Detalles técnicos del error')}
                      </span>
                      <button
                        id="error-copy-btn"
                        onClick={handleCopy}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                          copied
                            ? 'bg-green-500/10 text-green-600'
                            : 'bg-white hover:bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        {copied ? <Check size={12} /> : <Copy size={12} />}
                        {copied ? t('errorBoundary.copied', '¡Copiado!') : t('errorBoundary.copyError', 'Copiar')}
                      </button>
                    </div>

                    <div className="max-h-40 overflow-y-auto font-mono text-[11px] text-red-600 space-y-1.5 custom-scrollbar bg-white/50 p-3 rounded-xl border border-gray-100">
                      <p className="font-bold">{error.name}: {error.message}</p>
                      {error.stack && (
                        <pre className="text-gray-500 whitespace-pre-wrap leading-relaxed">
                          {error.stack}
                        </pre>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
};

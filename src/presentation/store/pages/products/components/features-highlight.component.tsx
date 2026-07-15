import React from 'react';
import { Shield, CheckCircle, Cpu } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const FeaturesHighlight: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 font-sans">
      {/* Card 1: Trade Assurance */}
      <div className="flex items-start gap-4 p-5 bg-orange-50/40 border border-orange-100 rounded-2xl transition-all hover:shadow-sm">
        <div className="w-10 h-10 shrink-0 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-orange-500/10">
          <Shield size={20} />
        </div>
        <div>
          <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-1">
            {t('store.features.tradeAssurance.title', { defaultValue: 'Trade Assurance' })}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            {t('store.features.tradeAssurance.desc', { defaultValue: 'Protects your payments, monitors order processing, and guarantees delivery terms.' })}
          </p>
        </div>
      </div>

      {/* Card 2: Verified Suppliers */}
      <div className="flex items-start gap-4 p-5 bg-blue-50/40 border border-blue-100 rounded-2xl transition-all hover:shadow-sm">
        <div className="w-10 h-10 shrink-0 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-600/10">
          <CheckCircle size={20} />
        </div>
        <div>
          <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-1">
            {t('store.features.verifiedSuppliers.title', { defaultValue: 'Verified Suppliers' })}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            {t('store.features.verifiedSuppliers.desc', { defaultValue: 'Inspected by third-party companies (SGS / TÜV Rheinland) with verified credentials.' })}
          </p>
        </div>
      </div>

      {/* Card 3: AI Trade Assistant */}
      <div className="flex items-start gap-4 p-5 bg-purple-50/40 border border-purple-100 rounded-2xl transition-all hover:shadow-sm">
        <div className="w-10 h-10 shrink-0 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-purple-600/10">
          <Cpu size={20} />
        </div>
        <div>
          <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-1">
            {t('store.features.aiSourcing.title', { defaultValue: 'AI Sourcing Match' })}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            {t('store.features.aiSourcing.desc', { defaultValue: 'Instantly match your custom business requirements with top-tier product quotes.' })}
          </p>
        </div>
      </div>
    </div>
  );
};

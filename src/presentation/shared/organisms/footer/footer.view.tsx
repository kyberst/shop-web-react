import React from 'react';
import { Shield, ShieldCheck, HeartHandshake, HelpCircle } from 'lucide-react';
import { FooterViewProps } from './footer-view.types';

/**
 * Presentation component for the Footer
 */
export const FooterView: React.FC<FooterViewProps> = ({ t, currentYear }) => {
  return (
    <footer id="main-app-footer" className="bg-[#1C1F25] text-gray-300 border-t border-gray-800 pt-16 pb-12 mt-20 font-sans">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Feature Highlights row inside footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-gray-800 mb-12">
          <div className="flex gap-3 items-center">
            <Shield className="text-[#FF6A00] w-6 h-6 shrink-0" />
            <div>
              <h4 className="text-sm font-extrabold text-white">{t('footer.features.tradeAssurance.title', { defaultValue: 'Trade Assurance' })}</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">{t('footer.features.tradeAssurance.desc', { defaultValue: 'Payment & order delivery protection' })}</p>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <HeartHandshake className="text-[#FF6A00] w-6 h-6 shrink-0" />
            <div>
              <h4 className="text-sm font-extrabold text-white">{t('footer.features.verifiedTrade.title', { defaultValue: 'Verified Trade' })}</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">{t('footer.features.verifiedTrade.desc', { defaultValue: 'Credential auditing and factory visits' })}</p>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <ShieldCheck className="text-[#FF6A00] w-6 h-6 shrink-0" />
            <div>
              <h4 className="text-sm font-extrabold text-white">{t('footer.features.securePayments.title', { defaultValue: 'Secure Payments' })}</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">{t('footer.features.securePayments.desc', { defaultValue: 'Smarter digital escrow & local billing' })}</p>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <HelpCircle className="text-[#FF6A00] w-6 h-6 shrink-0" />
            <div>
              <h4 className="text-sm font-extrabold text-white">{t('footer.features.support.title', { defaultValue: '24/7 Sourcing Support' })}</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">{t('footer.features.support.desc', { defaultValue: 'Live dispute handling & general aid' })}</p>
            </div>
          </div>
        </div>

        {/* Multi-column link list */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1 */}
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              {t('footer.links.sourcing.title', { defaultValue: 'Sourcing on AliShop' })}
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.sourcing.rfq', { defaultValue: 'Request for Quotation' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.sourcing.categories', { defaultValue: 'All Store Categories' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.sourcing.ready', { defaultValue: 'Ready-to-Ship Deals' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.sourcing.custom', { defaultValue: 'Custom Manufacturing' })}</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              {t('footer.links.services.title', { defaultValue: 'Trade Services' })}
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.services.assurance', { defaultValue: 'Trade Assurance Guarantee' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.services.audits', { defaultValue: 'Verified Supplier Audits' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.services.logistics', { defaultValue: 'AliShop Logistics Services' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.services.inspection', { defaultValue: 'Inspection & Quality Control' })}</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              {t('footer.links.care.title', { defaultValue: 'Customer Care' })}
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.care.help', { defaultValue: 'Help Center & FAQ' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.care.abuse', { defaultValue: 'Report Intellectual Abuse' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.care.dispute', { defaultValue: 'Submit Sourcing Dispute' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.care.guides', { defaultValue: 'User Guides & Tutorials' })}</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              {t('footer.links.corporate.title', { defaultValue: 'Corporate' })}
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.corporate.about', { defaultValue: 'About AliShop Group' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.corporate.values', { defaultValue: 'Our Corporate Values' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.corporate.news', { defaultValue: 'Sourcing News & Blogs' })}</a></li>
              <li><a href="#" className="hover:text-[#FF6A00] transition-colors">{t('footer.links.corporate.policies', { defaultValue: 'Privacy & Cookie Policies' })}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom divider and copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>{t('footer.rights', { year: currentYear, name: 'AliShop Sourcing Group', defaultValue: `© ${currentYear} AliShop Sourcing Group. All rights reserved.` })}</p>
          
          {/* Payment Card Badges */}
          <div className="flex gap-2.5 items-center">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mr-1">
              {t('footer.accept', { defaultValue: 'We Accept:' })}
            </span>
            <span className="bg-gray-800 text-white font-extrabold px-2.5 py-1 rounded text-[9px] uppercase tracking-wider">Visa</span>
            <span className="bg-gray-800 text-white font-extrabold px-2.5 py-1 rounded text-[9px] uppercase tracking-wider">Mastercard</span>
            <span className="bg-gray-800 text-white font-extrabold px-2.5 py-1 rounded text-[9px] uppercase tracking-wider">PayPal</span>
            <span className="bg-gray-800 text-white font-extrabold px-2.5 py-1 rounded text-[9px] uppercase tracking-wider">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

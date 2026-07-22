import React from 'react';
import { Truck, MapPin, Mail, User } from 'lucide-react';

interface ShippingFormProps {
  t: (key: string, options?: any) => string;
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  address: string;
  setAddress: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  zip: string;
  setZip: (v: string) => void;
  country: string;
  setCountry: (v: string) => void;
}

export const ShippingForm: React.FC<ShippingFormProps> = ({
  t,
  name, setName,
  email, setEmail,
  address, setAddress,
  city, setCity,
  zip, setZip,
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
        <div className="bg-orange-50 p-2 rounded-xl text-[#FF6A00]">
          <Truck size={22} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {t('checkout.shippingTitle', { defaultValue: 'Shipping & Contact' })}
          </h3>
          <p className="text-xs text-gray-500">
            {t('checkout.shippingSubtitle', { defaultValue: 'Where should we send your order?' })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <User size={14} className="text-gray-400" />
            {t('checkout.form.fullName', { defaultValue: 'Full Name' })}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-colors text-sm"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <Mail size={14} className="text-gray-400" />
            {t('checkout.form.email', { defaultValue: 'Email Address' })}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-colors text-sm"
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <MapPin size={14} className="text-gray-400" />
            {t('checkout.form.address', { defaultValue: 'Street Address' })}
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main St, Apt 4B"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-colors text-sm"
          />
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">
            {t('checkout.form.city', { defaultValue: 'City' })}
          </label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="New York"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-colors text-sm"
          />
        </div>

        {/* Zip */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">
            {t('checkout.form.zip', { defaultValue: 'ZIP Code' })}
          </label>
          <input
            type="text"
            required
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            placeholder="10001"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-colors text-sm"
          />
        </div>
      </div>
    </div>
  );
};

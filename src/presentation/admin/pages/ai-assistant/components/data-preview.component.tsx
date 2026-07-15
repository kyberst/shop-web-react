import React from 'react';

interface DataPreviewProps {
  data: any;
  action?: string;
}

export const DataPreview: React.FC<DataPreviewProps> = ({ data }) => {
  if (!data) return null;

  // Products array representation
  if (Array.isArray(data) && data.length > 0 && ('price' in data[0] || 'sku' in data[0])) {
    return (
      <div className="mt-3 border border-gray-100 rounded-xl overflow-hidden bg-white shadow-xs max-w-full overflow-x-auto text-xs font-sans">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 font-medium text-gray-700">
            {data.map((item: any) => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-2 font-mono text-[10px] text-gray-400 truncate max-w-[80px]">{item.id}</td>
                <td className="px-4 py-2 text-gray-900 font-semibold">{item.name}</td>
                <td className="px-4 py-2 font-semibold text-gray-950">${Number(item.price).toFixed(2)}</td>
                <td className="px-4 py-2">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${item.isActive !== false ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {item.isActive !== false ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Orders array representation
  if (Array.isArray(data) && data.length > 0 && ('total' in data[0] || 'customer' in data[0])) {
    return (
      <div className="mt-3 border border-gray-100 rounded-xl overflow-hidden bg-white shadow-xs max-w-full overflow-x-auto text-xs font-sans">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <th className="px-4 py-2">Order ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 font-medium text-gray-700">
            {data.map((item: any) => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-2 font-mono text-[10px] text-gray-400 truncate max-w-[80px]">{item.id}</td>
                <td className="px-4 py-2 text-gray-900 font-semibold">{item.customer}</td>
                <td className="px-4 py-2 font-semibold text-gray-950">${Number(item.total).toFixed(2)}</td>
                <td className="px-4 py-2">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    item.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                    item.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                    'bg-green-50 text-green-700 border border-green-100'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Default clean JSON display
  return (
    <div className="mt-3 p-3 bg-gray-900 rounded-xl text-[11px] font-mono text-emerald-400 max-h-60 overflow-y-auto leading-relaxed border border-gray-800">
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};
